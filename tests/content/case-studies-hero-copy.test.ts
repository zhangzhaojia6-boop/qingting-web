import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "app/(marketing)/case-studies/page.tsx"), "utf8");

assert.equal(
  source.includes("07 案例页"),
  true,
  "Expected case-studies page hero eyebrow to use Chinese board label from reference",
);

assert.equal(
  source.includes("referenceModule"),
  false,
  "Expected case-studies page to avoid embedding a miniature reference board in the hero",
);
