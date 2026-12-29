import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const GENERATED_MCQ_SCHEMA = z.object({
  questions: z.array(
    z.object({
      questionEn: z.string().min(10),
      questionNe: z.string().min(8),
      optionsEn: z.array(z.string().min(1)).length(4),
      optionsNe: z.array(z.string().min(1)).length(4),
      correctIndex: z.number().int().min(0).max(3),
      explanationEn: z.string().min(10),
      explanationNe: z.string().min(8),
      codeRef: z.string().min(2),
      difficulty: z.enum(["foundation", "standard", "advanced"]).default("standard"),
    })
  ),
});

const GENERATED_SUBJECTIVE_SCHEMA = z.object({
  questions: z.array(
    z.object({
      marks: z.number().int().refine((v) => v === 5 || v === 10, {
        message: "Marks must be 5 or 10",
      }),
      questionEn: z.string().min(12),
      questionNe: z.string().min(8),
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

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
}

function getClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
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

export async function generateObjectiveBatchWithGemini(params: {
  subjectSlug: string;
  subjectNameEn: string;
  subjectNameNe: string;
  province: "gandaki" | "koshi" | "both";
  level: "5th" | "4th" | "both";
  sectionBucket: "technical" | "drawing" | "gk" | "pm";
  count: number;
  difficulty: "foundation" | "standard" | "advanced";
  focusTopic?: string;
}) {
  const client = getClient();
  const model = getGeminiModelName();

  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      questions: [],
      notice:
        "GEMINI_API_KEY is not configured in environment variables. Serving from the curated reference bank.",
    };
  }

  const prompt = `You are a senior Nepal Public Service Commission (Lok Sewa Aayog) Civil Engineering examiner for ${
    params.province === "both" ? "Gandaki and Koshi Provinces" : `${params.province} Province`
  }, preparing authentic exam-grade multiple-choice (tick) questions for ${
    params.level === "4th"
      ? "4th Level Assistant Sub-Civil Engineer (सहायक सब-इन्जिनियर)"
      : params.level === "5th"
      ? "5th Level Sub-Civil Engineer (सब-इन्जिनियर)"
      : "4th & 5th Level Civil Sub-Engineer"
  }.

Subject: ${params.subjectNameEn} (${params.subjectNameNe}) [slug: ${params.subjectSlug}]
Section Bucket: ${params.sectionBucket}
Difficulty: ${params.difficulty}
Count: ${params.count} unique, non-repeating questions
${params.focusTopic ? `Specific Focus Topic: ${params.focusTopic}` : ""}

Requirements:
1. Questions must match actual Nepal PSC / Gandaki / Koshi Province Civil syllabus standards (IS codes, NBC 105/205, Nepal Road Standard 2070, Public Procurement Act 2063 / Rules 2064, Local Government Operation Act 2074, 16th Periodic Plan, Constitution of Nepal 2072 where applicable).
2. Provide accurate bilingual text: crisp technical English ("questionEn", "optionsEn", "explanationEn") and natural Nepali Devanagari ("questionNe", "optionsNe", "explanationNe").
3. Each question must have exactly 4 options and one unambiguous correctIndex (0..3).
4. Include a real "codeRef" (e.g., "IS 456:2000", "NBC 105:2020", "NRS 2070", "PPA 2063 Sec 8", "LGOA 2074").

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
      "difficulty": "${params.difficulty}"
    }
  ]
}`;

  const response = await client.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.55,
    },
  });

  const text = response.text ?? "";
  const parsed = GENERATED_MCQ_SCHEMA.parse(extractJsonObject(text));
  return {
    usedGemini: true,
    model,
    questions: parsed.questions,
    notice: `Generated ${parsed.questions.length} bilingual questions with ${model}.`,
  };
}

