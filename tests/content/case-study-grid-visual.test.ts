import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "components/sections/case-study-grid.tsx"), "utf8");

assert.equal(
  source.includes("coverImage"),
  true,
  "Expected case study cards to render local cover imagery",
);

assert.equal(
  source.includes("case-card__metrics"),
  true,
  "Expected case study cards to render compact result metrics",
);

assert.equal(
  source.includes("case-card__link"),
  true,
  "Expected case study cards to use a compact clickable-card affordance",
);

assert.equal(
  source.includes("case-study-board__more"),
  true,
  "Expected case study grid to render one shared CTA below the cards",
);
