import { NextResponse } from "next/server";
import { getPlatformStats } from "@/db/queries";
import { getGeminiModelName, isGeminiConfigured } from "@/lib/gemini";

export async function GET() {
  try {
    const stats = await getPlatformStats();
    return NextResponse.json({
      ok: true,
      ...stats,
      geminiConfigured: isGeminiConfigured(),
      geminiModel: getGeminiModelName(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Database check failed",
      },
      { status: 500 }
    );
  }
}
