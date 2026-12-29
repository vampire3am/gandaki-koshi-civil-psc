"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  FileText,
  Sparkles,
  Target,
} from "lucide-react";
import { useAppPrefs, type DifficultyChoice } from "./AppContext";
import {
  getDifficultyBadgeStyle,
  getDifficultyLabel,
  normalizeDifficulty,
} from "@/lib/difficulty";
import type { ObjectiveQuestionSeed } from "@/data/questions-tech-1";

interface SubjectSummary {
  id: number;
  slug: string;
  nameEn: string;
  nameNe: string;
  category: string;
  weightage5th: number;
  weightage4th: number;
  summaryEn: string;
  summaryNe: string;
  questionCount: number;
}

interface HomeHubProps {
  subjects: SubjectSummary[];
  sampleQuestions: Array<ObjectiveQuestionSeed & { id: number }>;
  stats: {
    subjectsCount: number;
    chaptersCount: number;
    objectiveCount: number;
    subjectiveCount: number;
    dbBackend: "neon" | "pglite";
  };
  geminiConfigured: boolean;
}

type LauncherMode =
  | "paper1-130"
  | "paper1-60"
  | "paper1-official"
  | "paper2-16";

export function HomeHub({
  subjects,
  sampleQuestions,
  stats,
  geminiConfigured,
}: HomeHubProps) {
  const router = useRouter();
  const {
    province,
    setProvince,
    level,
    setLevel,
    lang,
    difficulty,
    setDifficulty,
  } = useAppPrefs();
  const [launcherMode, setLauncherMode] = useState<LauncherMode>(
    level === "4th" ? "paper1-60" : "paper1-130"
  );
  const [launcherCount, setLauncherCount] = useState<number>(50);
  const [launcherSecPerQ, setLauncherSecPerQ] = useState<number>(45);

  // Live Sample Tick Question state (filters by selected difficulty tier)
  const [sampleIdx, setSampleIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showExp, setShowExp] = useState(false);
  const [solvingSample, setSolvingSample] = useState(false);
  const [sampleAiText, setSampleAiText] = useState<string | null>(null);

  const filteredSamples = useMemo(() => {
    if (difficulty === "all") return sampleQuestions;
    const matched = sampleQuestions.filter(
      (q) => normalizeDifficulty(q.difficulty) === difficulty
    );
    return matched.length > 0 ? matched : sampleQuestions;
  }, [sampleQuestions, difficulty]);

  const activeSample =
    filteredSamples[sampleIdx % filteredSamples.length] ?? sampleQuestions[0];

  const grouped = useMemo(() => {
    return {
      technical: subjects.filter((s) => s.category === "technical"),
      drawingGeology: subjects.filter((s) => s.category === "drawing_geology"),
      gkCurrent: subjects.filter((s) => s.category === "gk_current"),
      pm: subjects.filter((s) => s.category === "public_management"),
    };
  }, [subjects]);

  const handleLaunchExam = () => {
    if (launcherMode === "paper2-16") {
      router.push(
        `/paper-two?level=${level}&province=${province}&difficulty=${difficulty}`
      );
      return;
    }

    let blueprintSlug = "5th-custom-130-bank";
    if (level === "4th") {
      blueprintSlug =
        launcherMode === "paper1-official"
          ? "4th-official-ppsc"
          : "4th-custom-blueprint";
    } else {
      if (launcherMode === "paper1-60") blueprintSlug = "5th-custom-60-split";
      else if (launcherMode === "paper1-official")
        blueprintSlug =
          province === "koshi" ? "5th-official-koshi" : "5th-official-gandaki";
      else blueprintSlug = "5th-custom-130-bank";
    }

    router.push(
      `/mock-exams?blueprint=${blueprintSlug}&province=${province}&difficulty=${difficulty}&count=${launcherCount}&secPerQ=${launcherSecPerQ}`
    );
  };

  const nextSample = () => {
    setSampleIdx((prev) => (prev + 1) % filteredSamples.length);
    setSelectedOpt(null);
    setChecked(false);
    setShowExp(false);
    setSampleAiText(null);
  };

  const handleAiSolveSample = async () => {
    setSolvingSample(true);
    try {
      const res = await fetch("/api/ai/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "objective",
          questionId: activeSample.id,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setSelectedOpt(data.predictedIndex ?? activeSample.correctIndex);
        setChecked(true);
        setShowExp(true);
        setSampleAiText(
          lang === "ne" ? data.conciseSolutionNe : data.conciseSolutionEn
        );
      }
    } finally {
      setSolvingSample(false);
    }
  };

  const sectionGroups = [
    {
      titleEn: "Core Technical Civil Engineering (12 Subjects)",
      titleNe: "प्राविधिक सिभिल इन्जिनियरिङ (१२ मुख्य विषय)",
      items: grouped.technical,
    },
    {
      titleEn: "Drawing & Engineering Geology (2 Subjects)",
      titleNe: "इन्जिनियरिङ ड्रइङ र भूगर्भशास्त्र (२ विषय)",
      items: grouped.drawingGeology,
    },
    {
      titleEn: "GK, Yojana, Bigyan, Swasthya, Sangh Sanstha & Current Affairs",
      titleNe: "सामान्य ज्ञान, योजना, विज्ञान, स्वास्थ्य, संघसंस्था र समसामयिक",
      items: grouped.gkCurrent,
    },
    {
      titleEn: "Public Management — Kharid, Bhrastachar, Budget, Woda Pat & Office",
      titleNe: "सार्वजनिक व्यवस्थापन — खरिद, भ्रष्टाचार, बजेट, वडापत्र र कार्यालय",
      items: grouped.pm,
    },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* FIRST VIEWPORT: Asymmetric Monograph Hero + Live Sample Tick Question */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#cfc7b8]">
        {/* Left Column: Headline & Live Exam Launcher */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div>
            <h1 className="font-[family-name:var(--font-spectral)] text-[36px] sm:text-[46px] lg:text-[50px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#1c2329] text-balance">
              {lang === "ne"
                ? "बाहिरी पुस्तक बिना नै गण्डकी र कोशी सिभिल लोक सेवा परीक्षाको पूर्ण तयारी"
                : "Master Gandaki & Koshi Civil Engineering Exams Without External Books"}
            </h1>
            <p className="mt-4 text-[15px] sm:text-base text-[#4a5560] max-w-[58ch]">
              {lang === "ne"
                ? "पाँचौँ तह सब-इन्जिनियर र चौथो तह सहायक सब-इन्जिनियरका लागि सम्पूर्ण २५ विषय पुस्तकालय, १३०+ प्रथम पत्र टिक बैंक, १६-१६ प्रश्नको द्वितीय पत्र र अनन्त जेमिनी AI अभ्यास।"
                : "Complete 25-subject study library, 130+ Paper I tick question bank, 16-question Paper II subjective sets for both 5th and 4th Levels, and infinite Gemini AI question synthesis."}
            </p>
          </div>

          {/* Live Exam Launcher with subtle drafted corner crosshairs */}
          <div className="relative border border-[#cfc7b8] bg-[#faf8f3] p-5 sm:p-6">
            {/* Drafted crosshair ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-r border-b border-[#8c8373]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-l border-b border-[#8c8373]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-r border-t border-[#8c8373]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-l border-t border-[#8c8373]"
            />

            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#cfc7b8]">
              <span className="text-xs font-bold tracking-[0.09em] uppercase text-[#1c2329]">
                {lang === "ne" ? "लाइभ परीक्षा लन्चर" : "LIVE EXAM LAUNCHER"}
              </span>
              <span className="font-mono text-xs text-[#4a5560] tabular-nums">
                {stats.objectiveCount} MCQ · {stats.subjectiveCount} Paper II
              </span>
            </div>

            <div className="space-y-3 text-sm">
              {/* Province Row */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4a5560]">
                  {lang === "ne" ? "प्रदेश" : "PROVINCE"}
                </span>
                <button
                  type="button"
                  onClick={() => setProvince("gandaki")}
                  className={`h-10 rounded border px-3 font-medium transition-colors ${
                    province === "gandaki"
                      ? "border-[#135e66] bg-[#135e66] text-white"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#1c2329] hover:bg-[#eae4d7]"
                  }`}
                >
                  {lang === "ne" ? "गण्डकी प्रदेश" : "Gandaki Province"}
                </button>
                <button
                  type="button"
                  onClick={() => setProvince("koshi")}
                  className={`h-10 rounded border px-3 font-medium transition-colors ${
                    province === "koshi"
                      ? "border-[#135e66] bg-[#135e66] text-white"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#1c2329] hover:bg-[#eae4d7]"
                  }`}
                >
                  {lang === "ne" ? "कोशी प्रदेश" : "Koshi Province"}
                </button>
              </div>

              {/* Level Row */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4a5560]">
                  {lang === "ne" ? "तह" : "LEVEL"}
                </span>
                <button
                  type="button"
                  onClick={() => setLevel("5th")}
                  className={`h-10 rounded border px-3 font-medium transition-colors flex items-center justify-center gap-1.5 ${
                    level === "5th"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  {level === "5th" && <Check size={15} className="text-[#135e66]" />}
                  {lang === "ne" ? "५औँ सब-इन्जिनियर" : "5th Sub-Engineer"}
                </button>
                <button
                  type="button"
                  onClick={() => setLevel("4th")}
                  className={`h-10 rounded border px-3 font-medium transition-colors flex items-center justify-center gap-1.5 ${
                    level === "4th"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  {level === "4th" && <Check size={15} className="text-[#135e66]" />}
                  {lang === "ne" ? "४थौँ स. सब-इन्जिनियर" : "4th Asst. Sub-Eng."}
                </button>
              </div>

              {/* Exam Mode Row */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] items-start gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4a5560] pt-2">
                  {lang === "ne" ? "परीक्षा मोड" : "EXAM MODE"}
                </span>
                <button
                  type="button"
                  onClick={() => setLauncherMode("paper1-130")}
                  className={`min-h-10 rounded border px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                    launcherMode === "paper1-130"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  {level === "5th"
                    ? "Paper I · 130-Q Full Bank"
                    : "Paper I · Drawing+Tech+GK+PM"}
                </button>
                <button
                  type="button"
                  onClick={() => setLauncherMode("paper2-16")}
                  className={`min-h-10 rounded border px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                    launcherMode === "paper2-16"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  Paper II · 16 Subjective Qs
                </button>
              </div>

              {/* Secondary quick toggles for 60-Q split & Official PPSC */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] items-center gap-2">
                <span className="hidden sm:block" />
                <button
                  type="button"
                  onClick={() => setLauncherMode("paper1-60")}
                  className={`min-h-9 rounded border px-3 py-1 text-xs font-medium transition-colors ${
                    launcherMode === "paper1-60"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  5th Split (10GK+30Tech+10GK+10PM)
                </button>
                <button
                  type="button"
                  onClick={() => setLauncherMode("paper1-official")}
                  className={`min-h-9 rounded border px-3 py-1 text-xs font-medium transition-colors ${
                    launcherMode === "paper1-official"
                      ? "border-[#1c2329] bg-[#eae4d7] text-[#1c2329] font-semibold"
                      : "border-[#cfc7b8] bg-[#f3efe6] text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  Official PPSC Pattern (50 Qs)
                </button>
              </div>

              {/* Difficulty Tier Row: All / Easy / Medium / Hard */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4a5560]">
                  {lang === "ne" ? "स्तर" : "DIFFICULTY"}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(
                    [
                      { id: "all", label: "All Mix" },
                      { id: "easy", label: "Easy" },
                      { id: "medium", label: "Medium" },
                      { id: "hard", label: "Hard" },
                    ] as Array<{ id: DifficultyChoice; label: string }>
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setDifficulty(tier.id);
                        setSampleIdx(0);
                        setSelectedOpt(null);
                        setChecked(false);
                      }}
                      className={`h-9 rounded border px-2 text-xs font-semibold transition-colors ${
                        difficulty === tier.id
                          ? tier.id === "hard"
                            ? "border-[#b44323] bg-[#b44323] text-white"
                            : "border-[#135e66] bg-[#135e66] text-white"
                          : "border-[#cfc7b8] bg-[#f3efe6] text-[#1c2329] hover:bg-[#eae4d7]"
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Count & <=60s Speed Timer */}
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#4a5560]">
                  {lang === "ne" ? "प्रश्न र समय" : "Q & PACE"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Number of questions"
                    value={launcherCount}
                    onChange={(e) => setLauncherCount(Number(e.target.value))}
                    className="h-9 rounded border border-[#cfc7b8] bg-[#f3efe6] px-2 text-xs font-mono font-semibold text-[#1c2329]"
                  >
                    <option value={25}>Ask: 25 Qs</option>
                    <option value={50}>Ask: 50 Qs</option>
                    <option value={60}>Ask: 60 Qs</option>
                    <option value={100}>Ask: 100 Qs</option>
                    <option value={130}>Ask: 130 Qs</option>
                  </select>
                  <select
                    aria-label="Seconds per question"
                    value={launcherSecPerQ}
                    onChange={(e) => setLauncherSecPerQ(Number(e.target.value))}
                    className="h-9 rounded border border-[#cfc7b8] bg-[#f3efe6] px-2 text-xs font-mono font-semibold text-[#b44323]"
                  >
                    <option value={20}>20s / Q (Blitz)</option>
                    <option value={30}>30s / Q (Ultra)</option>
                    <option value={45}>45s / Q (Hard)</option>
                    <option value={60}>60s / Q (1 Min)</option>
                    <option value={0}>Untimed Per-Q</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLaunchExam}
              className="mt-5 w-full h-12 rounded bg-[#b44323] hover:bg-[#96351a] text-white font-semibold tracking-wide text-sm uppercase flex items-center justify-center gap-2 transition-colors"
            >
              <span>
                {lang === "ne" ? "अभ्यास सुरु गर्नुहोस्" : "START PRACTICE"}
              </span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Right Column: Live Sample Tick Question Card */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e0d9ca]">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#4a5560]">
                  SAMPLE TICK QUESTION ·{" "}
                  {activeSample.subjectSlug.toUpperCase()}
                </span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded border font-semibold ${getDifficultyBadgeStyle(
                      activeSample.difficulty
                    )}`}
                  >
                    {getDifficultyLabel(activeSample.difficulty, lang)}
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#eae4d7] text-[#1c2329]">
                    {activeSample.codeRef}
                  </span>
                </div>
              </div>

              <h2 className="mt-5 font-[family-name:var(--font-spectral)] text-xl sm:text-2xl font-semibold leading-snug text-[#1c2329]">
                {lang === "ne" ? activeSample.questionNe : activeSample.questionEn}
              </h2>

              <div className="mt-5 space-y-2.5">
                {(lang === "ne"
                  ? activeSample.optionsNe
                  : activeSample.optionsEn
                ).map((opt, idx) => {
                  const letter = ["A", "B", "C", "D"][idx];
                  const isSelected = selectedOpt === idx;
                  const isRight = idx === activeSample.correctIndex;

                  let styleClass =
                    "border-[#cfc7b8] bg-[#f3efe6]/60 text-[#1c2329] hover:bg-[#eae4d7]";
                  if (checked) {
                    if (isRight) {
                      styleClass =
                        "border-[#135e66] bg-[#e0eeef] text-[#1c2329] font-semibold";
                    } else if (isSelected && !isRight) {
                      styleClass =
                        "border-[#b44323] bg-[#fae8e3] text-[#1c2329]";
                    }
                  } else if (isSelected) {
                    styleClass =
                      "border-[#135e66] bg-[#e0eeef]/85 text-[#1c2329] font-medium";
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (!checked) setSelectedOpt(idx);
                      }}
                      className={`w-full text-left rounded border px-4 py-3 text-sm sm:text-[15px] flex items-center gap-3 transition-colors ${styleClass}`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 text-xs font-mono ${
                          isSelected
                            ? "border-[#135e66] bg-[#135e66] text-white"
                            : "border-[#8c8373] bg-[#faf8f3]"
                        }`}
                      >
                        {checked && isRight ? (
                          <Check size={12} />
                        ) : (
                          letter
                        )}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {showExp && (
                <div className="mt-4 rounded border border-[#cfc7b8] bg-[#eae4d7]/75 p-4 text-sm text-[#1c2329] space-y-1.5">
                  <p className="font-semibold text-[#135e66]">
                    {lang === "ne" ? "व्याख्या (Explanation):" : "To-the-Point Answer:"}
                  </p>
                  <p>
                    {sampleAiText ??
                      (lang === "ne"
                        ? activeSample.explanationNe
                        : activeSample.explanationEn)}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#e0d9ca] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={selectedOpt === null}
                  onClick={() => {
                    setChecked(true);
                    setShowExp(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-[#1c2329] bg-[#1c2329] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-45 hover:bg-[#313b44] transition-colors"
                >
                  <CheckCircle2 size={14} />
                  {lang === "ne" ? "उत्तर जाँच्नुहोस्" : "Submit Answer"}
                </button>
                <button
                  type="button"
                  onClick={handleAiSolveSample}
                  disabled={solvingSample}
                  className="inline-flex items-center gap-1.5 rounded border border-[#135e66] bg-[#e0eeef] px-3 py-2 text-xs font-semibold text-[#135e66] hover:bg-[#cfe5e7] transition-colors"
                >
                  <Bot size={14} />
                  {solvingSample ? "Solving..." : "AI Auto-Answer"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowExp((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#f3efe6] px-3.5 py-2 text-xs font-semibold text-[#1c2329] hover:bg-[#eae4d7] transition-colors"
                >
                  <FileText size={14} />
                  {showExp ? "Hide" : "Explanation"}
                </button>
              </div>
              <button
                type="button"
                onClick={nextSample}
                className="text-xs font-semibold text-[#135e66] hover:underline"
              >
                Next Sample →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE 25-SUBJECT SYLLABUS INDEX LEDGER */}
      <section className="py-10 border-b border-[#cfc7b8]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="flex items-start gap-3">
            <Compass size={26} className="text-[#1c2329] shrink-0 mt-1" />
            <div>
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl sm:text-3xl font-semibold text-[#1c2329]">
                {lang === "ne"
                  ? "सम्पूर्ण पाठ्यक्रम सूचकाङ्क (२५ विषय)"
                  : "Complete Syllabus Index (All 25 Subjects)"}
              </h2>
              <p className="text-sm text-[#4a5560] mt-1">
                {lang === "ne"
                  ? "गण्डकी र कोशी प्रदेश ५औँ र ४थौँ तहको पूर्ण अध्ययन सामग्री — सूत्र, कोड, तालिका र उदाहरणसहित।"
                  : "Self-contained reference chapters for Gandaki & Koshi 5th/4th Levels — click any subject to study without external books."}
              </p>
            </div>
          </div>
          <Link
            href="/library"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b44323] hover:underline shrink-0"
          >
            <BookOpen size={16} />
            {lang === "ne" ? "पूर्ण पुस्तकालय खोल्नुहोस्" : "Open Full Library →"}
          </Link>
        </div>

        <div className="space-y-8">
          {sectionGroups.map((group) => (
            <div key={group.titleEn}>
              <h3 className="text-xs font-mono uppercase tracking-[0.09em] text-[#4a5560] mb-3">
                {lang === "ne" ? group.titleNe : group.titleEn}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#cfc7b8] bg-[#faf8f3]">
                {group.items.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/library/${sub.slug}`}
                    className="group border-r border-b border-[#cfc7b8] p-4 hover:bg-[#eae4d7]/70 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[15px] text-[#1c2329] group-hover:text-[#b44323] transition-colors">
                          {lang === "ne" ? sub.nameNe : sub.nameEn}
                        </span>
                        <p className="mt-1 text-xs text-[#4a5560] line-clamp-2">
                          {lang === "ne" ? sub.summaryNe : sub.summaryEn}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#eae4d7] text-[#1c2329] shrink-0 tabular-nums">
                        {sub.questionCount} Qs
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-[#4a5560]">
                      <span>
                        Wt: {level === "4th" ? sub.weightage4th : sub.weightage5th}%
                      </span>
                      <span className="text-[#135e66] font-semibold group-hover:underline">
                        Study + Tick →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DUAL-MODE EXAM ARCHITECTURE & GEMINI AI INFINITE BANK */}
      <section className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 border border-[#cfc7b8] bg-[#faf8f3] p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target size={18} className="text-[#b44323]" />
            <h2 className="font-[family-name:var(--font-spectral)] text-xl sm:text-2xl font-semibold text-[#1c2329]">
              Paper I &amp; Paper II Exam Blueprints (5th &amp; 4th Level)
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#cfc7b8] font-mono text-xs uppercase text-[#4a5560]">
                  <th className="py-2.5 pr-4">Track</th>
                  <th className="py-2.5 pr-4">Structure</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0d9ca]">
                <tr>
                  <td className="py-3 pr-4 font-semibold">
                    5th Level Paper I (130-Q Full)
                  </td>
                  <td className="py-3 pr-4 text-[#4a5560]">
                    130 Objective/Tick Qs covering Technical + GK + Yojana + PM
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/mock-exams?blueprint=5th-custom-130-bank"
                      className="font-semibold text-[#135e66] hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">
                    5th Level Paper I (60-Q Split)
                  </td>
                  <td className="py-3 pr-4 text-[#4a5560]">
                    10 GK + 30 Subjective-Domain Tech + 10 GK/Current + 10 PM
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/mock-exams?blueprint=5th-custom-60-split"
                      className="font-semibold text-[#135e66] hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">
                    4th Level Paper I Blueprint
                  </td>
                  <td className="py-3 pr-4 text-[#4a5560]">
                    Drawing + Technical Core + 10 GK + 10 Public Management
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/mock-exams?blueprint=4th-custom-blueprint"
                      className="font-semibold text-[#135e66] hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">
                    5th &amp; 4th Official PPSC
                  </td>
                  <td className="py-3 pr-4 text-[#4a5560]">
                    Gandaki &amp; Koshi 50-Q / 100-Mark (45 min · 20% negative)
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/mock-exams?blueprint=5th-official-gandaki"
                      className="font-semibold text-[#135e66] hover:underline"
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">
                    Paper II Subjective (5th &amp; 4th)
                  </td>
                  <td className="py-3 pr-4 text-[#4a5560]">
                    16 Questions for 5th Level &amp; 16 Questions for 4th Level
                    + AI Grader
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href="/paper-two"
                      className="font-semibold text-[#b44323] hover:underline"
                    >
                      Practice →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Gemini Infinite Workflow & Neon Status */}
        <div className="lg:col-span-5 border border-[#cfc7b8] bg-[#eae4d7]/70 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-[#b44323]" />
              <h2 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
                Zero-Shortage Gemini AI Workflow
              </h2>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#faf8f3] border border-[#cfc7b8]">
              {stats.dbBackend === "neon" ? "Neon Postgres" : "Local PG"}
            </span>
          </div>

          <p className="text-sm text-[#4a5560]">
            Every practice bank starts with{" "}
            <strong className="text-[#1c2329] tabular-nums">
              {stats.objectiveCount}
            </strong>{" "}
            curated Objective/Tick questions and{" "}
            <strong className="text-[#1c2329] tabular-nums">
              {stats.subjectiveCount}
            </strong>{" "}
            Paper II subjective questions. Generate unlimited fresh bilingual
            questions, 16-question Paper II sets, and rubric-graded written
            evaluations saved directly to Postgres.
          </p>

          <div className="rounded border border-[#cfc7b8] bg-[#faf8f3] p-3 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
            <span>Gemini API Status</span>
            <span
              className={
                geminiConfigured
                  ? "text-[#135e66] font-semibold"
                  : "text-[#b44323] font-semibold"
              }
            >
              {geminiConfigured
                ? "LIVE (Ready to Synthesize)"
                : "Seeded Bank + Offline Rubric (Add GEMINI_API_KEY)"}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/tick-practice"
              className="inline-flex items-center gap-1.5 rounded bg-[#135e66] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0e4950] transition-colors"
            >
              Rapid Tick Drill
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/ai-studio"
              className="inline-flex items-center gap-1.5 rounded border border-[#1c2329] bg-[#faf8f3] px-4 py-2.5 text-sm font-semibold text-[#1c2329] hover:bg-[#eae4d7] transition-colors"
            >
              Open Gemini AI Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
