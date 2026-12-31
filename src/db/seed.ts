import { neon } from "@neondatabase/serverless";
import { count, eq, inArray } from "drizzle-orm";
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
import { QUESTIONS_HARDEST_TIERS } from "@/data/questions-hardest-tiers";
import { QUESTIONS_BRUTAL_HARD } from "@/data/questions-brutal-hard";
import { SUBJECTIVE_QUESTIONS_SEED } from "@/data/questions-subjective";
import { normalizeDifficulty } from "@/lib/difficulty";
import { computeQuestionHash } from "@/lib/gemini";
import { shuffleQuestionBatch } from "@/lib/shuffle-options";

let _seedPromise: Promise<void> | null = null;

async function ensureNeonTablesExist() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return;
  const sql = neon(url);

  await sql`
    CREATE TABLE IF NOT EXISTS subjects (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name_en TEXT NOT NULL,
      name_ne TEXT NOT NULL,
      category TEXT NOT NULL,
      levels JSONB NOT NULL,
      provinces JSONB NOT NULL,
      paper_coverage JSONB NOT NULL,
      weightage_5th INTEGER NOT NULL DEFAULT 8,
      weightage_4th INTEGER NOT NULL DEFAULT 8,
      summary_en TEXT NOT NULL,
      summary_ne TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS study_chapters (
      id SERIAL PRIMARY KEY,
      subject_slug TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL,
      title_ne TEXT NOT NULL,
      level_tag TEXT NOT NULL DEFAULT 'both',
      overview_en TEXT NOT NULL,
      overview_ne TEXT NOT NULL,
      key_concepts JSONB NOT NULL,
      formulas JSONB NOT NULL,
      codes_and_standards JSONB NOT NULL,
      comparison_table JSONB,
      worked_examples JSONB NOT NULL,
      exam_tips JSONB NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS objective_questions (
      id SERIAL PRIMARY KEY,
      subject_slug TEXT NOT NULL,
      province TEXT NOT NULL DEFAULT 'both',
      level TEXT NOT NULL DEFAULT 'both',
      paper TEXT NOT NULL DEFAULT 'paper1',
      section_bucket TEXT NOT NULL DEFAULT 'technical',
      difficulty TEXT NOT NULL DEFAULT 'medium',
      source_tag TEXT NOT NULL DEFAULT 'curated_reference',
      question_hash TEXT,
      question_en TEXT NOT NULL,
      question_ne TEXT NOT NULL,
      options_en JSONB NOT NULL,
      options_ne JSONB NOT NULL,
      correct_index INTEGER NOT NULL,
      explanation_en TEXT NOT NULL,
      explanation_ne TEXT NOT NULL,
      code_ref TEXT NOT NULL DEFAULT 'PPSC Syllabus',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE objective_questions ADD COLUMN IF NOT EXISTS question_hash TEXT`;
  await sql`
    CREATE TABLE IF NOT EXISTS subjective_questions (
      id SERIAL PRIMARY KEY,
      subject_slug TEXT NOT NULL,
      province TEXT NOT NULL DEFAULT 'both',
      level TEXT NOT NULL DEFAULT '5th',
      paper TEXT NOT NULL DEFAULT 'paper2',
      difficulty TEXT NOT NULL DEFAULT 'medium',
      marks INTEGER NOT NULL DEFAULT 5,
      set_number INTEGER NOT NULL DEFAULT 1,
      question_hash TEXT,
      question_en TEXT NOT NULL,
      question_ne TEXT NOT NULL,
      model_answer_en TEXT NOT NULL,
      model_answer_ne TEXT NOT NULL,
      key_points JSONB NOT NULL,
      diagram_hint TEXT,
      source_tag TEXT NOT NULL DEFAULT 'curated_reference',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE subjective_questions ADD COLUMN IF NOT EXISTS question_hash TEXT`;
  await sql`ALTER TABLE subjective_questions ADD COLUMN IF NOT EXISTS difficulty TEXT NOT NULL DEFAULT 'medium'`;
  await sql`
    CREATE TABLE IF NOT EXISTS exam_blueprints (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL,
      title_ne TEXT NOT NULL,
      mode TEXT NOT NULL,
      province TEXT NOT NULL DEFAULT 'both',
      level TEXT NOT NULL,
      paper TEXT NOT NULL,
      total_questions INTEGER NOT NULL,
      duration_minutes INTEGER NOT NULL,
      negative_marking_pct INTEGER NOT NULL DEFAULT 20,
      sections JSONB NOT NULL
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS practice_attempts (
      id SERIAL PRIMARY KEY,
      session_key TEXT NOT NULL,
      province TEXT NOT NULL,
      level TEXT NOT NULL,
      mode TEXT NOT NULL,
      paper TEXT NOT NULL,
      subject_slug TEXT,
      total_questions INTEGER NOT NULL,
      correct_count INTEGER NOT NULL,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      details JSONB NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS subjective_submissions (
      id SERIAL PRIMARY KEY,
      question_id INTEGER NOT NULL,
      student_answer TEXT NOT NULL,
      ai_score INTEGER,
      max_marks INTEGER NOT NULL DEFAULT 5,
      ai_feedback JSONB,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS ai_generation_logs (
      id SERIAL PRIMARY KEY,
      kind TEXT NOT NULL,
      subject_slug TEXT NOT NULL,
      level TEXT NOT NULL,
      province TEXT NOT NULL,
      model TEXT NOT NULL,
      generated_count INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `;
}

