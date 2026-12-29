"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Printer,
  Sparkles,
} from "lucide-react";
import { useAppPrefs } from "./AppContext";
import {
  getDifficultyBadgeStyle,
  getDifficultyLabel,
  normalizeDifficulty,
} from "@/lib/difficulty";
import { EngineeringDiagrams } from "./EngineeringDiagrams";
import type {
  ChapterCodeRef,
  ChapterComparisonTable,
  ChapterConcept,
  ChapterFormula,
  WorkedExample,
} from "@/db/schema";

interface ChapterData {
  id: number;
  subjectSlug: string;
  slug: string;
  titleEn: string;
  titleNe: string;
  overviewEn: string;
  overviewNe: string;
  keyConcepts: ChapterConcept[];
  formulas: ChapterFormula[];
  codesAndStandards: ChapterCodeRef[];
  comparisonTable: ChapterComparisonTable | null;
  workedExamples: WorkedExample[];
  examTips: string[];
}

interface SampleObj {
  id: number;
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

interface SampleSubj {
  id: number;
  level: string;
  difficulty?: string;
  marks: number;
  questionEn: string;
  questionNe: string;
  modelAnswerEn: string;
  modelAnswerNe: string;
}

export function ChapterReaderClient({
  subject,
  chapters,
  sampleQuestions,
  sampleSubjective,
}: {
  subject: {
    slug: string;
    nameEn: string;
    nameNe: string;
    category: string;
    weightage5th: number;
    weightage4th: number;
  };
  chapters: ChapterData[];
  sampleQuestions: SampleObj[];
  sampleSubjective: SampleSubj[];
}) {
  const {
    province,
    level,
    lang,
    difficulty: tierFilter,
    setDifficulty: setTierFilter,
  } = useAppPrefs();
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [revealedSubj, setRevealedSubj] = useState<Record<number, boolean>>({});

  const filteredSampleQuestions =
    tierFilter === "all"
      ? sampleQuestions
      : sampleQuestions.filter(
          (q) => normalizeDifficulty(q.difficulty) === tierFilter
        );

  // Quick Gemini Tutor inside chapter
  const [tutorQuery, setTutorQuery] = useState("");
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorResp, setTutorResp] = useState<{
    titleEn: string;
    titleNe: string;
    explanationEn: string;
    explanationNe: string;
    keyFormulasOrClauses: string[];
    examTip: string;
    usedGemini: boolean;
  } | null>(null);

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorQuery.trim()) return;
    setTutorLoading(true);
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: tutorQuery,
          subjectName: subject.nameEn,
          subjectSlug: subject.slug,
          level,
          province,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setTutorResp(data);
      }
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#cfc7b8]">
        <Link
          href="/library"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#135e66] hover:underline"
        >
          <ArrowLeft size={15} />
          Back to All 25 Subjects
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href={`/tick-practice?subject=${subject.slug}`}
            className="rounded bg-[#b44323] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#96351a]"
          >
            Practice {subject.nameEn} Tick Qs →
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded border border-[#cfc7b8] bg-[#faf8f3] px-3 py-1.5 text-xs font-semibold"
          >
            <Printer size={14} />
            Print Notes
          </button>
        </div>
      </div>

      {chapters.map((ch) => (
        <article key={ch.id} className="mt-6 space-y-8">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#4a5560]">
              <span className="uppercase">{subject.category.replace("_", " ")}</span>
              <span>·</span>
              <span>5th Wt: {subject.weightage5th}%</span>
              <span>·</span>
              <span>4th Wt: {subject.weightage4th}%</span>
            </div>
            <h1 className="mt-2 font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
              {lang === "ne" ? ch.titleNe : ch.titleEn}
            </h1>
            <p className="mt-3 text-base text-[#4a5560] max-w-[72ch]">
              {lang === "ne" ? ch.overviewNe : ch.overviewEn}
            </p>
          </header>

          {/* Engineering Diagrams if available */}
          <EngineeringDiagrams subjectSlug={subject.slug} />

          {/* Key Concepts */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329] pb-2 border-b border-[#cfc7b8]">
              {lang === "ne"
                ? "मुख्य अवधारणा र सिद्धान्त"
                : "Core Concepts & Field Rules"}
            </h2>
            <div className="grid gap-4">
              {ch.keyConcepts.map((kc, idx) => (
                <div
                  key={idx}
                  className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5"
                >
                  <h3 className="font-semibold text-base text-[#135e66]">
                    {lang === "ne" ? kc.headingNe : kc.headingEn}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#1c2329]">
                    {lang === "ne" ? kc.bodyNe : kc.bodyEn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Formulas Sheet */}
          {ch.formulas.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329] pb-2 border-b border-[#cfc7b8]">
                {lang === "ne" ? "मुख्य सूत्रहरू (Formula Sheet)" : "Essential Formula Sheet"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ch.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-[#cfc7b8] bg-[#eae4d7]/65 p-4"
                  >
                    <p className="text-sm font-semibold text-[#1c2329]">
                      {f.name}
                    </p>
                    <p className="mt-2 font-mono text-sm font-semibold text-[#b44323] bg-[#faf8f3] border border-[#cfc7b8] rounded px-3 py-2">
                      {f.expression}
                    </p>
                    <p className="mt-2 text-xs text-[#4a5560]">
                      <strong>Where:</strong> {f.variables}
                    </p>
                    <p className="mt-1 text-xs text-[#135e66]">{f.notes}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Codes & Standards */}
          {ch.codesAndStandards.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329] pb-2 border-b border-[#cfc7b8]">
                {lang === "ne"
                  ? "मानक कोड र ऐन-नियम (Codes & Acts)"
                  : "Standard Codes, Specs & Nepal Acts"}
              </h2>
              <div className="space-y-3">
                {ch.codesAndStandards.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded bg-[#135e66] px-2 py-0.5 text-white font-semibold">
                        {c.code}
                      </span>
                      <span className="text-[#4a5560]">{c.clause}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#1c2329]">
                      {lang === "ne" ? c.summaryNe : c.summaryEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Comparison Table */}
          {ch.comparisonTable && (
            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329] pb-2 border-b border-[#cfc7b8]">
                {ch.comparisonTable.title}
              </h2>
              <div className="overflow-x-auto rounded-md border border-[#cfc7b8] bg-[#faf8f3]">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#eae4d7] border-b border-[#cfc7b8]">
                    <tr>
                      {ch.comparisonTable.headers.map((h, idx) => (
                        <th
                          key={idx}
                          className="px-4 py-2.5 font-mono text-xs uppercase text-[#1c2329]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e0d9ca]">
                    {ch.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 ${
                              cIdx === 0 ? "font-semibold" : "text-[#4a5560]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Worked Examples */}
          {ch.workedExamples.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329] pb-2 border-b border-[#cfc7b8]">
                Worked Numerical &amp; Field Examples
              </h2>
              {ch.workedExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5 space-y-3"
                >
                  <p className="font-semibold text-sm sm:text-base text-[#1c2329]">
                    Q: {ex.question}
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-[#4a5560]">
                    {ex.solutionSteps.map((st, sIdx) => (
                      <li key={sIdx}>{st}</li>
                    ))}
                  </ol>
                  <p className="font-mono text-xs font-semibold text-[#135e66]">
                    Answer: {ex.answer}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Exam Tips */}
          {ch.examTips.length > 0 && (
            <section className="rounded-md border border-[#cfc7b8] bg-[#f6ead6]/65 p-5">
              <h2 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329] mb-2">
                High-Yield PPSC Exam Revision Pointers
              </h2>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-[#1c2329]">
                {ch.examTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </section>
          )}
        </article>
      ))}

      {/* Subject Tick Drill */}
      {sampleQuestions.length > 0 && (
        <section className="no-print mt-12 pt-8 border-t border-[#cfc7b8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329]">
              Quick Tick Drill · {subject.nameEn}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-xs font-semibold">
                {(["all", "easy", "medium", "hard"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTierFilter(t)}
                    className={`px-2.5 py-1 rounded uppercase ${
                      tierFilter === t
                        ? "bg-[#b44323] text-white"
                        : "text-[#4a5560] hover:text-[#1c2329]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <Link
                href={`/tick-practice?subject=${subject.slug}${tierFilter !== "all" ? `&difficulty=${tierFilter}` : ""}`}
                className="text-sm font-semibold text-[#b44323] hover:underline"
              >
                Open Full Tick Mode →
              </Link>
            </div>
          </div>
          {filteredSampleQuestions.length === 0 ? (
            <div className="rounded border border-[#cfc7b8] bg-[#faf8f3] p-4 text-xs text-[#4a5560] flex items-center justify-between gap-2">
              <span>
                No seeded sample questions match &ldquo;{tierFilter.toUpperCase()}&rdquo; in this chapter preview — open Full Tick Mode to generate unlimited {tierFilter.toUpperCase()} questions with Gemini AI.
              </span>
              <button
                type="button"
                onClick={() => setTierFilter("all")}
                className="rounded border border-[#cfc7b8] bg-[#f3efe6] px-2.5 py-1 font-semibold text-[#1c2329] shrink-0"
              >
                Show All Tiers
              </button>
            </div>
          ) : null}
          <div className="space-y-4">
            {filteredSampleQuestions.map((q, qIdx) => {
              const picked = selectedAnswers[q.id];
              const answered = picked !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#4a5560] mb-2">
                    <div className="flex items-center gap-2">
                      <span>Q.{qIdx + 1}</span>
                      {q.difficulty && (
                        <span
                          className={`rounded border px-2 py-0.5 font-semibold ${getDifficultyBadgeStyle(q.difficulty)}`}
                        >
                          {getDifficultyLabel(q.difficulty, lang)}
                        </span>
                      )}
                    </div>
                    <span>{q.codeRef}</span>
                  </div>
                  <p className="font-medium text-base text-[#1c2329]">
                    {lang === "ne" ? q.questionNe : q.questionEn}
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(lang === "ne" ? q.optionsNe : q.optionsEn).map(
                      (opt, oIdx) => {
                        const isCorrect = oIdx === q.correctIndex;
                        const isPicked = picked === oIdx;
                        let cls =
                          "border-[#cfc7b8] bg-[#f3efe6]/70 hover:bg-[#eae4d7]";
                        if (answered) {
                          if (isCorrect) {
                            cls =
                              "border-[#135e66] bg-[#e0eeef] font-semibold";
                          } else if (isPicked) {
                            cls = "border-[#b44323] bg-[#fae8e3]";
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [q.id]: oIdx,
                              }))
                            }
                            className={`text-left rounded border px-3 py-2 text-sm flex items-center gap-2 transition-colors ${cls}`}
                          >
                            {answered && isCorrect && (
                              <Check size={14} className="text-[#135e66]" />
                            )}
                            <span>{opt}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                  {answered && (
                    <p className="mt-3 text-xs sm:text-sm text-[#135e66] bg-[#eae4d7]/70 rounded p-3">
                      <CheckCircle2
                        size={14}
                        className="inline mr-1.5 -mt-0.5"
                      />
                      {lang === "ne" ? q.explanationNe : q.explanationEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Subjective Paper II Questions */}
      {sampleSubjective.length > 0 && (
        <section className="no-print mt-12 pt-8 border-t border-[#cfc7b8] space-y-4">
          <h2 className="font-[family-name:var(--font-spectral)] text-2xl font-semibold text-[#1c2329]">
            Paper II Subjective Practice · {subject.nameEn}
          </h2>
          {sampleSubjective.map((sq) => (
            <div
              key={sq.id}
              className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#4a5560]">
                <div className="flex items-center gap-2">
                  <span>
                    {sq.level.toUpperCase()} LEVEL · PAPER II
                  </span>
                  {sq.difficulty && (
                    <span
                      className={`rounded border px-2 py-0.5 font-semibold ${getDifficultyBadgeStyle(sq.difficulty)}`}
                    >
                      {getDifficultyLabel(sq.difficulty, lang)}
                    </span>
                  )}
                </div>
                <span className="font-semibold text-[#b44323]">
                  [{sq.marks} Marks]
                </span>
              </div>
              <p className="font-medium text-base text-[#1c2329]">
                {lang === "ne" ? sq.questionNe : sq.questionEn}
              </p>
              <button
                type="button"
                onClick={() =>
                  setRevealedSubj((prev) => ({
                    ...prev,
                    [sq.id]: !prev[sq.id],
                  }))
                }
                className="text-xs font-semibold text-[#135e66] hover:underline"
              >
                {revealedSubj[sq.id]
                  ? "Hide Model Answer"
                  : "Show Model Answer"}
              </button>
              {revealedSubj[sq.id] && (
                <div className="rounded border border-[#cfc7b8] bg-[#eae4d7]/70 p-4 text-sm whitespace-pre-line">
                  {lang === "ne" ? sq.modelAnswerNe : sq.modelAnswerEn}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Ask Gemini AI Tutor */}
      <section className="no-print mt-12 rounded-md border border-[#cfc7b8] bg-[#eae4d7]/70 p-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={18} className="text-[#b44323]" />
          <h2 className="font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329]">
            Ask Gemini AI Tutor about {subject.nameEn}
          </h2>
        </div>
        <form onSubmit={handleAskTutor} className="flex flex-col sm:flex-row gap-2 mt-3">
          <input
            type="text"
            value={tutorQuery}
            onChange={(e) => setTutorQuery(e.target.value)}
            placeholder={`Ask any ${subject.nameEn} doubt, numerical, or Nepal code question...`}
            className="flex-1 rounded border border-[#cfc7b8] bg-[#faf8f3] px-3.5 py-2 text-sm text-[#1c2329]"
          />
          <button
            type="submit"
            disabled={tutorLoading}
            className="rounded bg-[#135e66] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0e4950] disabled:opacity-50"
          >
            {tutorLoading ? "Explaining..." : "Explain Topic"}
          </button>
        </form>
        {tutorResp && (
          <div className="mt-4 rounded border border-[#cfc7b8] bg-[#faf8f3] p-4 space-y-2 text-sm">
            <p className="font-semibold text-[#1c2329]">
              {lang === "ne" ? tutorResp.titleNe : tutorResp.titleEn}
            </p>
            <p className="text-[#1c2329]">
              {lang === "ne"
                ? tutorResp.explanationNe
                : tutorResp.explanationEn}
            </p>
            {tutorResp.keyFormulasOrClauses.length > 0 && (
              <ul className="list-disc list-inside text-xs font-mono text-[#4a5560]">
                {tutorResp.keyFormulasOrClauses.map((k, i) => (
                  <li key={i}>{k}</li>
                ))}
              </ul>
            )}
            <p className="text-xs text-[#b44323] font-medium">
              Exam Tip: {tutorResp.examTip}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
