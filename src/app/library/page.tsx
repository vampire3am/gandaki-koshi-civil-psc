import React from "react";
import { LibraryIndexClient } from "@/components/LibraryIndexClient";
import { listSubjectsWithChapters } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function LibraryPage() {
  const subjects = await listSubjectsWithChapters();

  return (
    <LibraryIndexClient
      subjects={subjects.map((s) => ({
        id: s.id,
        slug: s.slug,
        nameEn: s.nameEn,
        nameNe: s.nameNe,
        category: s.category,
        levels: s.levels,
        weightage5th: s.weightage5th,
        weightage4th: s.weightage4th,
        summaryEn: s.summaryEn,
        summaryNe: s.summaryNe,
        questionCount: s.questionCount,
      }))}
    />
  );
}
