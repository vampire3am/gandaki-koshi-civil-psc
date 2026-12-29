import { NextRequest, NextResponse } from "next/server";
import { queryObjectiveQuestions } from "@/db/queries";
import { sanitizeErrorMessage } from "@/lib/gemini";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const subjectSlug = searchParams.get("subject") ?? undefined;
    const province = searchParams.get("province") ?? undefined;
    const level = searchParams.get("level") ?? undefined;
    const sectionBucket = searchParams.get("bucket") ?? undefined;
    const difficulty = searchParams.get("difficulty") ?? undefined;
    const excludeRaw = searchParams.get("excludeIds") ?? "";
    const excludeIds = excludeRaw
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n > 0);
    const limitRaw = Number(searchParams.get("limit") ?? "200");
    const limit = Number.isFinite(limitRaw)
      ? Math.min(Math.max(limitRaw, 1), 500)
      : 200;

    const questions = await queryObjectiveQuestions({
      subjectSlug,
      province,
      level,
      sectionBucket,
      difficulty,
      excludeIds,
      limit,
    });

    return NextResponse.json({ ok: true, count: questions.length, questions });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: sanitizeErrorMessage(error) },
      { status: 500 }
    );
  }
}
