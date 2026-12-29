import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db/index";
import { ensureSeeded } from "@/db/seed";
import {
  aiGenerationLogs,
  objectiveQuestions,
  subjectiveQuestions,
} from "@/db/schema";
import {
  sanitizeErrorMessage,
  solveObjectiveWithGemini,
  solveSubjectiveWithGemini,
} from "@/lib/gemini";

const SolveSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("objective"),
    questionId: z.number().int().positive().optional(),
    questionEn: z.string().min(5).optional(),
    optionsEn: z.array(z.string()).length(4).optional(),
    codeRef: z.string().optional(),
  }),
  z.object({
    kind: z.literal("subjective"),
    questionId: z.number().int().positive(),
  }),
]);

export async function POST(request: NextRequest) {
  try {
    await ensureSeeded();
    const body = SolveSchema.parse(await request.json());
    const db = await getDb();

    if (body.kind === "objective") {
      let questionEn = body.questionEn;
      let optionsEn = body.optionsEn;
      let codeRef = body.codeRef;
      let subjectSlug = "survey";
      let level = "5th";
      let province = "gandaki";

      if (body.questionId) {
        const [q] = await db
          .select()
          .from(objectiveQuestions)
          .where(eq(objectiveQuestions.id, body.questionId));
        if (!q) {
          return NextResponse.json(
            { ok: false, error: "Question not found" },
            { status: 404 }
          );
        }
        questionEn = q.questionEn;
        optionsEn = q.optionsEn;
        codeRef = q.codeRef;
        subjectSlug = q.subjectSlug;
        level = q.level;
        province = q.province;
      }

      if (!questionEn || !optionsEn) {
        return NextResponse.json(
          { ok: false, error: "Question text and 4 options are required" },
          { status: 400 }
        );
      }

      const solution = await solveObjectiveWithGemini({
        questionEn,
        optionsEn,
        codeRef,
      });

      await db.insert(aiGenerationLogs).values({
        kind: "solve",
        subjectSlug,
        level,
        province,
        model: solution.model,
        generatedCount: 1,
      });

      return NextResponse.json({ ok: true, ...solution });
    }

    const [sq] = await db
      .select()
      .from(subjectiveQuestions)
      .where(eq(subjectiveQuestions.id, body.questionId));

    if (!sq) {
      return NextResponse.json(
        { ok: false, error: "Subjective question not found" },
        { status: 404 }
      );
    }

    const solution = await solveSubjectiveWithGemini({
      questionEn: sq.questionEn,
      marks: sq.marks,
      level: sq.level,
      province: sq.province,
    });

    await db.insert(aiGenerationLogs).values({
      kind: "solve",
      subjectSlug: sq.subjectSlug,
      level: sq.level,
      province: sq.province,
      model: solution.model,
      generatedCount: 1,
    });

    return NextResponse.json({ ok: true, ...solution });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: sanitizeErrorMessage(error) },
      { status: 400 }
    );
  }
}
