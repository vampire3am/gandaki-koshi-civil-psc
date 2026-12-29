import React from "react";
import { notFound } from "next/navigation";
import { ChapterReaderClient } from "@/components/ChapterReaderClient";
import { getChapterBySubjectSlug } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function SubjectChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getChapterBySubjectSlug(slug);
  if (!data) notFound();

  return (
    <ChapterReaderClient
      subject={data.subject}
      chapters={data.chapters}
      sampleQuestions={data.sampleQuestions}
      sampleSubjective={data.sampleSubjective}
    />
  );
}
