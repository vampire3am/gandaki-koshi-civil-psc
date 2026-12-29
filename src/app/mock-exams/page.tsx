import React from "react";
import { MockExamClient } from "@/components/MockExamClient";
import { listBlueprints } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function MockExamsPage({
  searchParams,
}: {
  searchParams: Promise<{
    blueprint?: string;
    difficulty?: string;
    count?: string;
    secPerQ?: string;
  }>;
}) {
  const sp = await searchParams;
  const blueprints = await listBlueprints();
  const parsedCount = sp.count ? Number(sp.count) : undefined;
  const parsedSec = sp.secPerQ ? Number(sp.secPerQ) : undefined;

  return (
    <MockExamClient
      blueprints={blueprints}
      initialBlueprintSlug={sp.blueprint}
      initialDifficulty={sp.difficulty}
      initialCount={
        parsedCount && Number.isFinite(parsedCount) && parsedCount >= 5
          ? parsedCount
          : undefined
      }
      initialSecPerQ={
        parsedSec !== undefined && Number.isFinite(parsedSec) && parsedSec >= 0
          ? parsedSec
          : undefined
      }
    />
  );
}