export async function generateSubjectiveBatchWithGemini(params: {
  subjectSlug: string;
  subjectNameEn: string;
  subjectNameNe: string;
  province: "gandaki" | "koshi" | "both";
  level: "5th" | "4th";
  count: number;
  marks?: 5 | 10;
}) {
  const client = getClient();
  const model = getGeminiModelName();

  if (!client) {
    return {
      usedGemini: false,
      model: "deterministic-fallback",
      questions: [],
      notice:
        "GEMINI_API_KEY is not configured in environment variables. Serving from the curated Paper II subjective sets.",
    };
  }

  const prompt = `You are a Nepal Provincial PSC (Gandaki & Koshi Province) Paper II Subjective Examiner for ${
    params.level === "5th"
      ? "5th Level Sub-Civil Engineer"
      : "4th Level Assistant Sub-Civil Engineer (including Engineering Drawing & Practical Field Questions)"
  }.

Generate ${params.count} Paper II subjective exam questions for:
Subject: ${params.subjectNameEn} (${params.subjectNameNe})
Province: ${params.province}
Marks: ${params.marks ?? "Mix of 5-mark and 10-mark questions"}

Requirements:
1. Include concise bilingual question statements (questionEn, questionNe).
2. Provide structured, high-scoring model answers (modelAnswerEn, modelAnswerNe) with bullet points, formulas, or Nepal Act/Code references.
3. Provide 3 to 6 grading keyPoints used by PSC examiners.
4. Provide diagramHint (e.g., "Draw labeled cross-section of retaining wall / septic tank / orthographic elevation") when a sketch earns marks, else null.

Return ONLY valid JSON:
{
  "questions": [
    {
      "marks": 5,
      "questionEn": "...",
      "questionNe": "...",
      "modelAnswerEn": "...",
      "modelAnswerNe": "...",
      "keyPoints": ["...", "...", "..."],
      "diagramHint": "..."
    }
  ]
}`;

  const response = await client.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.5,
    },
  });

  const parsed = GENERATED_SUBJECTIVE_SCHEMA.parse(
    extractJsonObject(response.text ?? "")
  );

  return {
    usedGemini: true,
    model,
    questions: parsed.questions,
    notice: `Generated ${parsed.questions.length} Paper II subjective questions with ${model}.`,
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
  const model = getGeminiModelName();

  if (!client) {
    // Deterministic rubric scorer when GEMINI_API_KEY is absent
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

  const response = await client.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.3,
    },
  });

  const parsed = SUBJECTIVE_GRADE_SCHEMA.parse(
    extractJsonObject(response.text ?? "")
  );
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
  const model = getGeminiModelName();

  if (!client) {
    return {
      usedGemini: false,
      model: "library-fallback",
      titleEn: `${params.subjectName}: ${params.query}`,
      titleNe: `${params.subjectName} — अध्ययन सार`,
      explanationEn:
        "GEMINI_API_KEY is not configured yet. Use the complete built-in Chapter Library (formulas, IS/NBC/DoR codes, worked examples, and Nepali Public Management acts) or add GEMINI_API_KEY in .env.local / Vercel for live custom Q&A.",
      explanationNe:
        "GEMINI_API_KEY सेट गरिएको छैन। कृपया पूर्ण विषय पुस्तकालय (सूत्र, कोड, उदाहरण र ऐन-नियम) प्रयोग गर्नुहोस् वा लाइभ AI उत्तरका लागि GEMINI_API_KEY थप्नुहोस्।",
      keyFormulasOrClauses: [
        "Refer to the subject's Formulas & Code Reference tabs in the Library.",
      ],
      examTip:
        "Focus on exact numerical limits, IS/NBC/NRS standard values, and statutory day-limits in Public Procurement Act 2063.",
    };
  }

  const prompt = `You are a Nepal PPSC Civil Engineering Tutor for ${params.province} Province (${params.level} Level).
Explain clearly for exam preparation (eliminating the need for external textbooks):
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

  const response = await client.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.4,
    },
  });

  const parsed = EXPLAIN_SCHEMA.parse(extractJsonObject(response.text ?? ""));
  return {
    usedGemini: true,
    model,
    ...parsed,
  };
}
