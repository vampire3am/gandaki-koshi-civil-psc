import { createHash } from "node:crypto";
import dns from "node:dns";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { normalizeDifficulty, type DifficultyTier } from "./difficulty";
import { shuffleQuestionBatch } from "./shuffle-options";

try {
  dns.setDefaultResultOrder("ipv4first");
} catch {
  // ignore on edge runtimes
}

const GENERATED_MCQ_SCHEMA = z.object({
  questions: z.array(
    z.object({
      questionEn: z.string().min(10),
      questionNe: z.string().min(6),
      optionsEn: z.array(z.string().min(1)).length(4),
      optionsNe: z.array(z.string().min(1)).length(4),
      correctIndex: z.number().int().min(0).max(3),
      explanationEn: z.string().min(10),
      explanationNe: z.string().min(6),
      codeRef: z.string().min(2),
      difficulty: z
        .enum(["easy", "medium", "hard", "foundation", "standard", "advanced"])
        .default("medium"),
    })
  ),
});

const GENERATED_SUBJECTIVE_SCHEMA = z.object({
  questions: z.array(
    z.object({
      marks: z.number().int().refine((v) => v === 5 || v === 10, {
        message: "Marks must be 5 or 10",
      }),
      difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
      questionEn: z.string().min(12),
      questionNe: z.string().min(6),
      modelAnswerEn: z.string().min(40),
      modelAnswerNe: z.string().min(20),
      keyPoints: z.array(z.string().min(3)).min(3).max(8),
      diagramHint: z.string().nullable().optional(),
    })
  ),
});

const SUBJECTIVE_GRADE_SCHEMA = z.object({
  score: z.number().min(0),
  verdict: z.string().min(3),
  strengths: z.array(z.string()).min(1),
  missingPoints: z.array(z.string()),
  improvedOutline: z.string().min(15),
});

const EXPLAIN_SCHEMA = z.object({
  titleEn: z.string(),
  titleNe: z.string(),
  explanationEn: z.string(),
  explanationNe: z.string(),
  keyFormulasOrClauses: z.array(z.string()),
  examTip: z.string(),
});

const SOLVE_OBJECTIVE_SCHEMA = z.object({
  predictedIndex: z.number().int().min(0).max(3),
  answerLetter: z.string(),
  conciseSolutionEn: z.string().min(15),
  conciseSolutionNe: z.string().min(10),
  whyOthersWrong: z.array(z.string()).min(1),
  examFormulaOrClause: z.string().min(2),
});

const SOLVE_SUBJECTIVE_SCHEMA = z.object({
  modelAnswerEn: z.string().min(40),
  modelAnswerNe: z.string().min(20),
  bulletHighlights: z.array(z.string()).min(3),
  diagramSuggestion: z.string().nullable().optional(),
});

export function computeQuestionHash(text: string): string {
  const normalized = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
    .trim();
  return createHash("sha256").update(normalized).digest("hex").slice(0, 32);
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-flash-lite-latest";
}

function getClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export function sanitizeErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const dbUrl = process.env.DATABASE_URL?.trim();
  let safe = raw;
  if (apiKey) safe = safe.replaceAll(apiKey, "[REDACTED_KEY]");
  if (dbUrl) safe = safe.replaceAll(dbUrl, "[REDACTED_DB]");
  safe = safe.replace(/AQ\.[A-Za-z0-9_-]{16,}/g, "[REDACTED_KEY]");
  safe = safe.replace(/postgresql:\/\/[^\s"']+/g, "[REDACTED_DB]");
  return safe;
}

function extractJsonObject(raw: string): unknown {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

async function generateJsonWithFallback(
  client: GoogleGenAI,
  prompt: string,
  temperature: number
): Promise<{ text: string; model: string }> {
  const primary = getGeminiModelName();
  const candidates = Array.from(
    new Set([
      primary,
      "gemini-flash-lite-latest",
      "gemini-3.5-flash-lite",
      "gemini-flash-latest",
    ])
  );
  let lastError: unknown;
  for (const model of candidates) {
    try {
      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature,
        },
      });
      return { text: response.text ?? "", model };
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : "";
      if (
        msg.includes("NOT_FOUND") ||
        msg.includes("404") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("503") ||
        msg.includes("fetch failed") ||
        msg.includes("429")
      ) {
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

function getTierCalibrationPrompt(tier: DifficultyTier): string {
  if (tier === "easy") {
    return "DIFFICULTY = EASY (HARDEST FOUNDATIONAL TRAPS): NEVER write simple textbook recall. Write deceptive past-year PPSC trap questions that fail 75% of candidates through exact IS/NBC exceptions, unit switches (mm vs cm vs m, kN/m² vs MPa), sign inversions, and tricky statutory timelines (PPA 2063 / LGOA 2074 / Gandaki & Koshi geography).";
  }
  if (tier === "hard") {
    return "DIFFICULTY = HARD (PURE THEORETICAL SOUL-CRUSHER — ZERO NUMERICAL ARITHMETIC): STRICTLY NO calculation or numerical plug-and-chug problems! Write 100% PURELY THEORETICAL, devastatingly deep conceptual, failure-mechanism, constitutive-paradox, code-exception-inversion, and Nepal statutory cross-trap questions so even a top student studying 24 hours a day gets humbled (e.g., why over-reinforced beams shatter without steel yielding, why quick condition depends on zero cohesion vs sand void ratio, why negative skin friction reverses at the neutral plane, why Type II flocculent settling breaks Hazen's depth-independence, why false set differs chemically from flash set, why Le-Chatelier misses dead-burnt MgO while Autoclave catches it, why Clothoid transition & reverse curve rules exist, why First vs Third angle flips, why Schedule 7 vs Schedule 9 paramountcy voids provincial law, why PPA Sec 8(2) anti-splitting + LOI vs LoA cooling-off + Sec 20 reverse onus apply). Every single distractor must sound dangerously plausible to someone who only memorized surface formulas.";
  }
  return "DIFFICULTY = MEDIUM (HARDEST APPLIED PSC): Write punishing Medium-tier applied past-year PPSC questions — multi-condition code comparisons, 2-step field calculations (two-peg test, Khosla/Lacey scaling, PERT variance vs SD, sedimentation surface overflow rate vs depth, centerline T-junction deduction, IGFM 2074 70:15:15 vs 50:25:25).";
}

export async function generateObjectiveBatchWithGemini(params: {
  subjectSlug: string;
  subjectNameEn: string;
  subjectNameNe: string;
  province: "gandaki" | "koshi" | "both";
  level: "5th" | "4th" | "both";
  sectionBucket: "technical" | "drawing" | "gk" | "pm";
  count: number;
  difficulty: string;
  focusTopic?: string;
  excludeStems?: string[];
  examFocus?: "high_yield_mix" | "past_year_pattern" | "upcoming_trend";
}) {
  const client = getClient();
  const tier = normalizeDifficulty(params.difficulty);

  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      questions: [],
      notice:
        "GEMINI_API_KEY is not configured in environment variables. Serving from the curated reference bank.",
    };
  }

  const excludeBlock =
    params.excludeStems && params.excludeStems.length > 0
      ? `\nSTRICT NON-REPETITION RULE — DO NOT repeat, copy, or rephrase any of these already-asked questions:\n${params.excludeStems
          .slice(0, 60)
          .map((s, i) => `${i + 1}. ${s.slice(0, 140)}`)
          .join("\n")}\n`
      : "";

  const focusDirective =
    params.examFocus === "past_year_pattern"
      ? "Focus on high-frequency past-year Nepal / Gandaki / Koshi PPSC repeated exam concepts and exact numerical/code limits."
      : params.examFocus === "upcoming_trend"
        ? "Focus on likely upcoming-year PPSC questions: NBC 105:2020 / NBC 205:2024 seismic rules, 16th Periodic Plan (2081/82-2085/86), NDWQS 2079, NRS 2070, PPA 2063 / PPR 2064 amendments, LGOA 2074, and Gandaki/Koshi recent infrastructure."
        : "Blend high-yield past-year PPSC exam questions with probable upcoming-year Nepal engineering, code, and governance questions.";

  const prompt = `You are a senior Nepal Public Service Commission (Lok Sewa Aayog) Civil Engineering examiner for ${
    params.province === "both"
      ? "Gandaki and Koshi Provinces"
      : `${params.province} Province`
  }, creating brand-new, crisp, to-the-point exam questions for ${
    params.level === "4th"
      ? "4th Level Assistant Sub-Civil Engineer (सहायक सब-इन्जिनियर)"
      : params.level === "5th"
        ? "5th Level Sub-Civil Engineer (सब-इन्जिनियर)"
        : "4th & 5th Level Civil Sub-Engineer"
  }.

Subject: ${params.subjectNameEn} (${params.subjectNameNe}) [slug: ${params.subjectSlug}]
Section Bucket: ${params.sectionBucket}
Tier Calibration: ${getTierCalibrationPrompt(tier)}
Count: ${params.count} completely unique, non-repeating questions
${params.focusTopic ? `Specific Focus Topic: ${params.focusTopic}` : ""}
Exam Strategy: ${focusDirective}
${excludeBlock}
Requirements:
1. Every single question must be sharp, unambiguous, high-yield, past-year relevant, and directly useful for passing Gandaki or Koshi Province PSC.
2. Provide accurate bilingual text: crisp technical English ("questionEn", "optionsEn", "explanationEn") and natural Nepali Devanagari ("questionNe", "optionsNe", "explanationNe").
3. Explanations must be concise and to the point (the exact formula, clause, number, or rule that answers the question immediately).
4. Each question has exactly 4 options and one verified correctIndex (0..3). IMPORTANT: Vary correctIndex naturally across 0, 1, 2, and 3 (do NOT keep answers at index 0!).
5. Include a real "codeRef" (e.g., "IS 456:2000 Cl. 38.1", "NBC 205:2024", "NRS 2070", "PPA 2063 Sec 14", "LGOA 2074 Sec 71").

6. ${
    tier === "hard"
      ? "MANDATORY PURE THEORY CONSTRAINT: Do NOT ask students to calculate or solve for numbers/numerical quantities. Every question MUST be purely theoretical/conceptual/clause-analytical with zero arithmetic calculation steps."
      : "Ensure calculations and code clauses are 100% accurate to Nepal/IS/NBC/NRS standards."
  }

Return ONLY valid JSON matching:
{
  "questions": [
    {
      "questionEn": "...",
      "questionNe": "...",
      "optionsEn": ["...", "...", "...", "..."],
      "optionsNe": ["...", "...", "...", "..."],
      "correctIndex": 0,
      "explanationEn": "...",
      "explanationNe": "...",
      "codeRef": "...",
      "difficulty": "${tier}"
    }
  ]
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.7);
  const parsed = GENERATED_MCQ_SCHEMA.parse(extractJsonObject(text));
  const shuffledQuestions = shuffleQuestionBatch(
    parsed.questions.map((q) => ({ ...q, difficulty: tier })),
    true
  );
  return {
    usedGemini: true,
    model,
    questions: shuffledQuestions,
    notice: `Generated ${shuffledQuestions.length} fresh ${tier.toUpperCase()} high-yield bilingual questions with ${model}.`,
  };
}

export async function generateSubjectiveBatchWithGemini(params: {
  subjectSlug: string;
  subjectNameEn: string;
  subjectNameNe: string;
  province: "gandaki" | "koshi" | "both";
  level: "5th" | "4th";
  count: number;
  difficulty?: string;
  marks?: 5 | 10;
  excludeStems?: string[];
}) {
  const client = getClient();
  const tier = normalizeDifficulty(params.difficulty ?? "medium");

  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      questions: [],
      notice:
        "GEMINI_API_KEY is not configured in environment variables. Serving from the curated Paper II subjective sets.",
    };
  }

  const excludeBlock =
    params.excludeStems && params.excludeStems.length > 0
      ? `\nDO NOT repeat or paraphrase any of these already-asked subjective questions:\n${params.excludeStems
          .slice(0, 40)
          .map((s, i) => `${i + 1}. ${s.slice(0, 140)}`)
          .join("\n")}\n`
      : "";

  const prompt = `You are a Nepal Provincial PSC (Gandaki & Koshi Province) Paper II Subjective Examiner for ${
    params.level === "5th"
      ? "5th Level Sub-Civil Engineer"
      : "4th Level Assistant Sub-Civil Engineer (including Engineering Drawing & Practical Field Questions)"
  }.

Generate ${params.count} brand-new, high-yield Paper II subjective exam questions (reflecting past-year PPSC questions and upcoming exam trends) for:
Subject: ${params.subjectNameEn} (${params.subjectNameNe})
Province: ${params.province}
Tier Calibration: ${getTierCalibrationPrompt(tier)}
Marks: ${params.marks ?? "Mix of 5-mark and 10-mark questions"}
${excludeBlock}
Requirements:
1. Include concise bilingual question statements (questionEn, questionNe).
2. Provide structured, to-the-point, high-scoring model answers (modelAnswerEn, modelAnswerNe) with numbered steps, formulas, or Nepal Act/Code references so the platform answers itself completely.
3. Provide 3 to 6 grading keyPoints used by PSC examiners.
4. Provide diagramHint when a sketch earns marks, else null.

5. ${
    tier === "hard"
      ? "MANDATORY PURE THEORY CONSTRAINT: Focus strictly on deep theoretical mechanisms, failure modes, comparative code principles, or statutory jurisprudence — NO arithmetic calculation exercises."
      : "Keep questions strictly authentic to Nepal PPSC Paper II standards."
  }

Return ONLY valid JSON:
{
  "questions": [
    {
      "marks": 5,
      "difficulty": "${tier}",
      "questionEn": "...",
      "questionNe": "...",
      "modelAnswerEn": "...",
      "modelAnswerNe": "...",
      "keyPoints": ["...", "...", "..."],
      "diagramHint": "..."
    }
  ]
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.65);
  const parsed = GENERATED_SUBJECTIVE_SCHEMA.parse(extractJsonObject(text));

  return {
    usedGemini: true,
    model,
    questions: parsed.questions.map((q) => ({ ...q, difficulty: tier })),
    notice: `Generated ${parsed.questions.length} fresh ${tier.toUpperCase()} Paper II subjective questions with ${model}.`,
  };
}

export async function solveObjectiveWithGemini(params: {
  questionEn: string;
  optionsEn: string[];
  codeRef?: string;
}) {
  const client = getClient();
  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      predictedIndex: 0,
      answerLetter: "A",
      conciseSolutionEn:
        "GEMINI_API_KEY is not configured; click Submit Answer to reveal the curated explanation.",
      conciseSolutionNe: "GEMINI_API_KEY सेट गरिएको छैन।",
      whyOthersWrong: ["Curated explanation is available offline."],
      examFormulaOrClause: params.codeRef || "PPSC Syllabus",
    };
  }

  const prompt = `Solve this Nepal PSC Civil Engineering MCQ directly and concisely. Do NOT pad with fluff — get straight to the point.

Question: ${params.questionEn}
Options:
A) ${params.optionsEn[0]}
B) ${params.optionsEn[1]}
C) ${params.optionsEn[2]}
D) ${params.optionsEn[3]}
Reference Hint: ${params.codeRef || "Nepal PPSC Civil"}

Return ONLY valid JSON:
{
  "predictedIndex": 0,
  "answerLetter": "A",
  "conciseSolutionEn": "...",
  "conciseSolutionNe": "...",
  "whyOthersWrong": ["Option ... is wrong because...", "..."],
  "examFormulaOrClause": "..."
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.15);
  const parsed = SOLVE_OBJECTIVE_SCHEMA.parse(extractJsonObject(text));
  return {
    usedGemini: true,
    model,
    ...parsed,
  };
}

export async function solveSubjectiveWithGemini(params: {
  questionEn: string;
  marks: number;
  level: string;
  province: string;
}) {
  const client = getClient();
  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      modelAnswerEn:
        "GEMINI_API_KEY is not configured; click Reveal Model Answer to read the built-in solution.",
      modelAnswerNe: "अफलाइन नमुना उत्तर हेर्नुहोस्।",
      bulletHighlights: ["Built-in model answer available."],
      diagramSuggestion: null,
    };
  }

  const prompt = `You are a top-scoring Nepal PSC Civil Engineering candidate (${params.province} Province, ${params.level} Level).
