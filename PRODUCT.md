# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Neon Serverless PostgreSQL (`@neondatabase/serverless` + `drizzle-orm`), Google Gemini API (`@google/genai`), hosted on Vercel, source on GitHub.

## Users

Aspiring **5th Level Sub-Civil Engineers (सब-इन्जिनियर - पाँचौँ तह)** and **4th Level Assistant Sub-Civil Engineers (सहायक सब-इन्जिनियर - चौथो तह)** preparing for **Gandaki Province Public Service Commission (प्रदेश लोक सेवा आयोग, गण्डकी प्रदेश)** and **Koshi Province Public Service Commission (प्रदेश लोक सेवा आयोग, कोशी प्रदेश)** examinations. Studying on laptops and phones at home, hostels, and coaching desks, often late at night or between site work, wanting one self-contained platform that eliminates the need for scattered guidebooks.

## Product Purpose

Deliver a complete, bilingual (English + नेपाली Devanagari) examination library, practice studio, and AI-assisted preparation system covering every technical Civil Engineering subject, Engineering Drawing, Geology, General Knowledge, Periodic Plans, Science & Health, Organizations & Current Affairs, and Public Management topic for Gandaki and Koshi Province 4th and 5th Level Civil Engineering exams — with zero shortage of questions via a deep seeded bank + Gemini AI workflow.

## Positioning

Unlike generic quiz apps or static PDF archives, every question, revision sheet, and mock exam maps directly to the **Gandaki & Koshi PPSC 4th and 5th Level Civil Engineering syllabi** (Dual Mode: Custom Blueprint + Official PPSC Exam Patterns), pairing a curated 130+ Paper I / Tick bank and 16-question Paper II subjective sets with an on-demand Gemini AI generator and subjective rubric evaluator persisted in Neon PostgreSQL.

## Operating Context

- **Provinces & Levels:** Gandaki Province & Koshi Province | 5th Level (Sub-Civil Engineer) & 4th Level (Assistant Sub-Civil Engineer).
- **Technical & Drawing Subjects:** Survey, C. Material (Construction Material), C. Management (Construction Management), Building (Building Construction & Technology), Soil (Soil Mechanics & Foundation), Hydraulic (Fluid Mechanics & Hydraulics), RCC (Reinforced Cement Concrete), MOS (Mechanics of Structures / Strength of Materials), Estimate (Estimating, Costing & Valuation), Highway (Transportation & Highway Engineering), Irrigation (Irrigation & Drainage), Water Supply (Water Supply & Sanitary Engineering), Drawing (Engineering Drawing & Drafting — highlighted for 4th Level), Geology (Engineering Geology).
- **GK & General Awareness:** GK (Nepal & Provincial Geography, History, Constitution), Past Yojana (Periodic / Five-Year Plans & 16th Plan), Bigyan (Applied Science), Swasthya (Public Health & Sanitation), Sangh Sanstha (National/International Organizations & Institutions), Current Affairs (National, Provincial & Engineering Current Affairs).
- **Public Management (PM):** Public Procurement (सार्वजनिक खरिद ऐन/नियमावली), Bhrastachar (अख्तियार र भ्रष्टाचार निवारण), Sthaniya Budget (स्थानीय सरकार सञ्चालन, योजना र बजेट), Woda Pat (नागरिक वडापत्र / Citizen Charter), Byabasthapan (कार्यालय र सार्वजनिक व्यवस्थापन).
- **Exam Modes (Dual Mode):**
  - **Custom Blueprint Mode:** 5th Level Paper I (130+ seeded bank & 60-Q / 130-Q practice sets including 10 GK + 30 Technical/Subjective-topic + 10 GK/Current Affairs + 10 PM; plus full 130-Q marathon mode), 4th Level Paper I (Drawing + 10 GK + 10 PM + Technical), and Paper II Subjective (16-question sets for 5th Level and 16-question sets for 4th Level).
  - **Official PPSC Pattern Mode:** Gandaki & Koshi Province PPSC Paper I (Objective/Tick with negative marking toggle) and Paper II (Subjective Written 5-mark & 10-mark structure).
- **Practice & Library Formats:** Complete Chapter Library (eliminating external books: formulas, IS/NBC/NS codes, tables, quick revision sheets, worked numericals), Tick Questions (one-tap rapid tick drill), Full Objective Practice, Subjective Written Workspace (with Gemini AI grading & model answers), and Infinite Gemini Question Generator saved to Neon.

## Capabilities and Constraints

- **Database:** Neon Serverless PostgreSQL (`DATABASE_URL`) via Drizzle ORM, with automatic local fallback/PGlite support in tests/offline dev and clean schema push/seed scripts.
- **AI Workflow:** Server-side `@google/genai` integration (`GEMINI_API_KEY`) for infinite MCQ/Tick generation, Paper II 16-question subjective paper synthesis, subjective answer evaluation with rubric scoring, and bilingual syllabus explanation. Never exposes API keys to the client; degrades gracefully with rich deterministic local bank & rubric evaluation when `GEMINI_API_KEY` is absent.
- **Language:** Bilingual English + नेपाली (Devanagari) toggle across library, tick questions, GK, Public Management, and Paper II subjective answers.
- **Deployment Target:** Vercel hosting + GitHub repository (`vampire3am`). Note: `api.vercel.com` was unreachable from the build environment network, so the repository is prepared for zero-config Vercel + Neon deployment and pushed to GitHub.

## Evidence on Hand

- Official PPSC structure knowledge for Gandaki & Koshi Civil 4th/5th levels (technical codes: NBC, NS, DoR specs, Public Procurement Act 2063 / Rules 2064, Local Government Operation Act 2074, 15th/16th Periodic Plans).
- Curated multi-subject Civil Engineering, GK, and Public Management question bank and comprehensive revision library authored directly in `src/data/` and seeded into Neon.

## Product Principles

1. **Zero-Book Completeness:** Every subject includes formulas, standard specifications, comparison tables, definitions, and worked examples so a student can study before testing without external books.
2. **Exam-Faithful Precision:** Clearly separate Gandaki vs. Koshi, 5th vs. 4th Level, Paper I (Tick/Objective) vs. Paper II (Subjective), and Custom Blueprint vs. Official PPSC modes, with honest source tags (`Curated Reference`, `PPSC Pattern`, `AI Generated`).
3. **Never Run Out of Questions:** Seeded core bank (130+ Paper I / Tick questions + full 16-question Paper II sets across levels & provinces) seamlessly backed by Gemini AI generation stored in Neon for growing community practice.
4. **Bilingual Clarity:** Technical civil terms stay crisp in English alongside authentic Nepali Devanagari terminology for Lok Sewa GK and Public Management.
5. **Distraction-Free Focus:** Built for long study sessions with clear typography, keyboard/tap ergonomics, tabular exam timers, and instant formula/code lookup.

## Accessibility & Inclusion

- WCAG AA contrast, full keyboard navigation for Tick/MCQ drills (`1-4` keys, arrow navigation, `Enter` submit), readable Devanagari + Latin font pairing (`Noto Sans Devanagari` + crisp Latin body/display), and responsive layouts for mobile and desktop.
