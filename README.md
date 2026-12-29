# Gandaki & Koshi Civil PSC Monograph

A comprehensive, bilingual (**English + नेपाली Devanagari**) preparation platform for **5th Level Sub-Civil Engineer (पाँचौँ तह सब-इन्जिनियर)** and **4th Level Assistant Sub-Civil Engineer (चौथो तह सहायक सब-इन्जिनियर)** examinations of **Gandaki Province** and **Koshi Province** Public Service Commissions (PPSC).

Built with **Next.js 16 (App Router, TypeScript)**, **Neon Serverless PostgreSQL (`@neondatabase/serverless` + Drizzle ORM)**, **Google Gemini API (`@google/genai`)**, and the **Ashlar & Truss Folio** visual system designed via **Impeccable**.

---

## Complete Curriculum Coverage (All 25 Subjects)

- **Core Technical Civil Engineering (12):** `Survey`, `C. Material`, `C. Management`, `Building`, `Soil`, `Hydraulic`, `RCC`, `MOS`, `Estimate`, `Highway`, `Irrigation`, `Water Supply`
- **Drawing & Geology (2):** `Drawing` (highlighted for 4th Level with authored SVG orthographic/footing diagrams), `Geology` (Himalayan tectonics MFT/MBT/MCT & landslides)
- **GK & General Awareness (6):** `GK`, `Past Yojana` (1st–15th & 16th Plan), `Bigyan`, `Swasthya`, `Sangh Sanstha`, `Current Affairs`
- **Public Management — PM (5):** `Public Procurement` (PPA 2063 / PPR 2064), `Bhrastachar` (Act 2059 / CIAA / NVC), `Sthaniya Budget` (LGOA 2074 / 7-step planning), `Woda Pat` (Good Governance Act 2064 / RTI 2064), `Byabasthapan` (Darta-Chalani, Tippani-Aadesh)

## Dual-Mode Exam & Practice Architecture

1. **Paper I & Rapid Tick Practice (`/tick-practice`, `/mock-exams`):**
   - **156+ Curated Bilingual Objective/Tick Questions** seeded out of the box (exceeding the 130-question requirement)
   - **5th Level Paper I — 130-Question Complete Set** (`5th-custom-130-bank`)
   - **5th Level Paper I — 60-Question Structured Split** (`10 GK + 30 Technical + 10 GK/Yojana/Bigyan/Current + 10 PM`)
   - **4th Level Custom Blueprint** (`Drawing + Technical Core + 10 GK + 10 Public Management`)
   - **Official Gandaki & Koshi PPSC Patterns** (50 Qs · 45 min · 20% negative marking toggle)
2. **Paper II Subjective Studio (`/paper-two`):**
   - **16 Complete Subjective Questions for 5th Level** + **16 Complete Subjective Questions for 4th Level** (including Drawing & Sketch prompts)
   - Bilingual model answers, examiner rubric checklist, and **Gemini AI Subjective Evaluator**
3. **Zero-Book Study Library (`/library`, `/library/[slug]`):**
   - Complete chapter monographs with formulas, IS/NBC/NRS/NDWQS/Nepal Act references, comparison tables, worked numericals, authored SVG drawings, print mode, and embedded Tick Drills.
4. **Zero-Shortage Gemini AI Studio (`/ai-studio`):**
   - Synthesizes unlimited new bilingual Tick MCQs and Paper II subjective sets via `@google/genai` and saves them directly to Neon PostgreSQL.

---

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

- When `DATABASE_URL` is omitted locally, the app automatically initializes an embedded local PostgreSQL instance (`PGlite` in `.local-pgdata/`) and seeds all 25 subjects, 156 objective questions, 32 Paper II questions, and 8 blueprints on first request.
- When `GEMINI_API_KEY` is omitted, curated banks and deterministic rubric checking remain functional; adding `GEMINI_API_KEY` enables live Gemini synthesis, grading, and tutoring.

---

## Production Deployment (Neon + Vercel)

1. **Neon PostgreSQL:**
   - Create a database in [Neon Console](https://console.neon.tech) (or via Vercel Marketplace Neon integration).
   - Set `DATABASE_URL` (pooled connection string) in `.env.local` and Vercel Environment Variables.
   - Push schema and seed data:
     ```bash
     npm run db:push
     npm run db:seed
     ```
2. **Google Gemini API:**
   - Set `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-2.5-flash` in Vercel Environment Variables (server-side only).
3. **Deploy to Vercel:**
   - Import the GitHub repository in [Vercel Dashboard](https://vercel.com/new) (or run `vercel --prod` from a network with Vercel API access).

---

## Verification

```bash
npm run test       # 4/4 content & blueprint tests pass
npm run typecheck  # tsc --noEmit
npm run lint       # eslint src --max-warnings=0
npm run build      # Next.js 16 production build
```
