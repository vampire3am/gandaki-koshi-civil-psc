export interface ShuffleableQuestion {
  questionEn: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
}

function fnv1a32(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function hasPositionalOptionText(optionsEn: string[]): boolean {
  return optionsEn.some((opt) =>
    /^\s*(all of (the )?above|none of (the )?above|both \(?[a-d]\)? (and|&) \(?[a-d]\)?)/i.test(
      opt.trim()
    )
  );
}

/**
 * Shuffles a single question's 4 English+Nepali options in lockstep while placing
 * the correct answer at `targetCorrectSlot` (if provided) or a pseudorandom/random slot.
 */
export function shuffleSingleQuestionOptions<T extends ShuffleableQuestion>(
  item: T,
  options?: { targetSlot?: number; useRandom?: boolean; salt?: number }
): T {
  if (
    item.optionsEn.length !== 4 ||
    item.optionsNe.length !== 4 ||
    item.correctIndex < 0 ||
    item.correctIndex > 3 ||
    hasPositionalOptionText(item.optionsEn)
  ) {
    return item;
  }

  const rng = options?.useRandom
    ? Math.random
    : mulberry32(fnv1a32(item.questionEn) ^ ((options?.salt ?? 0) * 2654435761));

  const pairs = [0, 1, 2, 3].map((idx) => ({
    en: item.optionsEn[idx],
    ne: item.optionsNe[idx],
    isCorrect: idx === item.correctIndex,
  }));

  const correctPair = pairs.find((p) => p.isCorrect)!;
  const wrongPairs = pairs.filter((p) => !p.isCorrect);

  // Fisher-Yates shuffle the 3 distractors
  for (let i = wrongPairs.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [wrongPairs[i], wrongPairs[j]] = [wrongPairs[j], wrongPairs[i]];
  }

  const desiredSlot =
    options?.targetSlot !== undefined &&
    options.targetSlot >= 0 &&
    options.targetSlot <= 3
      ? options.targetSlot
      : Math.floor(rng() * 4);

  const finalPairs: typeof pairs = [];
  let wrongPtr = 0;
  for (let s = 0; s < 4; s++) {
    if (s === desiredSlot) {
      finalPairs.push(correctPair);
    } else {
      finalPairs.push(wrongPairs[wrongPtr++]);
    }
  }

  return {
    ...item,
    optionsEn: finalPairs.map((p) => p.en),
    optionsNe: finalPairs.map((p) => p.ne),
    correctIndex: desiredSlot,
  };
}

/**
 * Shuffles an entire batch of questions using a randomized balanced bag of slots [0, 1, 2, 3]
 * so A, B, C, and D each occur ~25% of the time with zero cyclic guessability.
 */
export function shuffleQuestionBatch<T extends ShuffleableQuestion>(
  items: T[],
  useRandom = false
): T[] {
  if (items.length === 0) return items;

  const seedBase = useRandom
    ? Math.floor(Math.random() * 0xffffffff)
    : fnv1a32(items.map((x) => x.questionEn.slice(0, 24)).join("|"));
  const rng = useRandom ? Math.random : mulberry32(seedBase);

  // Build shuffled 4-slot bags so answer letters are both evenly distributed (~25% each) and unpredictable
  const slotBag: number[] = [];
  const bagCount = Math.ceil(items.length / 4);
  for (let b = 0; b < bagCount; b++) {
    const mini = [0, 1, 2, 3];
    for (let i = mini.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [mini[i], mini[j]] = [mini[j], mini[i]];
    }
    slotBag.push(...mini);
  }

  return items.map((item, idx) =>
    shuffleSingleQuestionOptions(item, {
      targetSlot: slotBag[idx],
      useRandom,
      salt: idx + 1,
    })
  );
}
