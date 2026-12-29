"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Search, Printer } from "lucide-react";
import { useAppPrefs } from "./AppContext";

interface SubjectRow {
  id: number;
  slug: string;
  nameEn: string;
  nameNe: string;
  category: string;
  levels: string[];
  weightage5th: number;
  weightage4th: number;
  summaryEn: string;
  summaryNe: string;
  questionCount: number;
}

const CATEGORIES = [
  { id: "all", en: "All 25 Subjects", ne: "सबै २५ विषय" },
  { id: "technical", en: "Technical Civil (12)", ne: "प्राविधिक सिभिल (१२)" },
  { id: "drawing_geology", en: "Drawing & Geology (2)", ne: "ड्रइङ र भूगर्भ (२)" },
  { id: "gk_current", en: "GK, Yojana & Science (6)", ne: "सामान्य ज्ञान र योजना (६)" },
  { id: "public_management", en: "Public Management (5)", ne: "सार्वजनिक व्यवस्थापन (५)" },
];

export function LibraryIndexClient({ subjects }: { subjects: SubjectRow[] }) {
  const { level, lang } = useAppPrefs();
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjects.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (!q) return true;
      return (
        s.nameEn.toLowerCase().includes(q) ||
        s.nameNe.toLowerCase().includes(q) ||
        s.summaryEn.toLowerCase().includes(q) ||
        s.summaryNe.toLowerCase().includes(q)
      );
    });
  }, [subjects, cat, query]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#cfc7b8]">
        <div>
          <h1 className="font-[family-name:var(--font-spectral)] text-3xl sm:text-4xl font-semibold text-[#1c2329]">
            {lang === "ne"
              ? "सम्पूर्ण सिभिल लोक सेवा पुस्तकालय"
              : "Complete Civil Engineering & PSC Study Library"}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#4a5560] max-w-[66ch]">
            {lang === "ne"
              ? "बाहिरी किताब नचाहिने गरी तयार पारिएको पूर्ण अध्ययन सामग्री: सूत्र, IS/NBC/NRS कोड, तुलनात्मक तालिका, उदाहरण र परीक्षा टिप्स।"
              : "Zero-book study library for Gandaki & Koshi 5th Level Sub-Civil Engineer and 4th Level Assistant Sub-Civil Engineer — formulas, IS/NBC/DoR codes, Nepal Acts, worked numericals, and instant drills."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded border border-[#cfc7b8] bg-[#faf8f3] px-4 py-2 text-xs font-semibold text-[#1c2329] hover:bg-[#eae4d7] self-start"
        >
          <Printer size={15} />
          Print Syllabus Index
        </button>
      </div>

      {/* Filters & Search */}
      <div className="no-print py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#cfc7b8]">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors border ${
                cat === c.id
                  ? "border-[#135e66] bg-[#135e66] text-white"
                  : "border-[#cfc7b8] bg-[#faf8f3] text-[#1c2329] hover:bg-[#eae4d7]"
              }`}
            >
              {lang === "ne" ? c.ne : c.en}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:w-80">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a5560]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "ne"
                ? "विषय वा कोड खोज्नुहोस्..."
                : "Search Survey, NBC 205, Kharid, RCC..."
            }
            className="w-full rounded border border-[#cfc7b8] bg-[#faf8f3] pl-9 pr-3 py-2 text-sm text-[#1c2329] placeholder:text-[#68737e]"
          />
        </label>
      </div>

      {/* Ruled Ledger Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((sub) => (
          <Link
            key={sub.slug}
            href={`/library/${sub.slug}`}
            className="group rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-5 hover:border-[#135e66] hover:bg-[#eae4d7]/50 transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#135e66] font-semibold">
                  {sub.category.replace("_", " ")}
                </span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#eae4d7] text-[#1c2329] tabular-nums">
                  {sub.questionCount} Tick Qs
                </span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-spectral)] text-xl font-semibold text-[#1c2329] group-hover:text-[#b44323] transition-colors">
                {lang === "ne" ? sub.nameNe : sub.nameEn}
              </h2>
              <p className="mt-2 text-sm text-[#4a5560]">
                {lang === "ne" ? sub.summaryNe : sub.summaryEn}
              </p>
            </div>

            <div className="pt-3 border-t border-[#e0d9ca] flex items-center justify-between text-xs font-mono text-[#4a5560]">
              <span>
                {level === "4th"
                  ? `4th Wt: ${sub.weightage4th}%`
                  : `5th Wt: ${sub.weightage5th}%`}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#135e66]">
                <BookOpen size={13} />
                Read Chapter →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
