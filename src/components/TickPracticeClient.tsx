"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { useAppPrefs } from "./AppContext";

interface TickQuestion {
  id: number;
  subjectSlug: string;
  province: string;
  level: string;
  sectionBucket: string;
  difficulty: string;
  sourceTag: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
  codeRef: string;
}

interface SubjectOpt {
  slug: string;
  nameEn: string;
  nameNe: string;
}

export function TickPracticeClient({
  initialQuestions,
  subjects,
  initialSubject = "all",
  geminiConfigured,
}: {
  initialQuestions: TickQuestion[];
  subjects: SubjectOpt[];
  initialSubject?: string;
  geminiConfigured: boolean;
}) {
  const { province, level, lang } = useAppPrefs();
  const [questions, setQuestions] = useState<TickQuestion[]>(initialQuestions);
  const [subjectFilter, setSubjectFilter] = useState(initialSubject);
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genMessage, setGenMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (subjectFilter !== "all" && q.subjectSlug !== subjectFilter) {
        return false;
      }
      if (
        difficultyFilter !== "all" &&
        q.difficulty !== difficultyFilter
      ) {
        return false;
      }
      if (q.province !== "both" && q.province !== province) return false;
      if (q.level !== "both" && q.level !== level) return false;
      return true;
    });
  }, [questions, subjectFilter, difficultyFilter, province, level]);

  const safeIdx = currentIdx < filtered.length ? currentIdx : 0;
  const active = filtered[safeIdx];

  // Keyboard shortcuts 1-4 and Enter/ArrowRight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!active) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (answers[active.id] === undefined) {
          setAnswers((prev) => ({ ...prev, [active.id]: idx }));
        }
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (safeIdx < filtered.length - 1) {
          setCurrentIdx(safeIdx + 1);
        }
      } else if (e.key === "ArrowLeft") {
        if (safeIdx > 0) setCurrentIdx(safeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, answers, safeIdx, filtered.length]);

  const answeredCount = filtered.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = filtered.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleGenerateMore = async () => {
    const targetSlug = subjectFilter === "all" ? "survey" : subjectFilter;
    setGenerating(true);
    setGenMessage(null);
    try {
      const res = await fetch("/api/ai/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "objective",
          subjectSlug: targetSlug,
          province,
          level,
          count: 5,
          difficulty: difficultyFilter === "all" ? "standard" : difficultyFilter,
        }),
      });
      const data = await res.json();
      if (data.ok && data.questions?.length > 0) {
        setQuestions((prev) => [...data.questions, ...prev]);
        setCurrentIdx(0);
        setGenMessage(data.notice);
      } else {
        setGenMessage(
          data.notice ||
            data.error ||
            "Add GEMINI_API_KEY in .env.local / Vercel to synthesize new questions."
        );
      }
    } catch (err) {
      setGenMessage(err instanceof Error ? err.message : "Failed to generate");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#cfc7b8]">
        <div>
          <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
            {lang === "ne"
              ? "टिक प्रश्न अभ्यास (Rapid Tick Drill)"
              : "Rapid Tick Questions & Objective Drill"}
          </h1>
          <p className="mt-2 text-sm text-[#4a5560]">
            One-tap or keyboard (`1–4` to tick, `Enter` for next) practice across
            all 25 subjects with instant IS/NBC/Nepal Act explanations and
            unlimited Gemini AI expansion.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateMore}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded bg-[#b44323] hover:bg-[#96351a] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50 shrink-0"
        >
          <Sparkles size={15} />
          {generating
            ? "Synthesizing with Gemini..."
            : geminiConfigured
              ? "Generate +5 Fresh Tick Qs (Gemini)"
              : "Synthesize +5 Questions (Needs Key)"}
        </button>
      </div>

      {genMessage && (
        <div className="mt-4 rounded border border-[#cfc7b8] bg-[#f6ead6] px-4 py-2.5 text-xs sm:text-sm text-[#1c2329]">
          {genMessage}
        </div>
      )}

      {/* Filter Bar & Session Stats */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4">
        <div className="md:col-span-5">
          <label className="block font-mono text-[11px] uppercase text-[#4a5560] mb-1">
            Subject Filter
          </label>
          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setCurrentIdx(0);
            }}
            className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-sm"
          >
            <option value="all">All 25 Subjects ({questions.length} total)</option>
            {subjects.map((s) => (
              <option key={s.slug} value={s.slug}>
                {lang === "ne" ? s.nameNe : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="block font-mono text-[11px] uppercase text-[#4a5560] mb-1">
            Difficulty
          </label>
          <select
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(e.target.value);
              setCurrentIdx(0);
            }}
            className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-sm"
          >
            <option value="all">All Levels</option>
            <option value="foundation">Foundation</option>
            <option value="standard">Standard</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-5 pt-2 md:pt-4">
          <div className="text-right">
            <p className="font-mono text-[11px] uppercase text-[#4a5560]">
              Session Score
            </p>
            <p className="font-mono text-lg font-semibold text-[#135e66] tabular-nums">
              {correctCount} / {answeredCount}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setCurrentIdx(0);
            }}
            className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-xs font-semibold hover:bg-[#eae4d7]"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
      </div>

      {/* Question Card */}
      {active ? (
        <div className="mt-6 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e0d9ca] font-mono text-xs text-[#4a5560]">
            <span className="tabular-nums">
              TICK #{safeIdx + 1} OF {filtered.length} ·{" "}
              {active.subjectSlug.toUpperCase()}
            </span>
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#eae4d7] px-2 py-0.5 text-[#1c2329]">
                {active.codeRef}
              </span>
              {active.sourceTag === "ai_generated" && (
                <span className="rounded bg-[#e0eeef] px-2 py-0.5 text-[#135e66] font-semibold">
                  Gemini AI
                </span>
              )}
            </div>
          </div>

          <h2 className="mt-5 font-[family-name:var(--font-spectral)] text-xl sm:text-2xl font-semibold text-[#1c2329]">
            {lang === "ne" ? active.questionNe : active.questionEn}
          </h2>
          <p className="mt-1 text-xs text-[#4a5560]">
            {lang === "ne" ? active.questionEn : active.questionNe}
          </p>

          <div className="mt-6 space-y-3">
            {(lang === "ne" ? active.optionsNe : active.optionsEn).map(
              (opt, idx) => {
                const picked = answers[active.id];
                const isAnswered = picked !== undefined;
                const isCorrect = idx === active.correctIndex;
                const isPicked = idx === picked;

                let cls =
                  "border-[#cfc7b8] bg-[#f3efe6]/70 hover:bg-[#eae4d7]";
                if (isAnswered) {
                  if (isCorrect) {
                    cls =
                      "border-[#135e66] bg-[#e0eeef] font-semibold text-[#1c2329]";
                  } else if (isPicked) {
                    cls = "border-[#b44323] bg-[#fae8e3] text-[#1c2329]";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (!isAnswered) {
                        setAnswers((prev) => ({ ...prev, [active.id]: idx }));
                      }
                    }}
                    className={`w-full text-left rounded border px-4 py-3.5 text-sm sm:text-base flex items-center justify-between gap-3 transition-colors ${cls}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-6 rounded border border-[#8c8373] bg-[#faf8f3] flex items-center justify-center font-mono text-xs shrink-0">
                        {isAnswered && isCorrect ? (
                          <Check size={14} className="text-[#135e66]" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 size={18} className="text-[#135e66] shrink-0" />
                    )}
                    {isAnswered && isPicked && !isCorrect && (
                      <XCircle size={18} className="text-[#b44323] shrink-0" />
                    )}
                  </button>
                );
              }
            )}
          </div>

          {answers[active.id] !== undefined && (
            <div className="mt-5 rounded border border-[#cfc7b8] bg-[#eae4d7]/80 p-4 text-sm space-y-1">
              <p className="font-semibold text-[#135e66]">
                {lang === "ne" ? "व्याख्या:" : "Explanation:"}
              </p>
              <p className="text-[#1c2329]">
                {lang === "ne" ? active.explanationNe : active.explanationEn}
              </p>
              <p className="text-xs text-[#4a5560]">
                {lang === "ne" ? active.explanationEn : active.explanationNe}
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#e0d9ca] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIdx(Math.max(0, safeIdx - 1))}
              className="rounded border border-[#cfc7b8] bg-[#f3efe6] px-4 py-2 text-xs font-semibold disabled:opacity-40 hover:bg-[#eae4d7]"
            >
              ← Previous
            </button>
            <span className="font-mono text-xs text-[#4a5560]">
              Keys: 1–4 to tick · Enter for next
            </span>
            <button
              type="button"
              disabled={safeIdx >= filtered.length - 1}
              onClick={() =>
                setCurrentIdx(Math.min(filtered.length - 1, safeIdx + 1))
              }
              className="rounded bg-[#135e66] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#0e4950]"
            >
              Next Question →
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-8 text-center space-y-3">
          <p className="text-base font-medium text-[#1c2329]">
            No questions match this exact filter combination yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubjectFilter("all");
              setDifficultyFilter("all");
            }}
            className="rounded bg-[#135e66] px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Questions
          </button>
        </div>
      )}
    </div>
  );
}
