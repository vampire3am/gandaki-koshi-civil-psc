import { NextRequest, NextResponse } from "next/server";
import { assembleExamPaper } from "@/db/queries";

export async function GET(request: NextRequest) {
  try {
    const blueprintSlug =
      request.nextUrl.searchParams.get("blueprint") ?? "5th-custom-60-split";
    const province = request.nextUrl.searchParams.get("province") ?? undefined;

    const paper = await assembleExamPaper(blueprintSlug, province);
    if (!paper) {
      return NextResponse.json(
        { ok: false, error: "Exam blueprint not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, ...paper });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Failed to assemble exam",
      },
      { status: 500 }
    );
  }
}
