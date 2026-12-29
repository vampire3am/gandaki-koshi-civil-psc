import React from "react";
import { HomeHub } from "@/components/HomeHub";
import {
  getPlatformStats,
  listSubjectsWithChapters,
  queryObjectiveQuestions,
} from "@/db/queries";
import { isGeminiConfigured } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [subjects, sampleQuestions, stats] = await Promise.all([
    listSubjectsWithChapters(),
    queryObjectiveQuestions({ limit: 8 }),
    getPlatformStats(),
  ]);

  return (
    <HomeHub
      subjects={subjects.map((s) => ({
        id: s.id,
        slug: s.slug,
        nameEn: s.nameEn,
        nameNe: s.nameNe,
        category: s.category,
        weightage5th: s.weightage5th,
        weightage4th: s.weightage4th,
        summaryEn: s.summaryEn,
        summaryNe: s.summaryNe,
        questionCount: s.questionCount,
      }))}
      sampleQuestions={sampleQuestions.map((q) => ({
        id: q.id,
        subjectSlug: q.subjectSlug,
        province: q.province as "both" | "gandaki" | "koshi",
        level: q.level as "both" | "5th" | "4th",
        paper: q.paper as "paper1" | "tick",
        sectionBucket: q.sectionBucket as "technical" | "drawing" | "gk" | "pm",
        difficulty: q.difficulty as "foundation" | "standard" | "advanced",
        sourceTag: "curated_reference",
        questionEn: q.questionEn,
        questionNe: q.questionNe,
        optionsEn: q.optionsEn as [string, string, string, string],
        optionsNe: q.optionsNe as [string, string, string, string],
        correctIndex: q.correctIndex as 0 | 1 | 2 | 3,
        explanationEn: q.explanationEn,
        explanationNe: q.explanationNe,
        codeRef: q.codeRef,
      }))}
      stats={stats}
      geminiConfigured={isGeminiConfigured()}
    />
  );
}
