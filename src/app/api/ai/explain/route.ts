import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/index";
import { aiGenerationLogs } from "@/db/schema";
import { explainTopicWithGemini } from "@/lib/gemini";

const ExplainSchema = z.object({
  query: z.string().min(3).max(600),
  subjectName: z.string().default("Civil Engineering"),
  subjectSlug: z.string().default("survey"),
  level: z.enum(["5th", "4th"]).default("5th"),
  province: z.enum(["gandaki", "koshi"]).default("gandaki"),
});

export async function POST(request: NextRequest) {
  try {
    const body = ExplainSchema.parse(await request.json());
    const result = await explainTopicWithGemini({
      query: body.query,
      subjectName: body.subjectName,
      level: body.level,
      province: body.province,
    });

    const db = await getDb();
    await db.insert(aiGenerationLogs).values({
      kind: "explanation",
      subjectSlug: body.subjectSlug,
      level: body.level,
      province: body.province,
      model: result.model,
      generatedCount: 1,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Explanation failed",
      },
      { status: 400 }
    );
  }
}
