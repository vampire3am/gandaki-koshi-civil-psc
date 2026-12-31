import { asc, count, desc, eq } from "drizzle-orm";
import { getDb, getDbBackend } from "./index";
import { ensureSeeded } from "./seed";
import {
  aiGenerationLogs,
  examBlueprints,
  objectiveQuestions,
  practiceAttempts,
  studyChapters,
  subjects,
  subjectiveQuestions,
  subjectiveSubmissions,
} from "./schema";

export async function getPlatformStats() {
  await ensureSeeded();
  const db = await getDb();

  const [subjRows, chRows, objRows, subQRows, bpRows, attemptRows, aiRows] =
    await Promise.all([
      db.select({ value: count() }).from(subjects),
      db.select({ value: count() }).from(studyChapters),
      db.select({ value: count() }).from(objectiveQuestions),
      db.select({ value: count() }).from(subjectiveQuestions),
      db.select({ value: count() }).from(examBlueprints),
      db.select({ value: count() }).from(practiceAttempts),
      db.select({ value: count() }).from(aiGenerationLogs),
    ]);

  return {
    subjectsCount: Number(subjRows[0]?.value ?? 0),
    chaptersCount: Number(chRows[0]?.value ?? 0),
    objectiveCount: Number(objRows[0]?.value ?? 0),
    subjectiveCount: Number(subQRows[0]?.value ?? 0),
    blueprintsCount: Number(bpRows[0]?.value ?? 0),
    attemptsCount: Number(attemptRows[0]?.value ?? 0),
    aiLogsCount: Number(aiRows[0]?.value ?? 0),
    dbBackend: getDbBackend(),
  };
}

export async function listSubjectsWithChapters() {
  await ensureSeeded();
  const db = await getDb();
  const [allSubjects, allChapters, allObj] = await Promise.all([
    db.select().from(subjects).orderBy(asc(subjects.sortOrder)),
    db.select().from(studyChapters).orderBy(asc(studyChapters.sortOrder)),
    db
      .select({
        subjectSlug: objectiveQuestions.subjectSlug,
        id: objectiveQuestions.id,
      })
      .from(objectiveQuestions),
  ]);

  const countsBySubject = new Map<string, number>();
  for (const row of allObj) {
    countsBySubject.set(
      row.subjectSlug,
      (countsBySubject.get(row.subjectSlug) ?? 0) + 1
    );
  }

  return allSubjects.map((s) => ({
    ...s,
    chapters: allChapters.filter((c) => c.subjectSlug === s.slug),
    questionCount: countsBySubject.get(s.slug) ?? 0,
  }));
}

export async function getChapterBySubjectSlug(slug: string) {
  await ensureSeeded();
  const db = await getDb();
  const [subjectRow] = await db
    .select()
    .from(subjects)
    .where(eq(subjects.slug, slug));
  if (!subjectRow) return null;

  const [chapters, sampleQuestions, sampleSubjective] = await Promise.all([
    db
      .select()
      .from(studyChapters)
      .where(eq(studyChapters.subjectSlug, slug))
      .orderBy(asc(studyChapters.sortOrder)),
    db
      .select()
      .from(objectiveQuestions)
      .where(eq(objectiveQuestions.subjectSlug, slug))
      .orderBy(desc(objectiveQuestions.id))
      .limit(12),
    db
      .select()
      .from(subjectiveQuestions)
      .where(eq(subjectiveQuestions.subjectSlug, slug))
      .orderBy(asc(subjectiveQuestions.setNumber)),
  ]);

  return {
    subject: subjectRow,
    chapters,
    sampleQuestions,
    sampleSubjective,
  };
}

export async function listBlueprints() {
  await ensureSeeded();
  const db = await getDb();
  return db.select().from(examBlueprints).orderBy(asc(examBlueprints.id));
}

export async function queryObjectiveQuestions(filters: {
  subjectSlug?: string;
  province?: string;
  level?: string;
  sectionBucket?: string;
  difficulty?: string;
  excludeIds?: number[];
  limit?: number;
}) {
  await ensureSeeded();
  const db = await getDb();
  const all = await db
    .select()
    .from(objectiveQuestions)
    .orderBy(desc(objectiveQuestions.id));

  const excludeSet = new Set(filters.excludeIds ?? []);
  const normDiff = (d: string) =>
    d === "foundation" ? "easy" : d === "standard" ? "medium" : d === "advanced" ? "hard" : d;

  const filtered = all.filter((q) => {
    if (excludeSet.has(q.id)) return false;
    if (
      filters.subjectSlug &&
      filters.subjectSlug !== "all" &&
      q.subjectSlug !== filters.subjectSlug
    ) {
      return false;
    }
    if (
      filters.province &&
      filters.province !== "both" &&
      q.province !== "both" &&
      q.province !== filters.province
    ) {
      return false;
    }
    if (
      filters.level &&
      filters.level !== "both" &&
      q.level !== "both" &&
      q.level !== filters.level
    ) {
      return false;
    }
    if (
      filters.sectionBucket &&
      filters.sectionBucket !== "all" &&
      q.sectionBucket !== filters.sectionBucket
    ) {
      return false;
    }
    if (
      filters.difficulty &&
      filters.difficulty !== "all" &&
      normDiff(q.difficulty) !== normDiff(filters.difficulty)
    ) {
      return false;
    }
    return true;
  });

  return filtered.slice(0, filters.limit ?? 250);
}

