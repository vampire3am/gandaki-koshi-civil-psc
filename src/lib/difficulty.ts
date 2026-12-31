export type DifficultyTier = "easy" | "medium" | "hard";

export function normalizeDifficulty(raw?: string | null): DifficultyTier {
  const v = (raw ?? "").toLowerCase().trim();
  if (v === "easy" || v === "foundation") return "easy";
  if (v === "hard" || v === "advanced") return "hard";
  return "medium";
}

export function getDifficultyLabel(
  raw: string,
  lang: "en" | "ne" = "en"
): string {
  const tier = normalizeDifficulty(raw);
  if (lang === "ne") {
    if (tier === "easy") return "सजिलो (High-Yield Hard)";
    if (tier === "hard") return "कठिन (शुद्ध सैद्धान्तिक)";
    return "मध्यम (Hardest Applied)";
  }
  if (tier === "easy") return "Easy (Hardest Traps)";
  if (tier === "hard") return "Hard (Pure Theory Brutal)";
  return "Medium (Hardest Tier)";
}

export function getDifficultyBadgeStyle(raw: string): string {
  const tier = normalizeDifficulty(raw);
  if (tier === "easy") {
    return "border-[#135e66] bg-[#e0eeef] text-[#135e66]";
  }
  if (tier === "hard") {
    return "border-[#b44323] bg-[#fae8e3] text-[#b44323]";
  }
  return "border-[#8c6b2f] bg-[#f6ead6] text-[#6d4f18]";
}
