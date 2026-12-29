import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/index";
import { listRecentAttempts } from "@/db/queries";
import { practiceAttempts } from "@/db/schema";

const AttemptSchema = z.object({
  sessionKey: z.string().min(2).max(120),
  province: z.enum(["gandaki", "koshi", "both"]),
  level: z.enum(["5th", "4th", "both"]),
  mode: z.string().min(2).max(80),
  paper: z.enum(["paper1", "paper2", "tick"]),
  subjectSlug: z.string().nullable().optional(),
  totalQuestions: z.number().int().min(1),
  correctCount: z.number().int().min(0),
  score: z.number(),
  maxScore: z.number().min(1),
  durationSeconds: z.number().int().min(0).default(0),
  details: z.record(z.string(), z.unknown()).default({}),
});

export async function GET() {
  try {
    const attempts = await listRecentAttempts(20);
    return NextResponse.json({ ok: true, attempts });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Failed to read attempts",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = AttemptSchema.parse(await request.json());
    const db = await getDb();
    const [inserted] = await db
      .insert(practiceAttempts)
      .values({
        sessionKey: body.sessionKey,
        province: body.province,
        level: body.level,
        mode: body.mode,
        paper: body.paper,
        subjectSlug: body.subjectSlug ?? null,
        totalQuestions: body.totalQuestions,
        correctCount: body.correctCount,
        score: Math.round(body.score),
        maxScore: Math.round(body.maxScore),
        durationSeconds: body.durationSeconds,
        details: body.details,
      })
      .returning();

    return NextResponse.json({ ok: true, attempt: inserted }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Failed to save attempt",
      },
      { status: 400 }
    );
  }
}
