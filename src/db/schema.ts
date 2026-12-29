import {
  pgTable,
  serial,
  text,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

export interface ChapterConcept {
  headingEn: string;
  headingNe: string;
  bodyEn: string;
  bodyNe: string;
}

export interface ChapterFormula {
  name: string;
  expression: string;
  variables: string;
  notes: string;
}

export interface ChapterCodeRef {
  code: string;
  clause: string;
  summaryEn: string;
  summaryNe: string;
}

export interface ChapterComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  question: string;
  solutionSteps: string[];
  answer: string;
}

export interface BlueprintSection {
  label: string;
  labelNe: string;
  bucket: "technical" | "drawing" | "gk" | "pm";
  count: number;
  marksEach: number;
}

export interface SubjectiveFeedback {
  strengths: string[];
  missingPoints: string[];
  improvedOutline: string;
  verdict: string;
}

export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameEn: text("name_en").notNull(),
  nameNe: text("name_ne").notNull(),
  category: text("category").notNull(), // 'technical' | 'drawing_geology' | 'gk_current' | 'public_management'
  levels: jsonb("levels").$type<string[]>().notNull(),
  provinces: jsonb("provinces").$type<string[]>().notNull(),
  paperCoverage: jsonb("paper_coverage").$type<string[]>().notNull(),
  weightage5th: integer("weightage_5th").notNull().default(8),
  weightage4th: integer("weightage_4th").notNull().default(8),
  summaryEn: text("summary_en").notNull(),
  summaryNe: text("summary_ne").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const studyChapters = pgTable("study_chapters", {
  id: serial("id").primaryKey(),
  subjectSlug: text("subject_slug").notNull(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleNe: text("title_ne").notNull(),
  levelTag: text("level_tag").notNull().default("both"), // 'both' | '5th' | '4th'
  overviewEn: text("overview_en").notNull(),
  overviewNe: text("overview_ne").notNull(),
  keyConcepts: jsonb("key_concepts").$type<ChapterConcept[]>().notNull(),
  formulas: jsonb("formulas").$type<ChapterFormula[]>().notNull(),
  codesAndStandards: jsonb("codes_and_standards")
    .$type<ChapterCodeRef[]>()
    .notNull(),
  comparisonTable: jsonb("comparison_table").$type<ChapterComparisonTable | null>(),
  workedExamples: jsonb("worked_examples").$type<WorkedExample[]>().notNull(),
  examTips: jsonb("exam_tips").$type<string[]>().notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const objectiveQuestions = pgTable("objective_questions", {
  id: serial("id").primaryKey(),
  subjectSlug: text("subject_slug").notNull(),
  province: text("province").notNull().default("both"), // 'both' | 'gandaki' | 'koshi'
  level: text("level").notNull().default("both"), // 'both' | '5th' | '4th'
  paper: text("paper").notNull().default("paper1"), // 'paper1' | 'tick'
  sectionBucket: text("section_bucket").notNull().default("technical"), // 'technical' | 'drawing' | 'gk' | 'pm'
  difficulty: text("difficulty").notNull().default("standard"), // 'foundation' | 'standard' | 'advanced'
  sourceTag: text("source_tag").notNull().default("curated_reference"), // 'curated_reference' | 'ppsc_pattern' | 'ai_generated'
  questionHash: text("question_hash"),
  questionEn: text("question_en").notNull(),
  questionNe: text("question_ne").notNull(),
  optionsEn: jsonb("options_en").$type<string[]>().notNull(),
  optionsNe: jsonb("options_ne").$type<string[]>().notNull(),
  correctIndex: integer("correct_index").notNull(),
  explanationEn: text("explanation_en").notNull(),
  explanationNe: text("explanation_ne").notNull(),
  codeRef: text("code_ref").notNull().default("PPSC Syllabus"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subjectiveQuestions = pgTable("subjective_questions", {
  id: serial("id").primaryKey(),
  subjectSlug: text("subject_slug").notNull(),
  province: text("province").notNull().default("both"),
  level: text("level").notNull().default("5th"), // '5th' | '4th' | 'both'
  paper: text("paper").notNull().default("paper2"),
  difficulty: text("difficulty").notNull().default("medium"), // 'easy' | 'medium' | 'hard'
  marks: integer("marks").notNull().default(5), // 5 | 10
  setNumber: integer("set_number").notNull().default(1), // 1..16
  questionHash: text("question_hash"),
  questionEn: text("question_en").notNull(),
  questionNe: text("question_ne").notNull(),
  modelAnswerEn: text("model_answer_en").notNull(),
  modelAnswerNe: text("model_answer_ne").notNull(),
  keyPoints: jsonb("key_points").$type<string[]>().notNull(),
  diagramHint: text("diagram_hint"),
  sourceTag: text("source_tag").notNull().default("curated_reference"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const examBlueprints = pgTable("exam_blueprints", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleNe: text("title_ne").notNull(),
  mode: text("mode").notNull(), // 'custom_blueprint' | 'official_ppsc'
  province: text("province").notNull().default("both"),
  level: text("level").notNull(), // '5th' | '4th'
  paper: text("paper").notNull(), // 'paper1' | 'paper2'
  totalQuestions: integer("total_questions").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  negativeMarkingPct: integer("negative_marking_pct").notNull().default(20),
  sections: jsonb("sections").$type<BlueprintSection[]>().notNull(),
});

export const practiceAttempts = pgTable("practice_attempts", {
  id: serial("id").primaryKey(),
  sessionKey: text("session_key").notNull(),
  province: text("province").notNull(),
  level: text("level").notNull(),
  mode: text("mode").notNull(),
  paper: text("paper").notNull(),
  subjectSlug: text("subject_slug"),
  totalQuestions: integer("total_questions").notNull(),
  correctCount: integer("correct_count").notNull(),
  score: integer("score").notNull(),
  maxScore: integer("max_score").notNull(),
  durationSeconds: integer("duration_seconds").notNull().default(0),
  details: jsonb("details").$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subjectiveSubmissions = pgTable("subjective_submissions", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id").notNull(),
  studentAnswer: text("student_answer").notNull(),
  aiScore: integer("ai_score"),
  maxMarks: integer("max_marks").notNull().default(5),
  aiFeedback: jsonb("ai_feedback").$type<SubjectiveFeedback | null>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiGenerationLogs = pgTable("ai_generation_logs", {
  id: serial("id").primaryKey(),
  kind: text("kind").notNull(), // 'objective' | 'subjective' | 'explanation' | 'grade'
  subjectSlug: text("subject_slug").notNull(),
  level: text("level").notNull(),
  province: text("province").notNull(),
  model: text("model").notNull(),
  generatedCount: integer("generated_count").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
