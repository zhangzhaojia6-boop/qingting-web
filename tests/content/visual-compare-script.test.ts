import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "scripts/visual-compare.ps1"), "utf8");

assert.equal(
  source.includes("cropDesktopHeight"),
  true,
  "Expected visual compare script to crop desktop module screenshots",
);

assert.equal(
  source.includes("cropTabletHeight"),
  true,
  "Expected visual compare script to crop tablet module screenshots",
);

assert.equal(
  source.includes("cropMobileHeight"),
  true,
  "Expected visual compare script to crop mobile module screenshots",
);