export async function runSeed(force = false) {
  await ensureNeonTablesExist();
  const db = await getDb();

  const existingSubjects = await db.select({ value: count() }).from(subjects);
  const subjectCount = Number(existingSubjects[0]?.value ?? 0);
  const existingObjCount = Number(
    (await db.select({ value: count() }).from(objectiveQuestions))[0]?.value ?? 0
  );

  // Fast exit only if subjects, hardest + brutal-hard tier questions, AND difficulty normalization are already complete
  const tierMarkerHash = computeQuestionHash(
    QUESTIONS_BRUTAL_HARD[QUESTIONS_BRUTAL_HARD.length - 1].questionEn
  );
  const [tierMarkerRow, legacyDiffRow, hardSlotCounts] = await Promise.all([
    db
      .select({ id: objectiveQuestions.id })
      .from(objectiveQuestions)
      .where(eq(objectiveQuestions.questionHash, tierMarkerHash))
      .limit(1),
    db
      .select({ id: objectiveQuestions.id })
      .from(objectiveQuestions)
      .where(
        inArray(objectiveQuestions.difficulty, [
          "foundation",
          "standard",
          "advanced",
        ])
      )
      .limit(1),
    db
      .select({
        correctIndex: objectiveQuestions.correctIndex,
        difficulty: objectiveQuestions.difficulty,
      })
      .from(objectiveQuestions),
  ]);

  const totalObjInDb = hardSlotCounts.length;
  const hardRowsInDb = hardSlotCounts.filter(
    (r) => normalizeDifficulty(r.difficulty) === "hard"
  );
  const hardASlotCount = hardRowsInDb.filter((r) => r.correctIndex === 0).length;
  const dSlotCount = hardSlotCounts.filter((r) => r.correctIndex === 3).length;
  const answersNeedReshuffle =
    (hardRowsInDb.length >= 10 && hardASlotCount > hardRowsInDb.length * 0.45) ||
    (totalObjInDb >= 50 && dSlotCount < totalObjInDb * 0.14);

  if (
    !force &&
    subjectCount >= SUBJECTS_SEED.length &&
    existingObjCount >= 240 &&
    tierMarkerRow.length > 0 &&
    legacyDiffRow.length === 0 &&
    !answersNeedReshuffle
  ) {
    return;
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

  // Normalize legacy difficulty values and demote legacy numerical Hard rows if v3 Theoretical marker is absent
  if (tierMarkerRow.length === 0 && existingObjCount > 0) {
    await db
      .update(objectiveQuestions)
      .set({ difficulty: "medium" })
      .where(eq(objectiveQuestions.difficulty, "hard"));
  }
  await db
    .update(objectiveQuestions)
    .set({ difficulty: "easy" })
    .where(eq(objectiveQuestions.difficulty, "foundation"));
  await db
    .update(objectiveQuestions)
    .set({ difficulty: "medium" })
    .where(eq(objectiveQuestions.difficulty, "standard"));
  await db
    .update(objectiveQuestions)
    .set({ difficulty: "hard" })
    .where(eq(objectiveQuestions.difficulty, "advanced"));

  // Deduplicate by questionHash when topping up existing Neon or PGlite DB
  const existingRows = await db
    .select({
      questionEn: objectiveQuestions.questionEn,
      questionHash: objectiveQuestions.questionHash,
    })
    .from(objectiveQuestions);

  const knownObjHashes = new Set(
    existingRows.map(
      (r) => r.questionHash || computeQuestionHash(r.questionEn)
    )
  );

  const rawAllObj = [
    ...QUESTIONS_TECH_1,
    ...QUESTIONS_TECH_2,
    ...QUESTIONS_GK_PM,
    ...QUESTIONS_EXTRA,
    ...QUESTIONS_HARDEST_TIERS,
    ...QUESTIONS_BRUTAL_HARD,
  ];
  const allObj = shuffleQuestionBatch(rawAllObj, false);

  const missingObj = allObj
    .map((q) => ({
      ...q,
      difficulty: normalizeDifficulty(q.difficulty),
      questionHash: computeQuestionHash(q.questionEn),
    }))
    .filter((q) => {
      if (!force && knownObjHashes.has(q.questionHash)) return false;
      knownObjHashes.add(q.questionHash);
      return true;
    });

  for (let i = 0; i < missingObj.length; i += 25) {
    await db.insert(objectiveQuestions).values(missingObj.slice(i, i + 25));
  }

  if (tierMarkerRow.length === 0) {
    const theoreticalHardHashes = allObj
      .filter((q) => normalizeDifficulty(q.difficulty) === "hard")
      .map((q) => computeQuestionHash(q.questionEn));
    if (theoreticalHardHashes.length > 0) {
      await db
        .update(objectiveQuestions)
        .set({ difficulty: "hard" })
        .where(inArray(objectiveQuestions.questionHash, theoreticalHardHashes));
    }
  }

  // Randomize & rebalance A/B/C/D options across ALL existing rows if skewed toward A or missing D
  if (answersNeedReshuffle) {
    const allDbObjs = await db
      .select({
        id: objectiveQuestions.id,
        questionEn: objectiveQuestions.questionEn,
        optionsEn: objectiveQuestions.optionsEn,
        optionsNe: objectiveQuestions.optionsNe,
        correctIndex: objectiveQuestions.correctIndex,
      })
      .from(objectiveQuestions);

    const balancedDbObjs = shuffleQuestionBatch(allDbObjs, false);
    const pendingUpdates = balancedDbObjs.filter((updated, i) => {
      const orig = allDbObjs[i];
      return (
        updated.correctIndex !== orig.correctIndex ||
        updated.optionsEn[0] !== orig.optionsEn[0]
      );
    });
    for (let i = 0; i < pendingUpdates.length; i += 25) {
      await Promise.all(
        pendingUpdates.slice(i, i + 25).map((updated) =>
          db
            .update(objectiveQuestions)
            .set({
              optionsEn: updated.optionsEn,
              optionsNe: updated.optionsNe,
              correctIndex: updated.correctIndex,
            })
            .where(eq(objectiveQuestions.id, updated.id))
        )
      );
    }
  }

  const existingSubjRows = await db
    .select({
      id: subjectiveQuestions.id,
      marks: subjectiveQuestions.marks,
      questionEn: subjectiveQuestions.questionEn,
      questionHash: subjectiveQuestions.questionHash,
    })
    .from(subjectiveQuestions);

  const knownSubjHashes = new Set(
    existingSubjRows.map(
      (r) => r.questionHash || computeQuestionHash(r.questionEn)
    )
  );

  const missingSubj = SUBJECTIVE_QUESTIONS_SEED.map((q) => ({
    ...q,
    difficulty: q.marks === 10 ? "hard" : q.setNumber % 3 === 1 ? "easy" : "medium",
    questionHash: computeQuestionHash(q.questionEn),
  })).filter((q) => {
    if (!force && knownSubjHashes.has(q.questionHash)) return false;
    knownSubjHashes.add(q.questionHash);
    return true;
  });

  if (missingSubj.length > 0) {
    for (let i = 0; i < missingSubj.length; i += 16) {
      await db.insert(subjectiveQuestions).values(missingSubj.slice(i, i + 16));
    }
  } else if (existingSubjRows.length > 0) {
    // Ensure existing subjective rows have meaningful easy/medium/hard tiers
    for (const row of existingSubjRows) {
      const inferred =
        row.marks === 10 ? "hard" : row.id % 3 === 1 ? "easy" : "medium";
      await db
        .update(subjectiveQuestions)
        .set({ difficulty: inferred })
        .where(eq(subjectiveQuestions.id, row.id));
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
