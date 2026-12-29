import React from "react";
import { TickPracticeClient } from "@/components/TickPracticeClient";
import {
  listSubjectsWithChapters,
  queryObjectiveQuestions,
} from "@/db/queries";
import { isGeminiConfigured } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export default async function TickPracticePage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; difficulty?: string }>;
}) {
  const sp = await searchParams;
  const [questions, subjects] = await Promise.all([
    queryObjectiveQuestions({ limit: 250 }),
    listSubjectsWithChapters(),
  ]);

  return (
    <TickPracticeClient
      initialQuestions={questions}
      subjects={subjects.map((s) => ({
        slug: s.slug,
        nameEn: s.nameEn,
        nameNe: s.nameNe,
      }))}
      initialSubject={sp.subject || "all"}
      initialDifficulty={sp.difficulty}
      geminiConfigured={isGeminiConfigured()}
    />
  );
}
