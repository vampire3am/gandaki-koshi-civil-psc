import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db/index";
import { ensureSeeded } from "@/db/seed";
import {
  aiGenerationLogs,
  subjectiveQuestions,
  subjectiveSubmissions,
} from "@/db/schema";
import { gradeSubjectiveWithGemini } from "@/lib/gemini";

const GradeSchema = z.object({
  questionId: z.number().int().positive(),
  studentAnswer: z.string().min(10).max(8000),
});

export async function POST(request: NextRequest) {
  try {
    await ensureSeeded();
    const body = GradeSchema.parse(await request.json());
    const db = await getDb();

    const [question] = await db
      .select()
      .from(subjectiveQuestions)
      .where(eq(subjectiveQuestions.id, body.questionId));

    if (!question) {
      return NextResponse.json(
        { ok: false, error: "Subjective question not found" },
        { status: 404 }
      );
    }

    const evaluation = await gradeSubjectiveWithGemini({
      questionEn: question.questionEn,
      modelAnswerEn: question.modelAnswerEn,
      keyPoints: question.keyPoints,
      maxMarks: question.marks,
      studentAnswer: body.studentAnswer,
    });

    const [submission] = await db
      .insert(subjectiveSubmissions)
      .values({
        questionId: question.id,
        studentAnswer: body.studentAnswer,
        aiScore: evaluation.score,
        maxMarks: question.marks,
        aiFeedback: {
          verdict: evaluation.verdict,
          strengths: evaluation.strengths,
          missingPoints: evaluation.missingPoints,
          improvedOutline: evaluation.improvedOutline,
        },
      })
      .returning();

    await db.insert(aiGenerationLogs).values({
      kind: "grade",
      subjectSlug: question.subjectSlug,
      level: question.level,
      province: question.province,
      model: evaluation.model,
      generatedCount: 1,
    });

    return NextResponse.json({
      ok: true,
      usedGemini: evaluation.usedGemini,
      model: evaluation.model,
      submission,
      evaluation,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error ? error.message : "Failed to grade answer",
      },
      { status: 400 }
    );
  }
}