function scaleSectionsToCount<
  T extends { label: string; labelNe: string; bucket: string; count: number; marksEach: number },
>(sections: T[], targetTotal: number): T[] {
  const baseTotal = sections.reduce((sum, s) => sum + s.count, 0);
  if (!baseTotal || targetTotal === baseTotal) return sections;

  const rawShares = sections.map((s) => (s.count / baseTotal) * targetTotal);
  const floored = rawShares.map((v) =>
    targetTotal >= sections.length ? Math.max(1, Math.floor(v)) : Math.floor(v)
  );
  let diff = targetTotal - floored.reduce((a, b) => a + b, 0);

  const remainders = rawShares
    .map((v, idx) => ({ idx, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac);

  let ptr = 0;
  while (diff > 0 && remainders.length > 0) {
    floored[remainders[ptr % remainders.length].idx] += 1;
    diff -= 1;
    ptr += 1;
  }
  while (diff < 0 && remainders.length > 0) {
    const idx = remainders[remainders.length - 1 - (ptr % remainders.length)].idx;
    if (floored[idx] > (targetTotal >= sections.length ? 1 : 0)) {
      floored[idx] -= 1;
      diff += 1;
    }
    ptr += 1;
    if (ptr > remainders.length * 4) break;
  }

  return sections.map((s, idx) => ({ ...s, count: floored[idx] }));
}

export async function assembleExamPaper(
  blueprintSlug: string,
  province?: string,
  excludeIds: Set<number> = new Set(),
  difficulty: string = "all",
  customCount?: number
) {
  await ensureSeeded();
  const db = await getDb();
  const [bpRaw] = await db
    .select()
    .from(examBlueprints)
    .where(eq(examBlueprints.slug, blueprintSlug));
  if (!bpRaw) return null;

  const validCustomCount =
    typeof customCount === "number" &&
    Number.isFinite(customCount) &&
    customCount >= 5 &&
    customCount <= 130 &&
    bpRaw.paper === "paper1"
      ? Math.round(customCount)
      : null;

  const scaledSections = validCustomCount
    ? scaleSectionsToCount(bpRaw.sections, validCustomCount)
    : bpRaw.sections;
  const effectiveTotal = scaledSections.reduce((s, x) => s + x.count, 0);
  const bp = validCustomCount
    ? {
        ...bpRaw,
        totalQuestions: effectiveTotal,
        durationMinutes: Math.max(
          5,
          Math.round((bpRaw.durationMinutes / Math.max(1, bpRaw.totalQuestions)) * effectiveTotal)
        ),
        sections: scaledSections,
      }
    : bpRaw;

  const targetProvince = province || bp.province;
  const normDiff = (d: string) =>
    d === "foundation" ? "easy" : d === "standard" ? "medium" : d === "advanced" ? "hard" : d;
  const targetDiff = difficulty !== "all" ? normDiff(difficulty) : "all";

  if (bp.paper === "paper2") {
    const allSubj = await db
      .select()
      .from(subjectiveQuestions)
      .where(eq(subjectiveQuestions.level, bp.level))
      .orderBy(asc(subjectiveQuestions.setNumber), desc(subjectiveQuestions.id));

    const filtered = allSubj.filter(
      (q) =>
        (targetProvince === "both" ||
          q.province === "both" ||
          q.province === targetProvince) &&
        (targetDiff === "all" || normDiff(q.difficulty) === targetDiff)
    );

    const ordered =
      filtered.length >= bp.totalQuestions
        ? filtered
        : [
            ...filtered,
            ...allSubj.filter(
              (q) =>
                !filtered.some((f) => f.id === q.id) &&
                (targetProvince === "both" ||
                  q.province === "both" ||
                  q.province === targetProvince)
            ),
          ];

    return {
      blueprint: bp,
      objectiveQuestions: [],
      subjectiveQuestions: ordered.slice(0, bp.totalQuestions),
    };
  }

  const allObj = await db
    .select()
    .from(objectiveQuestions)
    .orderBy(desc(objectiveQuestions.id));

  // Strict tier-first ordering: NEVER let an unseen easy question displace a hard question!
  const diffRank = (rawDiff: string): number => {
    if (targetDiff === "all") return 0;
    const d = normDiff(rawDiff);
    if (d === targetDiff) return 0;
    if (targetDiff === "hard") return d === "medium" ? 1 : 2;
    if (targetDiff === "medium") return d === "hard" ? 1 : 2;
    return d === "medium" ? 1 : 2;
  };

  const nowMs = Date.now();
  const randKey = new Map(allObj.map((q) => [q.id, Math.random()]));

  const ordered = [...allObj].sort((a, b) => {
    const da = diffRank(a.difficulty);
    const dbRank = diffRank(b.difficulty);
    if (da !== dbRank) return da - dbRank;
    const sa = excludeIds.has(a.id) ? 1 : 0;
    const sb = excludeIds.has(b.id) ? 1 : 0;
    if (sa !== sb) return sa - sb;
    const aFresh = a.createdAt && nowMs - a.createdAt.getTime() < 45000 ? 0 : 1;
    const bFresh = b.createdAt && nowMs - b.createdAt.getTime() < 45000 ? 0 : 1;
    if (aFresh !== bFresh) return aFresh - bFresh;
    return (randKey.get(a.id) ?? 0) - (randKey.get(b.id) ?? 0);
  });

  const levelPool = ordered.filter((q) => {
    const provOk =
      targetProvince === "both" ||
      q.province === "both" ||
      q.province === targetProvince;
    const lvlOk = q.level === "both" || q.level === bp.level;
    return provOk && lvlOk;
  });

  const usedIds = new Set<number>();
  const assembled: Array<(typeof allObj)[number] & { sectionLabel: string; sectionLabelNe: string }> =
    [];

  for (const sec of bp.sections) {
    if (sec.count <= 0) continue;
    const matchBucket = (q: (typeof allObj)[number]) =>
      q.sectionBucket === sec.bucket ||
      (sec.bucket === "technical" && q.sectionBucket === "drawing");

    // 1. Exact level & province, prioritized by exact tier then unseen
    const primary = levelPool.filter((q) => !usedIds.has(q.id) && matchBucket(q));
    // 2. If still short, prefer exact difficulty across levels/provinces before relaxing difficulty
    const crossLevelExactTier =
      primary.length >= sec.count
        ? primary
        : [
            ...primary,
            ...ordered.filter(
              (q) =>
                !usedIds.has(q.id) &&
                !primary.some((p) => p.id === q.id) &&
                matchBucket(q) &&
                diffRank(q.difficulty) === 0
            ),
          ];
    // 3. Final fallback across remaining buckets/tiers so requested question count is always met
    const fallbackCandidates =
      crossLevelExactTier.length >= sec.count
        ? crossLevelExactTier
        : [
            ...crossLevelExactTier,
            ...ordered.filter(
              (q) =>
                !usedIds.has(q.id) &&
                !crossLevelExactTier.some((c) => c.id === q.id) &&
                matchBucket(q)
            ),
          ];

    const finalPool =
      fallbackCandidates.length >= sec.count
        ? fallbackCandidates
        : [
            ...fallbackCandidates,
            ...ordered.filter(
              (q) =>
                !usedIds.has(q.id) &&
                !fallbackCandidates.some((c) => c.id === q.id)
            ),
          ];

    const picked = finalPool.slice(0, sec.count);
    for (const q of picked) {
      usedIds.add(q.id);
      assembled.push({
        ...q,
        sectionLabel: sec.label,
        sectionLabelNe: sec.labelNe,
      });
    }
  }

  return {
    blueprint: bp,
    objectiveQuestions: assembled,
    subjectiveQuestions: [],
  };
}

export async function listSubjectiveQuestions(filters: {
  level?: string;
  subjectSlug?: string;
  province?: string;
  difficulty?: string;
}) {
  await ensureSeeded();
  const db = await getDb();
  const all = await db
    .select()
    .from(subjectiveQuestions)
    .orderBy(asc(subjectiveQuestions.level), asc(subjectiveQuestions.setNumber), desc(subjectiveQuestions.id));

  const normDiff = (d: string) =>
    d === "foundation" ? "easy" : d === "standard" ? "medium" : d === "advanced" ? "hard" : d;

  return all.filter((q) => {
    if (filters.level && filters.level !== "both" && q.level !== filters.level) {
      return false;
    }
    if (
      filters.subjectSlug &&
      filters.subjectSlug !== "all" &&
      q.subjectSlug !== filters.subjectSlug
    ) {
      return false;
    }
    if (
      filters.province &&
      filters.province !== "both" &&
      q.province !== "both" &&
      q.province !== filters.province
    ) {
      return false;
    }
    if (
      filters.difficulty &&
      filters.difficulty !== "all" &&
      normDiff(q.difficulty) !== normDiff(filters.difficulty)
    ) {
      return false;
    }
    return true;
  });
}

export async function listRecentAttempts(limit = 15) {
  await ensureSeeded();
  const db = await getDb();
  return db
    .select()
    .from(practiceAttempts)
    .orderBy(desc(practiceAttempts.createdAt))
    .limit(limit);
}

export async function listRecentSubmissions(limit = 15) {
  await ensureSeeded();
  const db = await getDb();
  return db
    .select()
    .from(subjectiveSubmissions)
    .orderBy(desc(subjectiveSubmissions.createdAt))
    .limit(limit);
}

export async function listAiLogs(limit = 15) {
  await ensureSeeded();
  const db = await getDb();
  return db
    .select()
    .from(aiGenerationLogs)
    .orderBy(desc(aiGenerationLogs.createdAt))
    .limit(limit);
}
