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

export async function assembleExamPaper(
  blueprintSlug: string,
  province?: string,
  excludeIds: Set<number> = new Set(),
  difficulty: string = "all"
) {
  await ensureSeeded();
  const db = await getDb();
  const [bp] = await db
    .select()
    .from(examBlueprints)
    .where(eq(examBlueprints.slug, blueprintSlug));
  if (!bp) return null;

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

  // Prioritize unseen & requested difficulty tier first, then fill cleanly
  const diffOrdered =
    targetDiff === "all"
      ? allObj
      : [
          ...allObj.filter((q) => normDiff(q.difficulty) === targetDiff),
          ...allObj.filter((q) => normDiff(q.difficulty) !== targetDiff),
        ];

  const unseenFirst = [
    ...diffOrdered.filter((q) => !excludeIds.has(q.id)),
    ...diffOrdered.filter((q) => excludeIds.has(q.id)),
  ];

  const levelPool = unseenFirst.filter((q) => {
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
    const candidates = levelPool.filter(
      (q) =>
        !usedIds.has(q.id) &&
        (q.sectionBucket === sec.bucket ||
          (sec.bucket === "technical" && q.sectionBucket === "drawing"))
    );
    // Fallback to unseenFirst across levels if level-specific pool has fewer items
    const fallbackCandidates =
      candidates.length >= sec.count
        ? candidates
        : [
            ...candidates,
            ...unseenFirst.filter(
              (q) =>
                !usedIds.has(q.id) &&
                !candidates.some((c) => c.id === q.id) &&
                (q.sectionBucket === sec.bucket ||
                  (sec.bucket === "technical" && q.sectionBucket === "drawing"))
            ),
          ];

    const picked = fallbackCandidates.slice(0, sec.count);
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
