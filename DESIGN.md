---
name: Gandaki & Koshi Civil PSC Monograph
description: Ashlar & Truss Folio — a dressed-limestone engineering monograph for 5th Level Sub-Civil Engineer and 4th Level Assistant Sub-Civil Engineer PSC preparation.
colors:
  ground: "#f3efe6"
  surface: "#faf8f3"
  mortar: "#eae4d7"
  ink: "#1c2329"
  quiet: "#4a5560"
  rule: "#cfc7b8"
  rust: "#b44323"
  teal: "#135e66"
typography:
  display:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "clamp(36px, 3.6vw, 50px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Work Sans, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "15px"
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
---

# Design System: Gandaki & Koshi Civil PSC Monograph

## Overview

**Creative North Star: "Ashlar & Truss Folio"**

Grounded in the physical infrastructure of Gandaki and Koshi Provinces — dressed limestone masonry, drafted bridge truss elevations, and PWD specification sheets. Rather than a generic EdTech SaaS card grid, the opening viewport behaves as a live engineering title sheet with an interactive Exam Launcher and a working Sample Tick Question immediately above the 25-subject syllabus ledger.

## Colors

- **Ground (`#f3efe6`)**: Warm dressed-limestone rag paper across the viewport.
- **Surface (`#faf8f3`) & Mortar (`#eae4d7`)**: Subtle tonal elevation for exam sheets, formula cards, and explanation panels without heavy drop shadows.
- **Basalt Ink (`#1c2329`) & Quiet (`#4a5560`)**: High-contrast editorial typography (WCAG AA+ on limestone and mortar).
- **Truss Rust (`#b44323`)**: Primary action triggers (`START PRACTICE`, `5th/4th Level`, `Evaluate with Gemini AI`, negative marking/error states).
- **Glacial Canal Teal (`#135e66`)**: Active province selection (`Gandaki` / `Koshi`), verified correct tick answers, and study actions.
- **Mortar Rules (`#cfc7b8`)**: 1px drafted hairlines framing tables, syllabus cells, and crosshair corners.

## Typography

- **Display**: `Spectral` (600) for section titles, question statements, and monograph headers.
- **UI & Bilingual Body**: `Work Sans` paired seamlessly with `Noto Sans Devanagari` for English technical terminology and Nepali (देवनागरी) GK, Public Management, and model answers.
- **Technical Codes & Tabular Numerals**: `JetBrains Mono` with `tabular-nums` strictly for IS/NBC/NRS code badges, formulas, timers, and mark counts.

## Craft Rules

- No gradient text, no eyebrow kickers above headings, no one-sided colored accent bars, and no emoji stand-ins for icons.
- Interactive states use full borders, surface tints, and explicit icons (`CheckCircle2`, `XCircle`, `Flag`) so color is never the sole signal.
