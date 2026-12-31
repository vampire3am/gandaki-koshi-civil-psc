"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Bot,
  Check,
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useAppPrefs, type DifficultyChoice } from "./AppContext";
import {
  getDifficultyBadgeStyle,
  getDifficultyLabel,
  normalizeDifficulty,
} from "@/lib/difficulty";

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

interface AutoSolveResult {
  predictedIndex: number;
  answerLetter: string;
  conciseSolutionEn: string;
  conciseSolutionNe: string;
  whyOthersWrong: string[];
  examFormulaOrClause: string;
  model: string;
}

const SEEN_STORAGE_KEY = "gk_seen_q_ids";
const EMPTY_SEEN_IDS: number[] = [];
const seenListeners = new Set<() => void>();
let cachedSeenIds: number[] = EMPTY_SEEN_IDS;
let seenInitialized = false;

function readSeenIds(): number[] {
  if (typeof window === "undefined") return EMPTY_SEEN_IDS;
  if (seenInitialized) return cachedSeenIds;
  seenInitialized = true;
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return EMPTY_SEEN_IDS;
    const parsed = JSON.parse(raw);
    cachedSeenIds = Array.isArray(parsed)
      ? parsed.filter((n) => typeof n === "number")
      : EMPTY_SEEN_IDS;
    return cachedSeenIds;
  } catch {
    return EMPTY_SEEN_IDS;
  }
}

function subscribeSeenIds(cb: () => void) {
  seenListeners.add(cb);
  return () => {
    seenListeners.delete(cb);
  };
}

function getServerSeenIds(): number[] {
  return EMPTY_SEEN_IDS;
}

function addSeenId(id: number) {
  if (typeof window === "undefined") return;
  try {
    const cur = readSeenIds();
    if (!cur.includes(id)) {
      cachedSeenIds = [...cur, id].slice(-800);
      window.localStorage.setItem(
        SEEN_STORAGE_KEY,
        JSON.stringify(cachedSeenIds)
      );
      seenListeners.forEach((cb) => cb());
    }
  } catch {
    // ignore
  }
}

function clearSeenIdsStorage() {
  if (typeof window === "undefined") return;
  cachedSeenIds = EMPTY_SEEN_IDS;
  seenInitialized = true;
  window.localStorage.removeItem(SEEN_STORAGE_KEY);
  seenListeners.forEach((cb) => cb());
}

