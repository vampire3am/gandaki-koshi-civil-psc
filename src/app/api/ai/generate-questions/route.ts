import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db/index";
import { ensureSeeded } from "@/db/seed";
import {
  aiGenerationLogs,
  objectiveQuestions,
  subjects,
  subjectiveQuestions,
} from "@/db/schema";
import {
  computeQuestionHash,
  generateObjectiveBatchWithGemini,
  generateSubjectiveBatchWithGemini,
  sanitizeErrorMessage,
} from "@/lib/gemini";

const GenerateSchema = z.object({
  kind: z.enum(["objective", "subjective"]).default("objective"),
  subjectSlug: z.string().min(1),
  province: z.enum(["gandaki", "koshi", "both"]).default("both"),
  level: z.enum(["5th", "4th", "both"]).default("5th"),
  count: z.number().int().min(1).max(30).default(5),
  difficulty: z
    .enum(["easy", "medium", "hard", "foundation", "standard", "advanced"])
    .default("medium"),
  examFocus: z
    .enum(["high_yield_mix", "past_year_pattern", "upcoming_trend"])
    .default("high_yield_mix"),
  focusTopic: z.string().max(200).optional(),
  marks: z.union([z.literal(5), z.literal(10)]).optional(),
});

function inferBucket(
  category: string,
  subjectSlug: string
): "technical" | "drawing" | "gk" | "pm" {
  if (subjectSlug === "drawing") return "drawing";
  if (category === "gk_current") return "gk";
  if (category === "public_management") return "pm";
  return "technical";
}

