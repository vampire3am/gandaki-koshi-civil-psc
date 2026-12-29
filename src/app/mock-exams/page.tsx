import React from "react";
import { MockExamClient } from "@/components/MockExamClient";
import { listBlueprints } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function MockExamsPage({
  searchParams,
}: {
  searchParams: Promise<{ blueprint?: string; difficulty?: string }>;
}) {
  const sp = await searchParams;
  const blueprints = await listBlueprints();

  return (
    <MockExamClient
      blueprints={blueprints}
      initialBlueprintSlug={sp.blueprint}
      initialDifficulty={sp.difficulty}
    />
  );
}