export function TickPracticeClient({
  initialQuestions,
  subjects,
  initialSubject = "all",
  initialDifficulty,
  geminiConfigured,
}: {
  initialQuestions: TickQuestion[];
  subjects: SubjectOpt[];
  initialSubject?: string;
  initialDifficulty?: string;
  geminiConfigured: boolean;
}) {
  const {
    province,
    level,
    lang,
    difficulty: globalDifficulty,
    setDifficulty: setGlobalDifficulty,
  } = useAppPrefs();
  const [questions, setQuestions] = useState<TickQuestion[]>(initialQuestions);
  const [subjectFilter, setSubjectFilter] = useState(initialSubject);
  const [urlTier, setUrlTier] = useState<DifficultyChoice | null>(
    initialDifficulty === "easy" ||
      initialDifficulty === "medium" ||
      initialDifficulty === "hard"
      ? initialDifficulty
      : null
  );
  const difficultyFilter = urlTier ?? globalDifficulty;
  const [examFocus, setExamFocus] = useState<
    "high_yield_mix" | "past_year_pattern" | "upcoming_trend"
  >("high_yield_mix");
  const [hideSeen, setHideSeen] = useState(true);
  const seenIds = useSyncExternalStore(
    subscribeSeenIds,
    readSeenIds,
    getServerSeenIds
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genMessage, setGenMessage] = useState<string | null>(null);
  const [solving, setSolving] = useState(false);
  const [aiSolutions, setAiSolutions] = useState<
    Record<number, AutoSolveResult>
  >({});
  const [tickSecPerQ, setTickSecPerQ] = useState<number>(0);
  const [tickQSecLeft, setTickQSecLeft] = useState<number>(0);
  const [timedOutTick, setTimedOutTick] = useState<Record<number, boolean>>({});
  const tickSecRef = useRef(0);

  const filtered = useMemo(() => {
    const seenSet = new Set(seenIds);
    return questions.filter((q) => {
      if (hideSeen && seenSet.has(q.id) && answers[q.id] === undefined) {
        return false;
      }
      if (subjectFilter !== "all" && q.subjectSlug !== subjectFilter) {
        return false;
      }
      if (
        difficultyFilter !== "all" &&
        normalizeDifficulty(q.difficulty) !== difficultyFilter
      ) {
        return false;
      }
      if (q.province !== "both" && q.province !== province) return false;
      if (q.level !== "both" && q.level !== level) return false;
      return true;
    });
  }, [
    questions,
    hideSeen,
    seenIds,
    answers,
    subjectFilter,
    difficultyFilter,
    province,
    level,
  ]);

  const safeIdx = currentIdx < filtered.length ? currentIdx : 0;
  const active = filtered[safeIdx];

  useEffect(() => {
    if (tickSecPerQ <= 0 || !active) return;
    const isAlreadyDone =
      answers[active.id] !== undefined || Boolean(timedOutTick[active.id]);
    if (isAlreadyDone) return;

    const timer = setInterval(() => {
      tickSecRef.current = tickSecRef.current - 1;
      if (tickSecRef.current <= 0) {
        setTimedOutTick((prev) => ({ ...prev, [active.id]: true }));
        if (safeIdx < filtered.length - 1) {
          tickSecRef.current = tickSecPerQ;
          setTickQSecLeft(tickSecPerQ);
          setCurrentIdx(safeIdx + 1);
        } else {
          setTickQSecLeft(0);
        }
      } else {
        setTickQSecLeft(tickSecRef.current);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [tickSecPerQ, active, answers, timedOutTick, safeIdx, filtered.length]);

  const handleGenerateMore = useCallback(
    async (count = 8, silentIfBusy = false) => {
      if (generating && silentIfBusy) return;
      const targetSlug =
        subjectFilter === "all"
          ? subjects[Math.floor(Math.random() * subjects.length)]?.slug ||
            "survey"
          : subjectFilter;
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
            count,
            difficulty:
              difficultyFilter === "all" ? "medium" : difficultyFilter,
            examFocus,
          }),
        });
        const data = await res.json();
        if (data.ok && data.questions?.length > 0) {
          setQuestions((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            const newItems = (data.questions as TickQuestion[]).filter(
              (nq) => !existingIds.has(nq.id)
            );
            return [...newItems, ...prev];
          });
          setCurrentIdx(0);
          setGenMessage(data.notice);
        } else {
          setGenMessage(
            data.notice ||
              data.error ||
              "Could not generate new questions right now."
          );
        }
      } catch (err) {
        setGenMessage(
          err instanceof Error ? err.message : "Failed to generate"
        );
      } finally {
        setGenerating(false);
      }
    },
    [
      generating,
      subjectFilter,
      subjects,
      province,
      level,
      difficultyFilter,
      examFocus,
    ]
  );

  const recordAnswer = useCallback((qId: number, idx: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
    addSeenId(qId);
  }, []);

  const handleAutoSolve = async () => {
    if (!active) return;
    setSolving(true);
    try {
      const res = await fetch("/api/ai/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "objective",
          questionId: active.id,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setAiSolutions((prev) => ({ ...prev, [active.id]: data }));
        if (answers[active.id] === undefined) {
          recordAnswer(active.id, data.predictedIndex ?? active.correctIndex);
        }
      }
    } finally {
      setSolving(false);
    }
  };

  // Keyboard shortcuts 1-4 and Enter/ArrowRight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!active) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (answers[active.id] === undefined) {
          recordAnswer(active.id, idx);
        }
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (safeIdx < filtered.length - 1) {
          setCurrentIdx(safeIdx + 1);
        } else if (geminiConfigured && !generating) {
          handleGenerateMore(8, true);
        }
      } else if (e.key === "ArrowLeft") {
        if (safeIdx > 0) setCurrentIdx(safeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    active,
    answers,
    safeIdx,
    filtered.length,
    geminiConfigured,
    generating,
    handleGenerateMore,
    recordAnswer,
  ]);

  const answeredCount = filtered.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const correctCount = filtered.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#cfc7b8]">
        <div>
          <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
            {lang === "ne"
              ? "असीमित टिक प्रश्न अभ्यास (Infinite Tick Engine)"
              : "Unlimited Non-Repeating Tick Questions & Auto-Solver"}
          </h1>
          <p className="mt-2 text-sm text-[#4a5560]">
            High-yield past-year &amp; upcoming exam synthesis powered by Gemini
            AI. Already-answered questions are hidden automatically so you never
            repeat the same question twice.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleGenerateMore(10)}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded bg-[#b44323] hover:bg-[#96351a] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50 shrink-0"
        >
          <Sparkles size={15} />
          {generating
            ? "Creating 10 Brand-New Qs..."
            : geminiConfigured
              ? "Generate +10 Fresh Unseen Qs (Gemini)"
              : "Synthesize +10 Questions (Needs Key)"}
        </button>
      </div>

      {genMessage && (
        <div className="mt-4 rounded border border-[#cfc7b8] bg-[#f6ead6] px-4 py-2.5 text-xs sm:text-sm text-[#1c2329]">
          {genMessage}
        </div>
      )}

      {/* Filter Bar & Session Stats */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4">
        <div className="md:col-span-4">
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
            <option value="all">
              All 25 Subjects ({questions.length} in bank)
            </option>
            {subjects.map((s) => (
              <option key={s.slug} value={s.slug}>
                {lang === "ne" ? s.nameNe : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="block font-mono text-[11px] uppercase text-[#4a5560] mb-1">
            High-Yield Exam Focus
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
            className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-sm"
          >
            <option value="high_yield_mix">High-Yield Past + New Mix</option>
            <option value="past_year_pattern">Past-Year PSC Pattern</option>
            <option value="upcoming_trend">Upcoming Year Probable Qs</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block font-mono text-[11px] uppercase text-[#4a5560] mb-1">
            Difficulty
          </label>
          <select
            value={difficultyFilter}
            onChange={(e) => {
              setUrlTier(null);
              setGlobalDifficulty(e.target.value as DifficultyChoice);
              setCurrentIdx(0);
            }}
            className="w-full rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-sm"
          >
            <option value="all">All Tiers (Easy / Med / Hard)</option>
            <option value="easy">Easy · Hardest Past-Year Traps</option>
            <option value="medium">Medium · Hardest Applied PSC</option>
            <option value="hard">Hard · Pure Theoretical Brutal</option>
          </select>
        </div>

        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 pt-2 md:pt-4">
          <div className="text-right">
            <p className="font-mono text-[11px] uppercase text-[#4a5560]">
              Score ({seenIds.length} seen)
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
              clearSeenIdsStorage();
            }}
            title="Clear seen history & reset session"
            className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#f3efe6] px-3 py-2 text-xs font-semibold hover:bg-[#eae4d7]"
          >
            <RotateCcw size={13} />
            Reset History
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4a5560]">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={hideSeen}
            onChange={(e) => setHideSeen(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#135e66]"
          />
          <span>
            Never repeat previously answered questions ({filtered.length} unseen
            ready)
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5 font-mono">
          <span>Speed Timer:</span>
          {[
            { sec: 0, label: "Off" },
            { sec: 20, label: "20s" },
            { sec: 30, label: "30s" },
            { sec: 45, label: "45s" },
            { sec: 60, label: "60s" },
          ].map((opt) => (
            <button
              key={opt.sec}
              type="button"
              onClick={() => {
                setTickSecPerQ(opt.sec);
                tickSecRef.current = opt.sec;
                setTickQSecLeft(opt.sec);
              }}
              className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                tickSecPerQ === opt.sec
                  ? "border-[#b44323] bg-[#b44323] text-white"
                  : "border-[#cfc7b8] bg-[#faf8f3] text-[#1c2329]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      {active ? (
        <div className="mt-4 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e0d9ca] font-mono text-xs text-[#4a5560]">
            <span className="tabular-nums">
              TICK #{safeIdx + 1} OF {filtered.length} ·{" "}
              {active.subjectSlug.toUpperCase()}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {tickSecPerQ > 0 && (
                <span
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-bold tabular-nums ${
                    tickQSecLeft <= 10
                      ? "border-[#b44323] bg-[#fae8e3] text-[#b44323]"
                      : "border-[#135e66] bg-[#e0eeef] text-[#135e66]"
                  }`}
                >
                  <Clock size={12} />
                  00:{String(tickQSecLeft).padStart(2, "0")}
                </span>
              )}
              <span
                className={`rounded border px-2 py-0.5 font-semibold ${getDifficultyBadgeStyle(active.difficulty)}`}
              >
                {getDifficultyLabel(active.difficulty, lang)}
              </span>
              <span className="rounded bg-[#eae4d7] px-2 py-0.5 text-[#1c2329]">
                {active.codeRef}
              </span>
              {active.sourceTag === "ai_generated" && (
                <span className="rounded bg-[#e0eeef] px-2 py-0.5 text-[#135e66] font-semibold">
                  Fresh Gemini AI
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
                      if (!isAnswered && !timedOutTick[active.id]) {
                        recordAnswer(active.id, idx);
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
                      <CheckCircle2
                        size={18}
                        className="text-[#135e66] shrink-0"
                      />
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
                {lang === "ne" ? "व्याख्या:" : "To-the-Point Answer:"}
              </p>
              <p className="text-[#1c2329]">
                {lang === "ne" ? active.explanationNe : active.explanationEn}
              </p>
              <p className="text-xs text-[#4a5560]">
                {lang === "ne" ? active.explanationEn : active.explanationNe}
              </p>
            </div>
          )}

          {aiSolutions[active.id] && (
            <div className="mt-4 rounded border border-[#135e66] bg-[#e0eeef]/75 p-4 text-sm space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-semibold text-[#135e66]">
                  AI Auto-Answer ({aiSolutions[active.id].answerLetter}) ·{" "}
                  {aiSolutions[active.id].examFormulaOrClause}
                </span>
                <span className="text-[#4a5560]">
                  {aiSolutions[active.id].model}
                </span>
              </div>
              <p className="text-[#1c2329]">
                {lang === "ne"
                  ? aiSolutions[active.id].conciseSolutionNe
                  : aiSolutions[active.id].conciseSolutionEn}
              </p>
              <ul className="list-disc list-inside text-xs text-[#4a5560] space-y-0.5">
                {aiSolutions[active.id].whyOthersWrong.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#e0d9ca] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx === 0 || tickSecPerQ > 0}
                onClick={() => {
                  tickSecRef.current = tickSecPerQ;
                  setTickQSecLeft(tickSecPerQ);
                  setCurrentIdx(Math.max(0, safeIdx - 1));
                }}
                className="rounded border border-[#cfc7b8] bg-[#f3efe6] px-4 py-2 text-xs font-semibold disabled:opacity-40 hover:bg-[#eae4d7]"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={handleAutoSolve}
                disabled={solving}
                className="inline-flex items-center gap-1.5 rounded border border-[#1c2329] bg-[#faf8f3] px-3.5 py-2 text-xs font-semibold hover:bg-[#eae4d7] disabled:opacity-50"
              >
                <Bot size={14} className="text-[#b44323]" />
                {solving ? "Solving..." : "AI Auto-Answer"}
              </button>
            </div>

            {safeIdx < filtered.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  tickSecRef.current = tickSecPerQ;
                  setTickQSecLeft(tickSecPerQ);
                  setCurrentIdx(safeIdx + 1);
                }}
                className="rounded bg-[#135e66] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e4950]"
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleGenerateMore(10)}
                disabled={generating}
                className="rounded bg-[#b44323] px-4 py-2 text-xs font-semibold text-white hover:bg-[#96351a] disabled:opacity-50"
              >
                {generating
                  ? "Generating New Set..."
                  : "Generate 10 More Fresh Qs →"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-8 text-center space-y-4">
          <p className="text-base font-medium text-[#1c2329]">
            You have completed all unseen questions in this filter!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleGenerateMore(10)}
              disabled={generating}
              className="inline-flex items-center gap-1.5 rounded bg-[#b44323] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#96351a]"
            >
              <Sparkles size={14} />
              {generating
                ? "Generating 10 Brand-New Qs..."
                : "Generate 10 Brand-New Unseen Questions Now"}
            </button>
            <button
              type="button"
              onClick={() => setHideSeen(false)}
              className="rounded border border-[#cfc7b8] bg-[#f3efe6] px-4 py-2.5 text-xs font-semibold"
            >
              Review Previously Answered Qs
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
