import { count } from "drizzle-orm";
import { getDb } from "./index";
import {
  examBlueprints,
  objectiveQuestions,
  studyChapters,
  subjects,
  subjectiveQuestions,
} from "./schema";
import { SUBJECTS_SEED } from "@/data/subjects";
import { EXAM_BLUEPRINTS_SEED } from "@/data/blueprints";
import { CHAPTERS_TECH_PART1 } from "@/data/chapters-tech-part1";
import { CHAPTERS_TECH_PART2 } from "@/data/chapters-tech-part2";
import { CHAPTERS_GK_PM } from "@/data/chapters-gk-pm";
import { QUESTIONS_TECH_1 } from "@/data/questions-tech-1";
import { QUESTIONS_TECH_2 } from "@/data/questions-tech-2";
import { QUESTIONS_GK_PM } from "@/data/questions-gk-pm";
import { QUESTIONS_EXTRA } from "@/data/questions-extra";
import { SUBJECTIVE_QUESTIONS_SEED } from "@/data/questions-subjective";

let _seedPromise: Promise<void> | null = null;

export async function runSeed(force = false) {
  const db = await getDb();

  const existingSubjects = await db.select({ value: count() }).from(subjects);
  const subjectCount = Number(existingSubjects[0]?.value ?? 0);

  if (!force && subjectCount >= SUBJECTS_SEED.length) {
    const existingObj = await db
      .select({ value: count() })
      .from(objectiveQuestions);
    if (Number(existingObj[0]?.value ?? 0) >= 130) {
      return;
    }
  }

  for (const sub of SUBJECTS_SEED) {
    await db
      .insert(subjects)
      .values(sub)
      .onConflictDoUpdate({
        target: subjects.slug,
        set: {
          nameEn: sub.nameEn,
          nameNe: sub.nameNe,
          category: sub.category,
          levels: sub.levels,
          provinces: sub.provinces,
          paperCoverage: sub.paperCoverage,
          weightage5th: sub.weightage5th,
          weightage4th: sub.weightage4th,
          summaryEn: sub.summaryEn,
          summaryNe: sub.summaryNe,
          sortOrder: sub.sortOrder,
        },
      });
  }

  for (const bp of EXAM_BLUEPRINTS_SEED) {
    await db
      .insert(examBlueprints)
      .values(bp)
      .onConflictDoUpdate({
        target: examBlueprints.slug,
        set: {
          titleEn: bp.titleEn,
          titleNe: bp.titleNe,
          mode: bp.mode,
          province: bp.province,
          level: bp.level,
          paper: bp.paper,
          totalQuestions: bp.totalQuestions,
          durationMinutes: bp.durationMinutes,
          negativeMarkingPct: bp.negativeMarkingPct,
          sections: bp.sections,
        },
      });
  }

  const allChapters = [
    ...CHAPTERS_TECH_PART1,
    ...CHAPTERS_TECH_PART2,
    ...CHAPTERS_GK_PM,
  ];
  for (const ch of allChapters) {
    await db
      .insert(studyChapters)
      .values(ch)
      .onConflictDoUpdate({
        target: studyChapters.slug,
        set: {
          subjectSlug: ch.subjectSlug,
          titleEn: ch.titleEn,
          titleNe: ch.titleNe,
          levelTag: ch.levelTag,
          overviewEn: ch.overviewEn,
          overviewNe: ch.overviewNe,
          keyConcepts: ch.keyConcepts,
          formulas: ch.formulas,
          codesAndStandards: ch.codesAndStandards,
          comparisonTable: ch.comparisonTable,
          workedExamples: ch.workedExamples,
          examTips: ch.examTips,
          sortOrder: ch.sortOrder,
        },
      });
  }

  const existingObjCount = Number(
    (await db.select({ value: count() }).from(objectiveQuestions))[0]?.value ?? 0
  );
  if (force || existingObjCount === 0) {
    const allObj = [
      ...QUESTIONS_TECH_1,
      ...QUESTIONS_TECH_2,
      ...QUESTIONS_GK_PM,
      ...QUESTIONS_EXTRA,
    ];
    for (let i = 0; i < allObj.length; i += 25) {
      await db.insert(objectiveQuestions).values(allObj.slice(i, i + 25));
    }
  }

  const existingSubjCount = Number(
    (await db.select({ value: count() }).from(subjectiveQuestions))[0]?.value ?? 0
  );
  if (force || existingSubjCount === 0) {
    for (let i = 0; i < SUBJECTIVE_QUESTIONS_SEED.length; i += 16) {
      await db
        .insert(subjectiveQuestions)
        .values(SUBJECTIVE_QUESTIONS_SEED.slice(i, i + 16));
    }
  }
}

export async function ensureSeeded() {
  if (!_seedPromise) {
    _seedPromise = runSeed(false).catch((err) => {
      _seedPromise = null;
      throw err;
    });
  }
  return _seedPromise;
}

if (
  typeof process !== "undefined" &&
  process.argv[1] &&
  process.argv[1].endsWith("seed.ts")
) {
  runSeed(false)
    .then(() => {
      console.log("Seed completed successfully.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seed failed:", err);
      process.exit(1);
    });
}
