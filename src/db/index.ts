import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";

export type AppDatabase =
  | NeonHttpDatabase<typeof schema>
  | PgliteDatabase<typeof schema>;

let _db: AppDatabase | null = null;
let _initPromise: Promise<AppDatabase> | null = null;
let _dbBackend: "neon" | "pglite" = "neon";

const DDL_SQL = `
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
);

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
);

CREATE TABLE IF NOT EXISTS objective_questions (
  id SERIAL PRIMARY KEY,
  subject_slug TEXT NOT NULL,
  province TEXT NOT NULL DEFAULT 'both',
  level TEXT NOT NULL DEFAULT 'both',
  paper TEXT NOT NULL DEFAULT 'paper1',
  section_bucket TEXT NOT NULL DEFAULT 'technical',
  difficulty TEXT NOT NULL DEFAULT 'standard',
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
);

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
);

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
);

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
);

CREATE TABLE IF NOT EXISTS subjective_submissions (
  id SERIAL PRIMARY KEY,
  question_id INTEGER NOT NULL,
  student_answer TEXT NOT NULL,
  ai_score INTEGER,
  max_marks INTEGER NOT NULL DEFAULT 5,
  ai_feedback JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_generation_logs (
  id SERIAL PRIMARY KEY,
  kind TEXT NOT NULL,
  subject_slug TEXT NOT NULL,
  level TEXT NOT NULL,
  province TEXT NOT NULL,
  model TEXT NOT NULL,
  generated_count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

ALTER TABLE objective_questions ADD COLUMN IF NOT EXISTS question_hash TEXT;
ALTER TABLE subjective_questions ADD COLUMN IF NOT EXISTS question_hash TEXT;
ALTER TABLE subjective_questions ADD COLUMN IF NOT EXISTS difficulty TEXT NOT NULL DEFAULT 'medium';
`;

async function createDbInstance(): Promise<AppDatabase> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (databaseUrl) {
    _dbBackend = "neon";
    const sql = neon(databaseUrl);
    return drizzleNeon(sql, { schema });
  }

  _dbBackend = "pglite";
  const [{ PGlite }, { drizzle: drizzlePglite }] = await Promise.all([
    import("@electric-sql/pglite"),
    import("drizzle-orm/pglite"),
  ]);
  const dataDir =
    process.env.NODE_ENV === "test" ? undefined : "./.local-pgdata";
  const client = new PGlite(dataDir);
  await client.exec(DDL_SQL);
  return drizzlePglite(client, { schema });
}

export async function getDb(): Promise<AppDatabase> {
  if (_db) return _db;
  if (!_initPromise) {
    _initPromise = createDbInstance().then((db) => {
      _db = db;
      return db;
    });
  }
  return _initPromise;
}

export function getDbBackend(): "neon" | "pglite" {
  return process.env.DATABASE_URL?.trim() ? "neon" : _dbBackend;
}
