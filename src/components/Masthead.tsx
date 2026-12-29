"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAppPrefs } from "./AppContext";

const NAV_ITEMS = [
  { href: "/library", en: "Library", ne: "पुस्तकालय" },
  { href: "/tick-practice", en: "Tick Practice", ne: "टिक अभ्यास" },
  { href: "/mock-exams", en: "Paper I & II Mock", ne: "प्रथम र द्वितीय पत्र" },
  { href: "/paper-two", en: "Subjective Studio", ne: "लिखित अभ्यास" },
  { href: "/ai-studio", en: "Gemini AI", ne: "जेमिनी AI" },
];

export function Masthead() {
  const pathname = usePathname();
  const {
    province,
    setProvince,
    level,
    setLevel,
    lang,
    setLang,
    difficulty,
    setDifficulty,
  } = useAppPrefs();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#cfc7b8] bg-[#f3efe6]/95 backdrop-blur-md">
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Subtle drafted Warren truss elevation watermark behind masthead */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 72"
          className="pointer-events-none absolute left-1/2 top-0 hidden h-[72px] w-[520px] -translate-x-1/2 text-[#b8b0a0]/45 lg:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M16 64 H624 M64 20 H576 M16 64 L64 20 L128 64 L192 20 L256 64 L320 20 L384 64 L448 20 L512 64 L576 20 L624 64" />
          <path d="M64 20 V64 M192 20 V64 M320 20 V64 M448 20 V64 M576 20 V64" strokeDasharray="3 3" />
        </svg>

        <div className="relative flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 text-[#1c2329] hover:text-[#b44323] transition-colors"
          >
            {/* Drafted truss emblem */}
            <svg
              width="34"
              height="26"
              viewBox="0 0 34 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="shrink-0 text-[#1c2329]"
              aria-hidden="true"
            >
              <path d="M2 22 H32 M7 6 H27 M2 22 L7 6 L13 22 L17 6 L21 22 L27 6 L32 22" />
              <line x1="17" y1="6" x2="17" y2="22" stroke="#b44323" />
            </svg>
            <span className="leading-tight">
              <span className="block text-[13px] font-bold tracking-[0.06em] uppercase">
                GANDAKI · KOSHI
              </span>
              <span className="block text-[12px] font-semibold text-[#4a5560]">
                CIVIL PSC MONOGRAPH
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#1c2329] text-[#f3efe6]"
                      : "text-[#1c2329] hover:bg-[#eae4d7]"
                  }`}
                >
                  {lang === "ne" ? item.ne : item.en}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {/* Province Pill */}
            <div
              role="group"
              aria-label="Province selector"
              className="inline-flex rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setProvince("gandaki")}
                className={`px-2.5 py-1 rounded transition-colors ${
                  province === "gandaki"
                    ? "bg-[#135e66] text-white"
                    : "text-[#4a5560] hover:text-[#1c2329]"
                }`}
              >
                {lang === "ne" ? "गण्डकी" : "Gandaki"}
              </button>
              <button
                type="button"
                onClick={() => setProvince("koshi")}
                className={`px-2.5 py-1 rounded transition-colors ${
                  province === "koshi"
                    ? "bg-[#135e66] text-white"
                    : "text-[#4a5560] hover:text-[#1c2329]"
                }`}
              >
                {lang === "ne" ? "कोशी" : "Koshi"}
              </button>
            </div>

            {/* Level Pill */}
            <div
              role="group"
              aria-label="Level selector"
              className="inline-flex rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLevel("5th")}
                className={`px-2 py-1 rounded transition-colors ${
                  level === "5th"
                    ? "bg-[#b44323] text-white"
                    : "text-[#4a5560] hover:text-[#1c2329]"
                }`}
              >
                5th
              </button>
              <button
                type="button"
                onClick={() => setLevel("4th")}
                className={`px-2 py-1 rounded transition-colors ${
                  level === "4th"
                    ? "bg-[#b44323] text-white"
                    : "text-[#4a5560] hover:text-[#1c2329]"
                }`}
              >
                4th
              </button>
            </div>

            {/* Global Difficulty Tier Pill */}
            <div
              role="group"
              aria-label="Difficulty selector"
              className="hidden xl:inline-flex rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-0.5 text-[11px] font-semibold"
            >
              {(["all", "easy", "medium", "hard"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setDifficulty(tier)}
                  className={`px-2 py-1 rounded capitalize transition-colors ${
                    difficulty === tier
                      ? "bg-[#1c2329] text-white"
                      : "text-[#4a5560] hover:text-[#1c2329]"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ne" : "en")}
              className="rounded-md border border-[#cfc7b8] bg-[#faf8f3] px-2.5 py-1.5 text-xs font-semibold text-[#1c2329] hover:bg-[#eae4d7] transition-colors"
              title="Toggle English / Nepali Devanagari"
            >
              {lang === "en" ? "EN | नेपाली" : "नेपाली | EN"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(!drawerOpen)}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            className="lg:hidden rounded-md border border-[#cfc7b8] bg-[#faf8f3] p-2 text-[#1c2329]"
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="lg:hidden border-t border-[#cfc7b8] py-4 space-y-4">
            <nav aria-label="Mobile" className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-semibold ${
                      active
                        ? "bg-[#1c2329] text-[#f3efe6]"
                        : "text-[#1c2329] hover:bg-[#eae4d7]"
                    }`}
                  >
                    {lang === "ne" ? item.ne : item.en}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#cfc7b8]">
              <button
                type="button"
                onClick={() =>
                  setProvince(province === "gandaki" ? "koshi" : "gandaki")
                }
                className="px-3 py-1.5 rounded bg-[#135e66] text-white text-xs font-semibold"
              >
                Province: {province === "gandaki" ? "Gandaki" : "Koshi"}
              </button>
              <button
                type="button"
                onClick={() => setLevel(level === "5th" ? "4th" : "5th")}
                className="px-3 py-1.5 rounded bg-[#b44323] text-white text-xs font-semibold"
              >
                Level: {level}
              </button>
              <button
                type="button"
                onClick={() => {
                  const order = ["all", "easy", "medium", "hard"] as const;
                  const next = order[(order.indexOf(difficulty) + 1) % 4];
                  setDifficulty(next);
                }}
                className="px-3 py-1.5 rounded bg-[#1c2329] text-white text-xs font-semibold capitalize"
              >
                Tier: {difficulty}
              </button>
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "ne" : "en")}
                className="px-3 py-1.5 rounded border border-[#cfc7b8] bg-[#faf8f3] text-xs font-semibold"
              >
                {lang === "en" ? "Switch to नेपाली" : "Switch to English"}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
