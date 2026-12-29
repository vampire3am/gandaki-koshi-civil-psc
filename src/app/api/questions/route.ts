import { NextRequest, NextResponse } from "next/server";
import { queryObjectiveQuestions } from "@/db/queries";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const subjectSlug = searchParams.get("subject") ?? undefined;
    const province = searchParams.get("province") ?? undefined;
    const level = searchParams.get("level") ?? undefined;
    const sectionBucket = searchParams.get("bucket") ?? undefined;
    const limitRaw = Number(searchParams.get("limit") ?? "150");
    const limit = Number.isFinite(limitRaw)
      ? Math.min(Math.max(limitRaw, 1), 300)
      : 150;

    const questions = await queryObjectiveQuestions({
      subjectSlug,
      province,
      level,
      sectionBucket,
      limit,
    });

    return NextResponse.json({ ok: true, count: questions.length, questions });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Failed to load questions",
      },
      { status: 500 }
    );
  }
}