Write a crisp, high-scoring, to-the-point Paper II exam answer for this ${params.marks}-mark question:

Question: ${params.questionEn}

Return ONLY valid JSON:
{
  "modelAnswerEn": "Structured numbered points, exact formulas, values, and Nepal/IS codes...",
  "modelAnswerNe": "नेपाली भाषामा बुँदागत र सटिक उत्तर...",
  "bulletHighlights": ["Key scoring point 1", "Key scoring point 2", "Key scoring point 3"],
  "diagramSuggestion": "Optional labeled sketch note or null"
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.35);
  const parsed = SOLVE_SUBJECTIVE_SCHEMA.parse(extractJsonObject(text));
  return {
    usedGemini: true,
    model,
    ...parsed,
  };
}

export async function gradeSubjectiveWithGemini(params: {
  questionEn: string;
  modelAnswerEn: string;
  keyPoints: string[];
  maxMarks: number;
  studentAnswer: string;
}) {
  const client = getClient();

  if (!client) {
    const normalized = params.studentAnswer.toLowerCase();
    const matched = params.keyPoints.filter((kp) => {
      const tokens = kp
        .toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3);
      return tokens.some((tok) => normalized.includes(tok));
    });
    const ratio =
      params.keyPoints.length > 0
        ? matched.length / params.keyPoints.length
        : Math.min(1, params.studentAnswer.trim().length / 220);
    const lengthBonus = params.studentAnswer.trim().length > 140 ? 0.15 : 0;
    const computedScore = Math.min(
      params.maxMarks,
      Math.max(1, Math.round((ratio * 0.85 + lengthBonus) * params.maxMarks))
    );
    const missing = params.keyPoints.filter((kp) => !matched.includes(kp));

    return {
      usedGemini: false,
      model: "rubric-fallback",
      score: computedScore,
      verdict:
        computedScore >= params.maxMarks * 0.7
          ? "Strong structured coverage (Offline Rubric Check)"
          : "Partial coverage — add key technical points & code clauses",
      strengths:
        matched.length > 0
          ? matched.map((m) => `Addressed key concept: ${m}`)
          : ["Attempted written response with relevant civil context."],
      missingPoints: missing,
      improvedOutline: `Include all ${params.keyPoints.length} examiner rubric points, label any required diagram clearly, and cite relevant Nepal/IS codes.`,
    };
  }

  const prompt = `Grade this Nepal PSC Civil Engineering Paper II subjective answer out of ${params.maxMarks} marks.

Question: ${params.questionEn}
Model Answer Reference: ${params.modelAnswerEn}
Examiner Key Points: ${JSON.stringify(params.keyPoints)}

Student Answer:
"""
${params.studentAnswer}
"""

Score fairly from 0 to ${params.maxMarks} (integer). Return ONLY valid JSON:
{
  "score": 0,
  "verdict": "...",
  "strengths": ["..."],
  "missingPoints": ["..."],
  "improvedOutline": "..."
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.25);
  const parsed = SUBJECTIVE_GRADE_SCHEMA.parse(extractJsonObject(text));
  return {
    usedGemini: true,
    model,
    score: Math.min(params.maxMarks, Math.round(parsed.score)),
    verdict: parsed.verdict,
    strengths: parsed.strengths,
    missingPoints: parsed.missingPoints,
    improvedOutline: parsed.improvedOutline,
  };
}

export async function explainTopicWithGemini(params: {
  query: string;
  subjectName: string;
  level: "5th" | "4th";
  province: "gandaki" | "koshi";
}) {
  const client = getClient();

  if (!client) {
    return {
      usedGemini: false,
      model: "library-fallback",
      titleEn: `${params.subjectName}: ${params.query}`,
      titleNe: `${params.subjectName} — अध्ययन सार`,
      explanationEn:
        "GEMINI_API_KEY is not configured yet. Use the built-in Chapter Library or add GEMINI_API_KEY in .env.local / Vercel.",
      explanationNe:
        "GEMINI_API_KEY सेट गरिएको छैन। कृपया पूर्ण विषय पुस्तकालय प्रयोग गर्नुहोस्।",
      keyFormulasOrClauses: [
        "Refer to the subject's Formulas & Code Reference tabs in the Library.",
      ],
      examTip:
        "Focus on exact numerical limits, IS/NBC/NRS standard values, and statutory day-limits in Public Procurement Act 2063.",
    };
  }

  const prompt = `You are a Nepal PPSC Civil Engineering Tutor for ${params.province} Province (${params.level} Level).
Answer sharply and to the point for exam scoring (no fluff):
Subject: ${params.subjectName}
Student Question: ${params.query}

Return ONLY valid JSON:
{
  "titleEn": "...",
  "titleNe": "...",
  "explanationEn": "...",
  "explanationNe": "...",
  "keyFormulasOrClauses": ["...", "..."],
  "examTip": "..."
}`;

  const { text, model } = await generateJsonWithFallback(client, prompt, 0.35);
  const parsed = EXPLAIN_SCHEMA.parse(extractJsonObject(text));
  return {
    usedGemini: true,
    model,
    ...parsed,
  };
}
