import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db/index";
import { assembleExamPaper } from "@/db/queries";
import { ensureSeeded } from "@/db/seed";
import {
  aiGenerationLogs,
  examBlueprints,
  objectiveQuestions,
} from "@/db/schema";
import {
  computeQuestionHash,
  generateObjectiveBatchWithGemini,
  isGeminiConfigured,
  sanitizeErrorMessage,
} from "@/lib/gemini";

const BUCKET_META: Record<
  "technical" | "drawing" | "gk" | "pm",
  { slug: string; nameEn: string; nameNe: string }
> = {
  technical: {
    slug: "survey",
    nameEn:
      "Civil Engineering Technical (Survey, C. Material, C. Management, Building, Soil, Hydraulic, RCC, MOS, Estimate, Highway, Irrigation, Water Supply, Geology)",
    nameNe: "प्राविधिक सिभिल इन्जिनियरिङ (सबै विषय)",
  },
  drawing: {
    slug: "drawing",
    nameEn: "Engineering Drawing & Drafting",
    nameNe: "इन्जिनियरिङ ड्रइङ र ड्राफ्टिङ",
  },
  gk: {
    slug: "gk",
    nameEn:
      "Nepal & Gandaki/Koshi GK, Past/16th Yojana, Bigyan, Swasthya, Sangh Sanstha & Current Affairs",
    nameNe: "सामान्य ज्ञान, योजना, विज्ञान, स्वास्थ्य, संघसंस्था र समसामयिक",
  },
  pm: {
    slug: "public-procurement",
    nameEn:
      "Public Management (Public Procurement PPA 2063, Bhrastachar Act 2059, Sthaniya Budget LGOA 2074, Woda Pat, Office Management)",
    nameNe: "सार्वजनिक व्यवस्थापन (खरिद, भ्रष्टाचार, बजेट, वडापत्र, कार्यालय)",
  },
};

export async function GET(request: NextRequest) {
  try {
    await ensureSeeded();
    const sp = request.nextUrl.searchParams;
    const blueprintSlug = sp.get("blueprint") ?? "5th-custom-60-split";
    const province = (sp.get("province") ?? "gandaki") as
      | "gandaki"
      | "koshi"
      | "both";
    const difficulty = sp.get("difficulty") ?? "all";
    const fresh = sp.get("fresh") === "1";
    const countRaw = Number(sp.get("count") ?? "0");
    const customCount =
      Number.isFinite(countRaw) && countRaw >= 5 && countRaw <= 130
        ? Math.round(countRaw)
        : undefined;
    const excludeRaw = sp.get("excludeIds") ?? "";
    const excludeIds = new Set(
      excludeRaw
        .split(",")
        .map((v) => Number(v.trim()))
        .filter((n) => Number.isFinite(n) && n > 0)
    );

    const freshlyGenerated: Array<
      typeof objectiveQuestions.$inferSelect & {
        sectionLabel: string;
        sectionLabelNe: string;
      }
    > = [];

    if (fresh && isGeminiConfigured()) {
      const db = await getDb();
      const [bp] = await db
        .select()
        .from(examBlueprints)
        .where(eq(examBlueprints.slug, blueprintSlug));

      if (bp && bp.paper === "paper1") {
        const existingRecent = await db
          .select({
            questionEn: objectiveQuestions.questionEn,
            questionHash: objectiveQuestions.questionHash,
          })
          .from(objectiveQuestions)
          .orderBy(desc(objectiveQuestions.id))
          .limit(60);

        const knownHashes = new Set(
          existingRecent.map(
            (r) => r.questionHash || computeQuestionHash(r.questionEn)
          )
        );
        const excludeStems = existingRecent.map((r) => r.questionEn);

        // Deduplicate buckets so we make at most 3 fast Gemini calls in parallel, then write sequentially to DB
        const uniqueBuckets = Array.from(
          new Map(bp.sections.map((s) => [s.bucket, s])).values()
        );

        const geminiResults = await Promise.all(
          uniqueBuckets.map(async (sec) => {
            const meta = BUCKET_META[sec.bucket];
            const bucketTarget = customCount
              ? Math.max(
                  1,
                  Math.round(
                    (sec.count / Math.max(1, bp.totalQuestions)) * customCount
                  )
                )
              : sec.count;
            const genCount = Math.min(
              bucketTarget,
              difficulty === "hard" ? 8 : 5
            );
            try {
              const res = await Promise.race([
                generateObjectiveBatchWithGemini({
                  subjectSlug: meta.slug,
                  subjectNameEn: meta.nameEn,
                  subjectNameNe: meta.nameNe,
                  province,
                  level: bp.level === "4th" ? "4th" : "5th",
                  sectionBucket: sec.bucket,
                  count: genCount,
                  difficulty: difficulty === "all" ? "medium" : difficulty,
                  examFocus: "high_yield_mix",
                  excludeStems: excludeStems.slice(0, 25),
                }),
                new Promise<null>((resolve) =>
                  setTimeout(() => resolve(null), 15000)
                ),
              ]);
              return { sec, meta, res };
            } catch {
              return { sec, meta, res: null };
            }
          })
        );

        for (const { sec, meta, res } of geminiResults) {
          if (!res || !res.questions.length) continue;
          const rows = res.questions
            .filter((q) => {
              const h = computeQuestionHash(q.questionEn);
              if (knownHashes.has(h)) return false;
              knownHashes.add(h);
              return true;
            })
            .map((q) => ({
              subjectSlug: meta.slug,
              province,
              level: bp.level,
              paper: "paper1",
              sectionBucket: sec.bucket,
              difficulty: q.difficulty,
              sourceTag: "ai_generated",
              questionHash: computeQuestionHash(q.questionEn),
              questionEn: q.questionEn,
              questionNe: q.questionNe,
              optionsEn: q.optionsEn,
              optionsNe: q.optionsNe,
              correctIndex: q.correctIndex,
              explanationEn: q.explanationEn,
              explanationNe: q.explanationNe,
              codeRef: q.codeRef,
            }));

          if (rows.length > 0) {
            const inserted = await db
              .insert(objectiveQuestions)
              .values(rows)
              .returning();
            await db.insert(aiGenerationLogs).values({
              kind: "objective",
              subjectSlug: meta.slug,
              level: bp.level,
              province,
              model: res.model,
              generatedCount: inserted.length,
            });
            for (const q of inserted) {
              freshlyGenerated.push({
                ...q,
                sectionLabel: sec.label,
                sectionLabelNe: sec.labelNe,
              });
            }
          }
        }
      }
    }

    const basePaper = await assembleExamPaper(
      blueprintSlug,
      province,
      excludeIds,
      difficulty,
      customCount
    );
    if (!basePaper) {
      return NextResponse.json(
        { ok: false, error: "Exam blueprint not found" },
        { status: 404 }
      );
    }

    const freshIdSet = new Set(freshlyGenerated.map((q) => q.id));
    const includedFreshCount = basePaper.objectiveQuestions.filter((q) =>
      freshIdSet.has(q.id)
    ).length;

    return NextResponse.json({
      ok: true,
      freshGeneratedCount: includedFreshCount,
      ...basePaper,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: sanitizeErrorMessage(error) },
      { status: 500 }
    );
  }
}
