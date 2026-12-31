import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readSrc(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

test("All 25 required subjects and chapters are authored", () => {
  const subjectsFile = readSrc("src/data/subjects.ts");
  const requiredSlugs = [
    "survey",
    "c-material",
    "c-management",
    "building",
    "soil",
    "hydraulic",
    "rcc",
    "mos",
    "estimate",
    "highway",
    "irrigation",
    "water-supply",
    "drawing",
    "geology",
    "gk",
    "past-yojana",
    "bigyan",
    "swasthya",
    "sangh-sanstha",
    "current-affairs",
    "public-procurement",
    "bhrastachar",
    "sthaniya-budget",
    "woda-pat",
    "byabasthapan",
  ];

  const allChaptersText =
    readSrc("src/data/chapters-tech-part1.ts") +
    readSrc("src/data/chapters-tech-part2.ts") +
    readSrc("src/data/chapters-gk-pm.ts");

  for (const slug of requiredSlugs) {
    assert.ok(
      subjectsFile.includes(`slug: "${slug}"`),
      `Missing subject slug: ${slug}`
    );
    assert.ok(
      allChaptersText.includes(`subjectSlug: "${slug}"`),
      `Missing study chapter for: ${slug}`
    );
  }
});

test("Objective/Tick question bank exceeds 240 unique questions with ultra-brutal Hard bank", () => {
  const tierText = readSrc("src/data/questions-hardest-tiers.ts");
  const brutalText = readSrc("src/data/questions-brutal-hard.ts");
  const qText =
    readSrc("src/data/questions-tech-1.ts") +
    readSrc("src/data/questions-tech-2.ts") +
    readSrc("src/data/questions-gk-pm.ts") +
    readSrc("src/data/questions-extra.ts") +
    tierText +
    brutalText;

  const matches = qText.match(/questionEn:\s*"/g) ?? [];
  const neMatches = qText.match(/questionNe:\s*"/g) ?? [];
  assert.ok(
    matches.length >= 240,
    `Expected >= 240 objective questions, found ${matches.length}`
  );
  assert.equal(
    matches.length,
    neMatches.length,
    "Every objective question must have a Nepali translation"
  );

  const easyTier = tierText.match(/difficulty:\s*"easy"/g) ?? [];
  const medTier = tierText.match(/difficulty:\s*"medium"/g) ?? [];
  const hardTier =
    (tierText + brutalText).match(/difficulty:\s*"hard"/g) ?? [];
  assert.ok(easyTier.length >= 10, `Expected >=10 hardest easy Qs, got ${easyTier.length}`);
  assert.ok(medTier.length >= 10, `Expected >=10 hardest medium Qs, got ${medTier.length}`);
  assert.ok(hardTier.length >= 60, `Expected >=60 pure theoretical brutal hard Qs, got ${hardTier.length}`);
  assert.ok(
    !brutalText.includes("Calculate ") && !brutalText.includes("tan 6°"),
    "questions-brutal-hard.ts must remain purely theoretical with zero numerical arithmetic"
  );
  assert.ok(
    fs.existsSync(path.join(ROOT, "src/lib/shuffle-options.ts")),
    "src/lib/shuffle-options.ts option balancer must exist"
  );
  assert.ok(
    brutalText.includes("shuffleQuestionBatch"),
    "questions-brutal-hard.ts must randomize A/B/C/D options via shuffleQuestionBatch"
  );
  assert.ok(
    fs.existsSync(path.join(ROOT, "src/lib/difficulty.ts")),
    "src/lib/difficulty.ts must exist"
  );
});

test("Paper II Subjective bank contains 16 questions for 5th Level and 16 for 4th Level", () => {
  const subjText = readSrc("src/data/questions-subjective.ts");
  const fifthMatches = subjText.match(/level:\s*"5th",/g) ?? [];
  const fourthMatches = subjText.match(/level:\s*"4th",/g) ?? [];
  assert.equal(fifthMatches.length, 16, "Expected 16 Paper II 5th Level Qs");
  assert.equal(fourthMatches.length, 16, "Expected 16 Paper II 4th Level Qs");
});

test("Exam blueprints include 130-Q, 60-Q split, 4th Level Drawing+10GK+10PM, and Paper II 16-Q sets", () => {
  const bpText = readSrc("src/data/blueprints.ts");
  for (const slug of [
    "5th-custom-130-bank",
    "5th-custom-60-split",
    "5th-official-gandaki",
    "5th-official-koshi",
    "4th-custom-blueprint",
    "4th-official-ppsc",
    "5th-paper2-16q",
    "4th-paper2-16q",
  ]) {
    assert.ok(bpText.includes(`slug: "${slug}"`), `Missing blueprint ${slug}`);
  }
});
