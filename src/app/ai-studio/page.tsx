import React from "react";
import { AiStudioClient } from "@/components/AiStudioClient";
import {
  getPlatformStats,
  listAiLogs,
  listRecentAttempts,
  listSubjectsWithChapters,
} from "@/db/queries";
import { getGeminiModelName, isGeminiConfigured } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export default async function AiStudioPage() {
  const [subjects, stats, recentAttempts, recentLogs] = await Promise.all([
    listSubjectsWithChapters(),
    getPlatformStats(),
    listRecentAttempts(10),
    listAiLogs(10),
  ]);

  return (
    <AiStudioClient
      subjects={subjects.map((s) => ({
        slug: s.slug,
        nameEn: s.nameEn,
        nameNe: s.nameNe,
      }))}
      stats={stats}
      recentAttempts={recentAttempts}
      recentLogs={recentLogs}
      geminiConfigured={isGeminiConfigured()}
      geminiModel={getGeminiModelName()}
    />
  );
}
