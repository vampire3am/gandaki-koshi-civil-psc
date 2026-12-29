"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, Flag, Play, CheckCircle2, AlertTriangle } from "lucide-react";
import { useAppPrefs, type DifficultyChoice } from "./AppContext";
import { getDifficultyBadgeStyle, getDifficultyLabel } from "@/lib/difficulty";
import type { BlueprintSection } from "@/db/schema";

interface BlueprintItem {
  id: number;
  slug: string;
  titleEn: string;
  titleNe: string;
  mode: string;
  province: string;
  level: string;
  paper: string;
  totalQuestions: number;
  durationMinutes: number;
  negativeMarkingPct: number;
  sections: BlueprintSection[];
}

interface AssembledQuestion {
  id: number;
  subjectSlug: string;
  sectionBucket: string;
  sectionLabel: string;
  sectionLabelNe: string;
  difficulty?: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
  codeRef: string;
}

export function MockExamClient({
  blueprints,
  initialBlueprintSlug,
  initialDifficulty,
}: {
  blueprints: BlueprintItem[];
  initialBlueprintSlug?: string;
  initialDifficulty?: string;
}) {
  const {
    province,
    lang,
    difficulty: globalDifficulty,
    setDifficulty: setGlobalDifficulty,
  } = useAppPrefs();
  const paper1Blueprints = blueprints.filter((b) => b.paper === "paper1");

  const [selectedSlug, setSelectedSlug] = useState(
    initialBlueprintSlug &&
      paper1Blueprints.some((b) => b.slug === initialBlueprintSlug)
      ? initialBlueprintSlug
      : paper1Blueprints[0]?.slug || "5th-custom-130-bank"
  );
  const [urlTier, setUrlTier] = useState<DifficultyChoice | null>(
    initialDifficulty === "easy" ||
      initialDifficulty === "medium" ||
      initialDifficulty === "hard"
      ? initialDifficulty
      : null
  );
  const selectedDifficulty = urlTier ?? globalDifficulty;
  const [applyNegMarking, setApplyNegMarking] = useState(true);
  const [freshMode, setFreshMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintItem | null>(
    null
  );
  const [questions, setQuestions] = useState<AssembledQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!examStarted || submitted || secondsLeft <= 0) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [examStarted, submitted, secondsLeft]);

  const startExam = async (slugOverride?: string) => {
    const slug = slugOverride || selectedSlug;
    setLoading(true);
    setSubmitted(false);
    setSavedNotice(null);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    try {
      let excludeParam = "";
      try {
        const raw = window.localStorage.getItem("gk_seen_q_ids");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            excludeParam = `&excludeIds=${encodeURIComponent(parsed.slice(-200).join(","))}`;
          }
        }
      } catch {
        // ignore
      }
      const res = await fetch(
        `/api/exams/assemble?blueprint=${encodeURIComponent(slug)}&province=${province}&difficulty=${selectedDifficulty}&fresh=${freshMode ? "1" : "0"}${excludeParam}`
      );
      const data = await res.json();
      if (data.ok && data.blueprint) {
        setActiveBlueprint(data.blueprint);
        setQuestions(data.objectiveQuestions || []);
        setSecondsLeft((data.blueprint.durationMinutes || 45) * 60);
        setExamStarted(true);
        if (data.freshGeneratedCount > 0) {
          setSavedNotice(
            `Gemini AI synthesized ${data.freshGeneratedCount} brand-new unseen questions for this exam.`
          );
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitExam = async () => {
    if (!activeBlueprint) return;
    setSubmitted(true);

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("gk_seen_q_ids") || "[]"
      );
      const merged = Array.from(
        new Set([
          ...(Array.isArray(existing) ? existing : []),
          ...questions.map((q) => q.id),
        ])
      ).slice(-800);
      window.localStorage.setItem("gk_seen_q_ids", JSON.stringify(merged));
    } catch {
      // ignore
    }

    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const picked = answers[q.id];
      if (picked === undefined) continue;
      if (picked === q.correctIndex) correct += 1;
      else wrong += 1;
    }

    const negFactor = applyNegMarking
      ? activeBlueprint.negativeMarkingPct / 100
      : 0;
    const netScore = Math.max(0, correct - wrong * negFactor);

    try {
      const res = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionKey: activeBlueprint.slug,
          province,
          level: activeBlueprint.level,
          mode: activeBlueprint.mode,
          paper: "paper1",
          totalQuestions: questions.length,
          correctCount: correct,
          score: Math.round(netScore),
          maxScore: questions.length,
          durationSeconds:
            activeBlueprint.durationMinutes * 60 - secondsLeft,
          details: { wrong, applyNegMarking },
        }),
      });
      if (res.ok) {
        setSavedNotice("Attempt recorded to PostgreSQL database.");
      }
    } catch {
      // ignore offline save error
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  if (!examStarted || !activeBlueprint) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="pb-6 border-b border-[#cfc7b8] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
              {lang === "ne"
                ? "प्रथम पत्र र नमुना परीक्षा सिमुलेटर"
                : "Paper I & Dual-Mode Mock Examination Simulator"}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#4a5560] max-w-[70ch]">
              Choose either your custom exam blueprints (including the 130-Q 5th
              Level bank, 10+30+10+10 split, and 4th Level Drawing+10GK+10PM) or
              official Gandaki/Koshi PPSC patterns.
            </p>
          </div>
          <Link
            href="/paper-two"
            className="rounded border border-[#1c2329] bg-[#faf8f3] px-4 py-2 text-xs font-semibold hover:bg-[#eae4d7]"
          >
            Go to Paper II (16 Subjective Qs) →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {paper1Blueprints.map((bp) => {
            const isSelected = bp.slug === selectedSlug;
            return (
              <div
                key={bp.slug}
                onClick={() => setSelectedSlug(bp.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedSlug(bp.slug);
                  }
                }}
                className={`cursor-pointer rounded-md border p-5 transition-colors flex flex-col justify-between gap-4 ${
                  isSelected
                    ? "border-[#135e66] bg-[#e0eeef]/60"
                    : "border-[#cfc7b8] bg-[#faf8f3] hover:bg-[#eae4d7]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded bg-[#eae4d7] px-2 py-0.5 text-[#1c2329] uppercase">
                      {bp.level} LEVEL ·{" "}
                      {bp.mode === "official_ppsc"
                        ? "Official PPSC"
                        : "Custom Blueprint"}
                    </span>
                    <span className="text-[#4a5560] tabular-nums">
                      {bp.totalQuestions} Qs · {bp.durationMinutes} min
                    </span>
                  </div>
                  <h2 className="mt-3 font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
                    {lang === "ne" ? bp.titleNe : bp.titleEn}
                  </h2>
                  <ul className="mt-3 space-y-1 text-xs text-[#4a5560]">
                    {bp.sections.map((sec, idx) => (
                      <li key={idx} className="flex justify-between gap-2">
                        <span>{lang === "ne" ? sec.labelNe : sec.label}</span>
                        <span className="font-mono font-semibold text-[#1c2329] tabular-nums">
                          {sec.count} Qs
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#d8d0c1] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#b44323]">
                    Neg. Marking: {bp.negativeMarkingPct}%
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSlug(bp.slug);
                      startExam(bp.slug);
                    }}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 rounded bg-[#b44323] hover:bg-[#96351a] px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <Play size={13} />
                    Start Set
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#e0d9ca]">
            <div>
              <p className="font-mono text-[11px] uppercase text-[#4a5560]">
                Hardest-Within-Tier Difficulty Selection (Past-Year High-Yield)
              </p>
              <p className="text-xs text-[#4a5560] mt-0.5">
                Every tier serves the hardest high-yield Lok Sewa questions within that tier (traps in Easy, numerical traps in Medium, rank-deciders in Hard).
              </p>
            </div>
            <div className="inline-flex flex-wrap rounded border border-[#cfc7b8] bg-[#f3efe6] p-0.5 text-xs font-semibold">
              {(
                [
                  { id: "all", label: "All Mix" },
                  { id: "easy", label: "Easy (Hardest Traps)" },
                  { id: "medium", label: "Medium (Hardest Tier)" },
                  { id: "hard", label: "Hard (Rank-Decider)" },
                ] as const
              ).map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    setUrlTier(null);
                    setGlobalDifficulty(tier.id);
                  }}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    selectedDifficulty === tier.id
                      ? "bg-[#b44323] text-white"
                      : "text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={freshMode}
                onChange={(e) => setFreshMode(e.target.checked)}
                className="h-4 w-4 accent-[#b44323]"
              />
              <span>
                <strong>Fresh Every Time (Gemini AI):</strong> Generate brand-new
                non-repeating high-yield questions when launching this exam
              </span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={applyNegMarking}
                onChange={(e) => setApplyNegMarking(e.target.checked)}
                className="h-4 w-4 accent-[#135e66]"
              />
              <span>
                Enable 20% Negative Marking (Lok Sewa Official Rule: −0.20 mark per
                wrong answer)
              </span>
            </label>
          </div>
          <button
            type="button"
            onClick={() => startExam()}
            disabled={loading}
            className="rounded bg-[#135e66] hover:bg-[#0e4950] px-5 py-2.5 text-sm font-semibold text-white"
          >
            {loading ? "Generating & Assembling Paper..." : "Launch Selected Exam →"}
          </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Exam or Results View
  const activeQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const wrongCount = answeredCount - correctCount;
  const netScore = Math.max(
    0,
    correctCount -
      wrongCount *
        (applyNegMarking ? activeBlueprint.negativeMarkingPct / 100 : 0)
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Top Exam Bar */}
      <div className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-[#4a5560] uppercase">
            {activeBlueprint.level} Level · {province.toUpperCase()} ·{" "}
            {questions.length} Questions
          </p>
          <h1 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
            {lang === "ne" ? activeBlueprint.titleNe : activeBlueprint.titleEn}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded border border-[#cfc7b8] bg-[#eae4d7] px-3 py-1.5 font-mono text-sm font-semibold tabular-nums">
            <Clock size={15} className="text-[#b44323]" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="rounded bg-[#b44323] hover:bg-[#96351a] px-4 py-2 text-xs font-semibold text-white"
            >
              Submit Exam ({answeredCount}/{questions.length})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setExamStarted(false)}
              className="rounded border border-[#1c2329] bg-[#faf8f3] px-4 py-2 text-xs font-semibold hover:bg-[#eae4d7]"
            >
              ← Choose Another Paper
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <div className="mt-6 rounded-md border border-[#135e66] bg-[#e0eeef]/70 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329]">
                Exam Result Summary
              </h2>
              {savedNotice && (
                <p className="text-xs font-mono text-[#135e66] mt-1">
                  {savedNotice}
                </p>
              )}
            </div>
            <div className="flex gap-6 font-mono text-sm tabular-nums">
              <div>
                <span className="block text-xs text-[#4a5560]">Correct</span>
                <strong className="text-lg text-[#135e66]">
                  {correctCount}
                </strong>
              </div>
              <div>
                <span className="block text-xs text-[#4a5560]">Wrong</span>
                <strong className="text-lg text-[#b44323]">{wrongCount}</strong>
              </div>
              <div>
                <span className="block text-xs text-[#4a5560]">Net Score</span>
                <strong className="text-lg text-[#1c2329]">
                  {netScore.toFixed(2)} / {questions.length}
                </strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {activeBlueprint.sections.map((sec, idx) => {
              const secQs = questions.filter(
                (q) => q.sectionLabel === sec.label
              );
              const secRight = secQs.filter(
                (q) => answers[q.id] === q.correctIndex
              ).length;
              return (
                <div
                  key={idx}
                  className="rounded border border-[#cfc7b8] bg-[#faf8f3] p-3 text-xs"
                >
                  <p className="font-semibold text-[#1c2329] line-clamp-1">
                    {sec.label}
                  </p>
                  <p className="mt-1 font-mono text-[#135e66] tabular-nums">
                    {secRight} / {secQs.length} correct
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Question + Palette Grid */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {activeQ && (
          <div className="lg:col-span-8 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e0d9ca] font-mono text-xs text-[#4a5560]">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  Q.{currentIdx + 1} · {activeQ.sectionLabel}
                </span>
                {activeQ.difficulty && (
                  <span
                    className={`rounded border px-2 py-0.5 font-semibold ${getDifficultyBadgeStyle(activeQ.difficulty)}`}
                  >
                    {getDifficultyLabel(activeQ.difficulty, lang)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setFlagged((p) => ({ ...p, [activeQ.id]: !p[activeQ.id] }))
                }
                className={`inline-flex items-center gap-1 rounded px-2 py-1 border ${
                  flagged[activeQ.id]
                    ? "border-[#b44323] bg-[#f6ead6] text-[#b44323]"
                    : "border-[#cfc7b8] text-[#4a5560]"
                }`}
              >
                <Flag size={12} />
                {flagged[activeQ.id] ? "Flagged" : "Mark for Review"}
              </button>
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
              {lang === "ne" ? activeQ.questionNe : activeQ.questionEn}
            </h2>

            <div className="mt-5 space-y-2.5">
              {(lang === "ne" ? activeQ.optionsNe : activeQ.optionsEn).map(
                (opt, idx) => {
                  const picked = answers[activeQ.id] === idx;
                  const isCorrect = idx === activeQ.correctIndex;
                  let cls =
                    "border-[#cfc7b8] bg-[#f3efe6]/70 hover:bg-[#eae4d7]";
                  if (submitted) {
                    if (isCorrect)
                      cls = "border-[#135e66] bg-[#e0eeef] font-semibold";
                    else if (picked)
                      cls = "border-[#b44323] bg-[#fae8e3]";
                  } else if (picked) {
                    cls = "border-[#135e66] bg-[#e0eeef] font-medium";
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [activeQ.id]: idx }))
                      }
                      className={`w-full text-left rounded border px-4 py-3 text-sm flex items-center gap-3 ${cls}`}
                    >
                      <span className="font-mono text-xs font-semibold">
                        {["A", "B", "C", "D"][idx]})
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                }
              )}
            </div>

            {submitted && (
              <div className="mt-4 rounded border border-[#cfc7b8] bg-[#eae4d7]/80 p-4 text-sm">
                <p className="font-semibold text-[#135e66] flex items-center gap-1.5">
                  {answers[activeQ.id] === activeQ.correctIndex ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <AlertTriangle size={15} className="text-[#b44323]" />
                  )}
                  {activeQ.codeRef}
                </p>
                <p className="mt-1 text-[#1c2329]">
                  {lang === "ne"
                    ? activeQ.explanationNe
                    : activeQ.explanationEn}
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-[#e0d9ca] flex items-center justify-between">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded border border-[#cfc7b8] bg-[#f3efe6] px-4 py-2 text-xs font-semibold disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                type="button"
                disabled={currentIdx >= questions.length - 1}
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="rounded bg-[#135e66] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* OMR / Question Navigation Grid */}
        <aside className="lg:col-span-4 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#4a5560] mb-3">
            Question Navigator ({answeredCount}/{questions.length})
          </h3>
          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAns = answers[q.id] !== undefined;
              const isFlag = flagged[q.id];

              let btnCls = "border-[#cfc7b8] bg-[#f3efe6] text-[#1c2329]";
              if (submitted) {
                if (answers[q.id] === q.correctIndex) {
                  btnCls = "border-[#135e66] bg-[#135e66] text-white";
                } else if (isAns) {
                  btnCls = "border-[#b44323] bg-[#b44323] text-white";
                }
              } else if (isFlag) {
                btnCls = "border-[#b44323] bg-[#f6ead6] text-[#b44323]";
              } else if (isAns) {
                btnCls = "border-[#135e66] bg-[#e0eeef] text-[#135e66]";
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 rounded border font-mono text-xs font-semibold tabular-nums ${btnCls} ${
                    isCurrent ? "ring-2 ring-[#1c2329]" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
