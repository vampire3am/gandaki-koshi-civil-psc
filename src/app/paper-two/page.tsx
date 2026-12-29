import React from "react";
import { PaperTwoClient } from "@/components/PaperTwoClient";
import { listSubjectiveQuestions } from "@/db/queries";
import { isGeminiConfigured } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export default async function PaperTwoPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>;
}) {
  const sp = await searchParams;
  const questions = await listSubjectiveQuestions({});

  return (
    <PaperTwoClient
      questions={questions}
      initialLevel={sp.level}
      geminiConfigured={isGeminiConfigured()}
    />
  );
}
