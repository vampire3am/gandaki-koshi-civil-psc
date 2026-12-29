import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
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
  generateObjectiveBatchWithGemini,
  generateSubjectiveBatchWithGemini,
} from "@/lib/gemini";

const GenerateSchema = z.object({
  kind: z.enum(["objective", "subjective"]).default("objective"),
  subjectSlug: z.string().min(1),
  province: z.enum(["gandaki", "koshi", "both"]).default("both"),
  level: z.enum(["5th", "4th", "both"]).default("5th"),
  count: z.number().int().min(1).max(20).default(5),
  difficulty: z
    .enum(["foundation", "standard", "advanced"])
    .default("standard"),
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
      const res = await generateObjectiveBatchWithGemini({
        subjectSlug: subject.slug,
        subjectNameEn: subject.nameEn,
        subjectNameNe: subject.nameNe,
        province: body.province,
        level: body.level,
        sectionBucket: bucket,
        count: body.count,
        difficulty: body.difficulty,
        focusTopic: body.focusTopic,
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

      const rowsToInsert = res.questions.map((q) => ({
        subjectSlug: subject.slug,
        province: body.province,
        level: body.level,
        paper: "paper1",
        sectionBucket: bucket,
        difficulty: q.difficulty,
        sourceTag: "ai_generated",
        questionEn: q.questionEn,
        questionNe: q.questionNe,
        optionsEn: q.optionsEn,
        optionsNe: q.optionsNe,
        correctIndex: q.correctIndex,
        explanationEn: q.explanationEn,
        explanationNe: q.explanationNe,
        codeRef: q.codeRef,
      }));

      const inserted = await db
        .insert(objectiveQuestions)
        .values(rowsToInsert)
        .returning();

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
          notice: res.notice,
          insertedCount: inserted.length,
          questions: inserted,
        },
        { status: 201 }
      );
    }

    const subjLevel = body.level === "4th" ? "4th" : "5th";
    const res = await generateSubjectiveBatchWithGemini({
      subjectSlug: subject.slug,
      subjectNameEn: subject.nameEn,
      subjectNameNe: subject.nameNe,
      province: body.province,
      level: subjLevel,
      count: Math.min(body.count, 16),
      marks: body.marks,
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

    const rowsToInsert = res.questions.map((q, idx) => ({
      subjectSlug: subject.slug,
      province: body.province,
      level: subjLevel,
      paper: "paper2",
      marks: q.marks,
      setNumber: idx + 1,
      questionEn: q.questionEn,
      questionNe: q.questionNe,
      modelAnswerEn: q.modelAnswerEn,
      modelAnswerNe: q.modelAnswerNe,
      keyPoints: q.keyPoints,
      diagramHint: q.diagramHint ?? null,
      sourceTag: "ai_generated",
    }));

    const inserted = await db
      .insert(subjectiveQuestions)
      .values(rowsToInsert)
      .returning();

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
        notice: res.notice,
        insertedCount: inserted.length,
        questions: inserted,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error ? error.message : "AI generation failed",
      },
      { status: 400 }
    );
  }
}