export async function POST(request: NextRequest) {
  try {
    await ensureSeeded();
    const body = GenerateSchema.parse(await request.json());
    const db = await getDb();

    const [subject] = await db
      .select()
      .from(subjects)
      .where(eq(subjects.slug, body.subjectSlug));

    if (!subject) {
      return NextResponse.json(
        { ok: false, error: "Unknown subject slug" },
        { status: 404 }
      );
    }

    if (body.kind === "objective") {
      const bucket = inferBucket(subject.category, subject.slug);
      // Fetch existing questions in this subject/bucket to enforce zero-repetition
      const existing = await db
        .select({
          questionEn: objectiveQuestions.questionEn,
          questionHash: objectiveQuestions.questionHash,
        })
        .from(objectiveQuestions)
        .where(eq(objectiveQuestions.subjectSlug, subject.slug))
        .orderBy(desc(objectiveQuestions.id))
        .limit(80);

      const knownHashes = new Set(
        existing.map(
          (r) => r.questionHash || computeQuestionHash(r.questionEn)
        )
      );
      const excludeStems = existing.map((r) => r.questionEn);

      const res = await generateObjectiveBatchWithGemini({
        subjectSlug: subject.slug,
        subjectNameEn: subject.nameEn,
        subjectNameNe: subject.nameNe,
        province: body.province,
        level: body.level,
        sectionBucket: bucket,
        count: body.count,
        difficulty: body.difficulty,
        examFocus: body.examFocus,
        focusTopic: body.focusTopic,
        excludeStems,
      });

      if (!res.usedGemini || res.questions.length === 0) {
        return NextResponse.json({
          ok: true,
          usedGemini: false,
          model: res.model,
          notice: res.notice,
          insertedCount: 0,
          questions: [],
        });
      }

      const uniqueNew: Array<{
        subjectSlug: string;
        province: string;
        level: string;
        paper: string;
        sectionBucket: string;
        difficulty: string;
        sourceTag: string;
        questionHash: string;
        questionEn: string;
        questionNe: string;
        optionsEn: string[];
        optionsNe: string[];
        correctIndex: number;
        explanationEn: string;
        explanationNe: string;
        codeRef: string;
      }> = [];

      for (const q of res.questions) {
        const h = computeQuestionHash(q.questionEn);
        if (knownHashes.has(h)) continue;
        knownHashes.add(h);
        uniqueNew.push({
          subjectSlug: subject.slug,
          province: body.province,
          level: body.level,
          paper: "paper1",
          sectionBucket: bucket,
          difficulty: q.difficulty,
          sourceTag: "ai_generated",
          questionHash: h,
          questionEn: q.questionEn,
          questionNe: q.questionNe,
          optionsEn: q.optionsEn,
          optionsNe: q.optionsNe,
          correctIndex: q.correctIndex,
          explanationEn: q.explanationEn,
          explanationNe: q.explanationNe,
          codeRef: q.codeRef,
        });
      }

      const inserted =
        uniqueNew.length > 0
          ? await db
              .insert(objectiveQuestions)
              .values(uniqueNew)
              .returning()
          : [];

      await db.insert(aiGenerationLogs).values({
        kind: "objective",
        subjectSlug: subject.slug,
        level: body.level,
        province: body.province,
        model: res.model,
        generatedCount: inserted.length,
      });

      return NextResponse.json(
        {
          ok: true,
          usedGemini: true,
          model: res.model,
          notice: `Generated ${inserted.length} brand-new non-repeating high-yield questions with ${res.model}.`,
          insertedCount: inserted.length,
          questions: inserted,
        },
        { status: 201 }
      );
    }

    const subjLevel = body.level === "4th" ? "4th" : "5th";
    const existingSubj = await db
      .select({
        questionEn: subjectiveQuestions.questionEn,
        questionHash: subjectiveQuestions.questionHash,
      })
      .from(subjectiveQuestions)
      .where(eq(subjectiveQuestions.subjectSlug, subject.slug))
      .orderBy(desc(subjectiveQuestions.id))
      .limit(50);

    const knownSubjHashes = new Set(
      existingSubj.map(
        (r) => r.questionHash || computeQuestionHash(r.questionEn)
      )
    );

    const res = await generateSubjectiveBatchWithGemini({
      subjectSlug: subject.slug,
      subjectNameEn: subject.nameEn,
      subjectNameNe: subject.nameNe,
      province: body.province,
      level: subjLevel,
      count: Math.min(body.count, 16),
      difficulty: body.difficulty,
      marks: body.marks,
      excludeStems: existingSubj.map((r) => r.questionEn),
    });

    if (!res.usedGemini || res.questions.length === 0) {
      return NextResponse.json({
        ok: true,
        usedGemini: false,
        model: res.model,
        notice: res.notice,
        insertedCount: 0,
        questions: [],
      });
    }

    const uniqueSubj = res.questions
      .filter((q) => {
        const h = computeQuestionHash(q.questionEn);
        if (knownSubjHashes.has(h)) return false;
        knownSubjHashes.add(h);
        return true;
      })
      .map((q, idx) => ({
        subjectSlug: subject.slug,
        province: body.province,
        level: subjLevel,
        paper: "paper2",
        difficulty: q.difficulty,
        marks: q.marks,
        setNumber: idx + 1,
        questionHash: computeQuestionHash(q.questionEn),
        questionEn: q.questionEn,
        questionNe: q.questionNe,
        modelAnswerEn: q.modelAnswerEn,
        modelAnswerNe: q.modelAnswerNe,
        keyPoints: q.keyPoints,
        diagramHint: q.diagramHint ?? null,
        sourceTag: "ai_generated",
      }));

    const inserted =
      uniqueSubj.length > 0
        ? await db
            .insert(subjectiveQuestions)
            .values(uniqueSubj)
            .returning()
        : [];

    await db.insert(aiGenerationLogs).values({
      kind: "subjective",
      subjectSlug: subject.slug,
      level: subjLevel,
      province: body.province,
      model: res.model,
      generatedCount: inserted.length,
    });

    return NextResponse.json(
      {
        ok: true,
        usedGemini: true,
        model: res.model,
        notice: `Generated ${inserted.length} fresh non-repeating Paper II subjective questions with ${res.model}.`,
        insertedCount: inserted.length,
        questions: inserted,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: sanitizeErrorMessage(error),
      },
      { status: 400 }
    );
  }
}
