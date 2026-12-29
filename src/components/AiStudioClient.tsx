"use client";

import React, { useState } from "react";
import { CheckCircle2, Database, Sparkles } from "lucide-react";
import { useAppPrefs } from "./AppContext";

interface SubjectOption {
  slug: string;
  nameEn: string;
  nameNe: string;
}

interface AttemptRow {
  id: number;
  sessionKey: string;
  province: string;
  level: string;
  paper: string;
  correctCount: number;
  totalQuestions: number;
  score: number;
  maxScore: number;
  createdAt: string | Date;
}

interface AiLogRow {
  id: number;
  kind: string;
  subjectSlug: string;
  level: string;
  province: string;
  model: string;
  generatedCount: number;
  createdAt: string | Date;
}

export function AiStudioClient({
  subjects,
  stats,
  recentAttempts,
  recentLogs,
  geminiConfigured,
  geminiModel,
}: {
  subjects: SubjectOption[];
  stats: {
    objectiveCount: number;
    subjectiveCount: number;
    dbBackend: "neon" | "pglite";
  };
  recentAttempts: AttemptRow[];
  recentLogs: AiLogRow[];
  geminiConfigured: boolean;
  geminiModel: string;
}) {
  const { province, level, lang, difficulty: globalDifficulty } = useAppPrefs();
  const [kind, setKind] = useState<"objective" | "subjective">("objective");
  const [subjectSlug, setSubjectSlug] = useState(subjects[0]?.slug || "survey");
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    globalDifficulty === "all" ? "medium" : globalDifficulty
  );
  const [examFocus, setExamFocus] = useState<
    "high_yield_mix" | "past_year_pattern" | "upcoming_trend"
  >("high_yield_mix");
  const [focusTopic, setFocusTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [generatedPreview, setGeneratedPreview] = useState<
    Array<{
      id: number;
      questionEn: string;
      questionNe: string;
      codeRef?: string;
      marks?: number;
    }>
  >([]);

  // Tutor state
  const [tutorQuery, setTutorQuery] = useState("");
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorOutput, setTutorOutput] = useState<{
    titleEn: string;
    titleNe: string;
    explanationEn: string;
    explanationNe: string;
    keyFormulasOrClauses: string[];
    examTip: string;
  } | null>(null);

  const handleSynthesize = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResultMsg(null);
    try {
      const res = await fetch("/api/ai/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          subjectSlug,
          province,
          level,
          count,
          difficulty,
          examFocus,
          focusTopic: focusTopic.trim() || undefined,
        }),
      });
      const data = await res.json();
      setResultMsg(data.notice || data.error || "Done.");
      if (data.questions) {
        setGeneratedPreview(data.questions);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorQuery.trim()) return;
    setTutorLoading(true);
    try {
      const subObj = subjects.find((s) => s.slug === subjectSlug);
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: tutorQuery,
          subjectName: subObj?.nameEn || "Civil Engineering",
          subjectSlug,
          level,
          province,
        }),
      });
      const data = await res.json();
      if (data.ok) setTutorOutput(data);
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="pb-6 border-b border-[#cfc7b8] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
            Gemini AI Workflow &amp; Neon Question Bank Studio
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#4a5560] max-w-[68ch]">
            Ensure zero shortage of Gandaki &amp; Koshi Civil PSC practice
            questions. Synthesize fresh bilingual Tick MCQs or Paper II
            Subjective questions with Gemini API and persist them into Postgres.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#faf8f3] px-3 py-1.5">
            <Database size={13} className="text-[#135e66]" />
            {stats.dbBackend === "neon" ? "Neon Postgres" : "Local PG"} ·{" "}
            {stats.objectiveCount} MCQ / {stats.subjectiveCount} Paper II
          </span>
          <span
            className={`rounded border px-3 py-1.5 font-semibold ${
              geminiConfigured
                ? "border-[#135e66] bg-[#e0eeef] text-[#135e66]"
                : "border-[#b44323] bg-[#f6ead6] text-[#b44323]"
            }`}
          >
            {geminiConfigured
              ? `Gemini Active (${geminiModel})`
              : "GEMINI_API_KEY Not Set"}
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Infinite Question Batch Synthesizer */}
        <section className="lg:col-span-6 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#e0d9ca]">
            <Sparkles size={18} className="text-[#b44323]" />
            <h2 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
              Infinite Question Generator (Saved to Postgres)
            </h2>
          </div>

          <form onSubmit={handleSynthesize} className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setKind("objective")}
                className={`rounded border py-2 font-semibold text-xs ${
                  kind === "objective"
                    ? "border-[#135e66] bg-[#135e66] text-white"
                    : "border-[#cfc7b8] bg-[#f3efe6]"
                }`}
              >
                Paper I / Tick MCQs
              </button>
              <button
                type="button"
                onClick={() => setKind("subjective")}
                className={`rounded border py-2 font-semibold text-xs ${
                  kind === "subjective"
                    ? "border-[#135e66] bg-[#135e66] text-white"
                    : "border-[#cfc7b8] bg-[#f3efe6]"
                }`}
              >
                Paper II Subjective Qs
              </button>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1">
                Target Subject (All 25 Covered)
              </label>
              <select
                value={subjectSlug}
                onChange={(e) => setSubjectSlug(e.target.value)}
                className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2"
              >
                {subjects.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {lang === "ne" ? s.nameNe : s.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1">
                  Batch Count (1–30)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 tabular-nums"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(
                      e.target.value as "easy" | "medium" | "hard"
                    )
                  }
                  className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2"
                >
                  <option value="easy">Easy (Hardest Past-Year Traps)</option>
                  <option value="medium">Medium (Hardest Applied PSC)</option>
                  <option value="hard">Hard (Rank-Decider Hardest)</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1">
                  Exam Focus
                </label>
                <select
                  value={examFocus}
                  onChange={(e) =>
                    setExamFocus(
                      e.target.value as
                        | "high_yield_mix"
                        | "past_year_pattern"
                        | "upcoming_trend"
                    )
                  }
                  className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2"
                >
                  <option value="high_yield_mix">High-Yield Mix</option>
                  <option value="past_year_pattern">Past-Year Pattern</option>
                  <option value="upcoming_trend">Upcoming Year Trend</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1">
                Optional Focus Topic
              </label>
              <input
                type="text"
                value={focusTopic}
                onChange={(e) => setFocusTopic(e.target.value)}
                placeholder="e.g., Theodolite traversing, PPA Sec 54 Variation, NBC 205 stirrups..."
                className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-[#b44323] hover:bg-[#96351a] py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {loading
                ? "Calling Gemini API & Saving to DB..."
                : "Generate & Save Questions to Bank"}
            </button>
          </form>

          {resultMsg && (
            <div className="rounded border border-[#cfc7b8] bg-[#f6ead6] p-3 text-xs text-[#1c2329]">
              {resultMsg}
            </div>
          )}

          {generatedPreview.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#e0d9ca]">
              <p className="font-mono text-xs uppercase text-[#135e66] font-semibold">
                Newly Added to Database ({generatedPreview.length})
              </p>
              {generatedPreview.map((q) => (
                <div
                  key={q.id}
                  className="rounded border border-[#cfc7b8] bg-[#f3efe6] p-3 text-xs"
                >
                  <p className="font-semibold text-[#1c2329]">
                    <CheckCircle2
                      size={12}
                      className="inline mr-1 text-[#135e66]"
                    />
                    {q.questionEn}
                  </p>
                  <p className="mt-1 text-[#4a5560]">{q.questionNe}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right: Bilingual Gemini Syllabus Tutor */}
        <section className="lg:col-span-6 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6 space-y-5">
          <div className="pb-3 border-b border-[#e0d9ca]">
            <h2 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
              Bilingual Civil &amp; Nepal Act AI Tutor
            </h2>
            <p className="text-xs text-[#4a5560] mt-1">
              Ask numericals, IS/NBC/NRS rules, or Nepali Local Budget / Kharid
              questions for {province.toUpperCase()} ({level} Level).
            </p>
          </div>

          <form onSubmit={handleExplain} className="space-y-3">
            <textarea
              rows={3}
              value={tutorQuery}
              onChange={(e) => setTutorQuery(e.target.value)}
              placeholder="Example: Explain Kennedy vs Lacey theory for 5 marks, or summarize 7-step local planning under LGOA 2074..."
              className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] p-3 text-sm"
            />
            <button
              type="submit"
              disabled={tutorLoading}
              className="rounded bg-[#135e66] hover:bg-[#0e4950] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              {tutorLoading ? "Thinking..." : "Get Bilingual Explanation →"}
            </button>
          </form>

          {tutorOutput && (
            <div className="rounded border border-[#cfc7b8] bg-[#eae4d7]/75 p-4 space-y-2 text-sm">
              <p className="font-semibold text-[#1c2329]">
                {lang === "ne" ? tutorOutput.titleNe : tutorOutput.titleEn}
              </p>
              <p className="text-[#1c2329]">
                {lang === "ne"
                  ? tutorOutput.explanationNe
                  : tutorOutput.explanationEn}
              </p>
              <ul className="list-disc list-inside text-xs font-mono text-[#4a5560]">
                {tutorOutput.keyFormulasOrClauses.map((k, i) => (
                  <li key={i}>{k}</li>
                ))}
              </ul>
              <p className="text-xs font-semibold text-[#b44323]">
                Exam Tip: {tutorOutput.examTip}
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Neon Database Activity Logs */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5">
          <h3 className="font-[family-name:var(--font-spectral)] text-lg font-semibold text-[#1c2329] mb-3">
            Recent Practice Exam Attempts
          </h3>
          {recentAttempts.length === 0 ? (
            <p className="text-xs text-[#4a5560]">
              No mock attempts recorded yet. Complete a Paper I mock exam to
              log your score here.
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {recentAttempts.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between border-b border-[#e0d9ca] pb-2"
                >
                  <div>
                    <span className="font-semibold text-[#1c2329]">
                      {a.sessionKey}
                    </span>
                    <span className="ml-2 font-mono text-[#4a5560]">
                      ({a.province} · {a.level})
                    </span>
                  </div>
                  <span className="font-mono font-semibold text-[#135e66] tabular-nums">
                    {a.score} / {a.maxScore}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5">
          <h3 className="font-[family-name:var(--font-spectral)] text-lg font-semibold text-[#1c2329] mb-3">
            Recent Gemini AI Workflow Logs
          </h3>
          {recentLogs.length === 0 ? (
            <p className="text-xs text-[#4a5560]">
              No AI workflow events logged yet. Generate questions or grade a
              Paper II answer to record activity.
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {recentLogs.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between border-b border-[#e0d9ca] pb-2"
                >
                  <div>
                    <span className="font-semibold uppercase text-[#b44323]">
                      {l.kind}
                    </span>
                    <span className="ml-2 text-[#1c2329]">{l.subjectSlug}</span>
                  </div>
                  <span className="font-mono text-[#4a5560] tabular-nums">
                    {l.model} · +{l.generatedCount}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
