"use client";

import React, { useMemo, useState } from "react";
import { Bot, CheckCircle2, Eye, EyeOff, PenTool, Sparkles } from "lucide-react";
import { useAppPrefs, type DifficultyChoice } from "./AppContext";
import {
  getDifficultyBadgeStyle,
  getDifficultyLabel,
  normalizeDifficulty,
} from "@/lib/difficulty";
import { EngineeringDiagrams } from "./EngineeringDiagrams";

interface SubjectiveItem {
  id: number;
  subjectSlug: string;
  province: string;
  level: string;
  difficulty?: string;
  marks: number;
  setNumber: number;
  questionEn: string;
  questionNe: string;
  modelAnswerEn: string;
  modelAnswerNe: string;
  keyPoints: string[];
  diagramHint: string | null;
  sourceTag: string;
}

interface EvaluationResult {
  usedGemini: boolean;
  model: string;
  evaluation: {
    score: number;
    verdict: string;
    strengths: string[];
    missingPoints: string[];
    improvedOutline: string;
  };
}

export function PaperTwoClient({
  questions,
  initialLevel,
  initialDifficulty,
  geminiConfigured,
}: {
  questions: SubjectiveItem[];
  initialLevel?: string;
  initialDifficulty?: string;
  geminiConfigured: boolean;
}) {
  const {
    province,
    level,
    setLevel,
    lang,
    difficulty: globalDifficulty,
    setDifficulty: setGlobalDifficulty,
  } = useAppPrefs();
  const activeLevel =
    initialLevel === "4th" || initialLevel === "5th" ? initialLevel : level;

  const [selectedLevel, setSelectedLevel] = useState<"5th" | "4th">(
    activeLevel
  );
  const [urlTier, setUrlTier] = useState<DifficultyChoice | null>(
    initialDifficulty === "easy" ||
      initialDifficulty === "medium" ||
      initialDifficulty === "hard"
      ? initialDifficulty
      : null
  );
  const selectedDifficulty = urlTier ?? globalDifficulty;
  const [items, setItems] = useState<SubjectiveItem[]>(questions);
  const [activeIdx, setActiveIdx] = useState(0);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [grading, setGrading] = useState(false);
  const [evaluations, setEvaluations] = useState<
    Record<number, EvaluationResult>
  >({});
  const [generating, setGenerating] = useState(false);
  const [genNotice, setGenNotice] = useState<string | null>(null);
  const [autoSolving, setAutoSolving] = useState(false);
  const [aiAnswers, setAiAnswers] = useState<
    Record<
      number,
      {
        modelAnswerEn: string;
        modelAnswerNe: string;
        bulletHighlights: string[];
        diagramSuggestion?: string | null;
        model: string;
      }
    >
  >({});

  const filtered = useMemo(() => {
    return items.filter(
      (q) =>
        q.level === selectedLevel &&
        (q.province === "both" || q.province === province) &&
        (selectedDifficulty === "all" ||
          normalizeDifficulty(q.difficulty) === selectedDifficulty)
    );
  }, [items, selectedLevel, province, selectedDifficulty]);

  const activeQ = filtered[activeIdx] ?? filtered[0];

  const handleSwitchLevel = (lvl: "5th" | "4th") => {
    setSelectedLevel(lvl);
    setLevel(lvl);
    setActiveIdx(0);
  };

  const handleGrade = async () => {
    if (!activeQ) return;
    const answer = (drafts[activeQ.id] || "").trim();
    if (answer.length < 10) return;

    setGrading(true);
    try {
      const res = await fetch("/api/ai/grade-subjective", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: activeQ.id,
          studentAnswer: answer,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setEvaluations((prev) => ({
          ...prev,
          [activeQ.id]: {
            usedGemini: data.usedGemini,
            model: data.model,
            evaluation: data.evaluation,
          },
        }));
      }
    } finally {
      setGrading(false);
    }
  };

  const handleGenerateSubjective = async () => {
    setGenerating(true);
    setGenNotice(null);
    try {
      const res = await fetch("/api/ai/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "subjective",
          subjectSlug: activeQ?.subjectSlug || "survey",
          province,
          level: selectedLevel,
          difficulty:
            selectedDifficulty === "all" ? "medium" : selectedDifficulty,
          count: 4,
        }),
      });
      const data = await res.json();
      if (data.ok && data.questions?.length > 0) {
        setItems((prev) => [...prev, ...data.questions]);
        setGenNotice(data.notice);
      } else {
        setGenNotice(
          data.notice ||
            data.error ||
            "Add GEMINI_API_KEY in .env.local / Vercel to synthesize additional Paper II questions."
        );
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleAutoAnswer = async () => {
    if (!activeQ) return;
    setAutoSolving(true);
    try {
      const res = await fetch("/api/ai/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "subjective",
          questionId: activeQ.id,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setAiAnswers((prev) => ({ ...prev, [activeQ.id]: data }));
      }
    } finally {
      setAutoSolving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#cfc7b8]">
        <div>
          <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
            {lang === "ne"
              ? "द्वितीय पत्र विषयगत अभ्यास (१६-१६ प्रश्न)"
              : "Paper II Subjective Written Studio (16 Questions Each)"}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#4a5560] max-w-[68ch]">
            Complete 16-question Paper II sets for 5th Level Sub-Civil Engineer
            and 4th Level Assistant Sub-Civil Engineer (including Engineering
            Drawing &amp; Field Sketches), with model answers, examiner rubric
            points, and Gemini AI evaluation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleSwitchLevel("5th")}
              className={`px-3 py-1.5 rounded ${
                selectedLevel === "5th"
                  ? "bg-[#b44323] text-white"
                  : "text-[#4a5560]"
              }`}
            >
              5th Level (16 Qs)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchLevel("4th")}
              className={`px-3 py-1.5 rounded ${
                selectedLevel === "4th"
                  ? "bg-[#b44323] text-white"
                  : "text-[#4a5560]"
              }`}
            >
              4th Level (16 Qs · Incl. Drawing)
            </button>
          </div>

          <div className="inline-flex rounded border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-xs font-semibold">
            {(
              [
                { id: "all", label: "All Tiers" },
                { id: "easy", label: "Easy" },
                { id: "medium", label: "Medium" },
                { id: "hard", label: "Hard" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setUrlTier(null);
                  setGlobalDifficulty(t.id);
                  setActiveIdx(0);
                }}
                className={`px-2.5 py-1.5 rounded ${
                  selectedDifficulty === t.id
                    ? "bg-[#1c2329] text-white"
                    : "text-[#4a5560] hover:text-[#1c2329]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleGenerateSubjective}
            disabled={generating}
            className="inline-flex items-center gap-1.5 rounded bg-[#135e66] hover:bg-[#0e4950] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-50"
          >
            <Sparkles size={14} />
            {generating
              ? "Generating..."
              : geminiConfigured
                ? "+4 AI Subjective Qs"
                : "+4 AI Subjective (Needs Key)"}
          </button>
        </div>
      </div>

      {genNotice && (
        <div className="mt-4 rounded border border-[#cfc7b8] bg-[#f6ead6] px-4 py-2.5 text-xs sm:text-sm">
          {genNotice}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 16-Question List */}
        <aside className="lg:col-span-4 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4 space-y-2 max-h-[680px] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-[#e0d9ca] font-mono text-xs text-[#4a5560]">
            <span>{selectedLevel.toUpperCase()} LEVEL PAPER II</span>
            <span className="tabular-nums">{filtered.length} Questions</span>
          </div>
          {filtered.map((q, idx) => {
            const isCurrent = activeQ?.id === q.id;
            const hasEval = Boolean(evaluations[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left rounded border p-3 transition-colors ${
                  isCurrent
                    ? "border-[#135e66] bg-[#e0eeef]"
                    : "border-[#cfc7b8] bg-[#f3efe6]/70 hover:bg-[#eae4d7]"
                }`}
              >
                <div className="flex items-center justify-between gap-1 font-mono text-[11px] text-[#4a5560]">
                  <span>
                    Q.{idx + 1} · {q.subjectSlug.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {q.difficulty && (
                      <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getDifficultyBadgeStyle(q.difficulty)}`}
                      >
                        {normalizeDifficulty(q.difficulty).toUpperCase()}
                      </span>
                    )}
                    <span className="font-semibold text-[#b44323]">
                      {q.marks}M{hasEval ? " ✓" : ""}
                    </span>
                  </div>
                </div>
                <p className="mt-1 text-xs font-medium text-[#1c2329] line-clamp-2">
                  {lang === "ne" ? q.questionNe : q.questionEn}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Right: Active Written Workspace */}
        {activeQ && (
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e0d9ca] font-mono text-xs text-[#4a5560]">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    QUESTION #{activeIdx + 1} OF {filtered.length} ·{" "}
                    {activeQ.subjectSlug.toUpperCase()}
                  </span>
                  {activeQ.difficulty && (
                    <span
                      className={`rounded border px-2 py-0.5 font-semibold ${getDifficultyBadgeStyle(activeQ.difficulty)}`}
                    >
                      {getDifficultyLabel(activeQ.difficulty, lang)}
                    </span>
                  )}
                </div>
                <span className="rounded bg-[#b44323] px-2.5 py-0.5 text-white font-semibold">
                  {activeQ.marks} Marks
                </span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-spectral)] text-xl sm:text-2xl font-semibold text-[#1c2329]">
                {lang === "ne" ? activeQ.questionNe : activeQ.questionEn}
              </h2>
              <p className="mt-1.5 text-xs text-[#4a5560]">
                {lang === "ne" ? activeQ.questionEn : activeQ.questionNe}
              </p>

              {activeQ.diagramHint && (
                <div className="mt-4 rounded border border-[#cfc7b8] bg-[#f6ead6]/70 px-4 py-2.5 text-xs text-[#1c2329] flex items-center gap-2">
                  <PenTool size={14} className="text-[#b44323] shrink-0" />
                  <span>
                    <strong>Diagram / Sketch Hint:</strong>{" "}
                    {activeQ.diagramHint}
                  </span>
                </div>
              )}

              {/* Embedded engineering drawing reference if applicable */}
              {(activeQ.subjectSlug === "drawing" ||
                activeQ.subjectSlug === "highway" ||
                activeQ.subjectSlug === "water-supply") && (
                <div className="mt-4">
                  <EngineeringDiagrams subjectSlug={activeQ.subjectSlug} />
                </div>
              )}

              {/* Student Answer Box */}
              <div className="mt-5">
                <label className="block font-mono text-xs uppercase text-[#4a5560] mb-1.5">
                  Write Your Structured Exam Answer (English or Nepali)
                </label>
                <textarea
                  rows={7}
                  value={drafts[activeQ.id] ?? ""}
                  onChange={(e) =>
                    setDrafts((p) => ({ ...p, [activeQ.id]: e.target.value }))
                  }
                  placeholder="Write numbered headings, formulas, IS/NBC/Nepal Act references, and key points..."
                  className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6]/55 p-3.5 text-sm text-[#1c2329] leading-relaxed"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={
                      grading || (drafts[activeQ.id] || "").trim().length < 10
                    }
                    onClick={handleGrade}
                    className="inline-flex items-center gap-1.5 rounded bg-[#b44323] hover:bg-[#96351a] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
                  >
                    <Sparkles size={14} />
                    {grading
                      ? "Evaluating..."
                      : geminiConfigured
                        ? "Evaluate with Gemini AI"
                        : "Check Against Examiner Rubric"}
                  </button>
                  <button
                    type="button"
                    onClick={handleAutoAnswer}
                    disabled={autoSolving}
                    className="inline-flex items-center gap-1.5 rounded border border-[#1c2329] bg-[#faf8f3] px-4 py-2 text-xs font-semibold text-[#1c2329] hover:bg-[#eae4d7] disabled:opacity-50"
                  >
                    <Bot size={14} className="text-[#135e66]" />
                    {autoSolving ? "Writing AI Answer..." : "AI Auto-Answer"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealed((p) => ({
                        ...p,
                        [activeQ.id]: !p[activeQ.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#f3efe6] px-4 py-2 text-xs font-semibold text-[#1c2329] hover:bg-[#eae4d7]"
                  >
                    {revealed[activeQ.id] ? (
                      <EyeOff size={14} />
                    ) : (
                      <Eye size={14} />
                    )}
                    {revealed[activeQ.id]
                      ? "Hide Model Answer"
                      : "Reveal Model Answer & Rubric"}
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={activeIdx === 0}
                    onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                    className="rounded border border-[#cfc7b8] px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    disabled={activeIdx >= filtered.length - 1}
                    onClick={() =>
                      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))
                    }
                    className="rounded bg-[#135e66] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>

            {/* AI / Rubric Evaluation Output */}
            {evaluations[activeQ.id] && (
              <div className="rounded-md border border-[#135e66] bg-[#e0eeef]/70 p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#135e66] flex items-center gap-1.5">
                    <CheckCircle2 size={16} />
                    {evaluations[activeQ.id].evaluation.verdict}
                  </span>
                  <span className="font-mono text-base font-bold text-[#1c2329] tabular-nums">
                    Score: {evaluations[activeQ.id].evaluation.score} /{" "}
                    {activeQ.marks}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-xs uppercase font-mono text-[#4a5560]">
                    Strengths
                  </p>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    {evaluations[activeQ.id].evaluation.strengths.map(
                      (s, i) => (
                        <li key={i}>{s}</li>
                      )
                    )}
                  </ul>
                </div>
                {evaluations[activeQ.id].evaluation.missingPoints.length >
                  0 && (
                  <div>
                    <p className="font-semibold text-xs uppercase font-mono text-[#b44323]">
                      Missing Examiner Key Points
                    </p>
                    <ul className="list-disc list-inside mt-1 space-y-0.5">
                      {evaluations[activeQ.id].evaluation.missingPoints.map(
                        (m, i) => (
                          <li key={i}>{m}</li>
                        )
                      )}
                    </ul>
                  </div>
                )}
                <p className="text-xs text-[#4a5560] pt-1 border-t border-[#b8d3d6]">
                  <strong>Improvement Outline:</strong>{" "}
                  {evaluations[activeQ.id].evaluation.improvedOutline}
                </p>
              </div>
            )}

            {/* AI Auto-Answer Output */}
            {aiAnswers[activeQ.id] && (
              <div className="rounded-md border border-[#135e66] bg-[#e0eeef]/75 p-6 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-[#135e66]">
                  <span className="font-semibold uppercase">
                    Gemini AI Self-Written Exam Answer
                  </span>
                  <span>{aiAnswers[activeQ.id].model}</span>
                </div>
                <p className="text-sm whitespace-pre-line leading-relaxed text-[#1c2329]">
                  {lang === "ne"
                    ? aiAnswers[activeQ.id].modelAnswerNe
                    : aiAnswers[activeQ.id].modelAnswerEn}
                </p>
                <ul className="list-disc list-inside text-xs text-[#4a5560] space-y-1">
                  {aiAnswers[activeQ.id].bulletHighlights.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {aiAnswers[activeQ.id].diagramSuggestion && (
                  <p className="text-xs font-mono text-[#b44323]">
                    Sketch Note: {aiAnswers[activeQ.id].diagramSuggestion}
                  </p>
                )}
              </div>
            )}

            {/* Model Answer & Key Rubric Points */}
            {revealed[activeQ.id] && (
              <div className="rounded-md border border-[#cfc7b8] bg-[#eae4d7]/80 p-6 space-y-4">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#135e66] font-semibold">
                    High-Scoring Model Answer (English)
                  </h3>
                  <p className="mt-2 text-sm whitespace-pre-line leading-relaxed text-[#1c2329]">
                    {activeQ.modelAnswerEn}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#cfc7b8]">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#135e66] font-semibold">
                    नेपाली नमुना उत्तर (Nepali Model Answer)
                  </h3>
                  <p className="mt-2 text-sm whitespace-pre-line leading-relaxed text-[#1c2329]">
                    {activeQ.modelAnswerNe}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#cfc7b8]">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#b44323] font-semibold">
                    Examiner Marking Rubric Checklist
                  </h3>
                  <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-[#1c2329]">
                    {activeQ.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
