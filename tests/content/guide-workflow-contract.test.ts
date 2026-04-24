import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

const requiredDocs = [
  "docs/page-map.md",
  "docs/design-tokens.md",
  "docs/component-inventory.md",
  "docs/motion-spec.md",
  "docs/text-lock.md",
  "docs/unknowns.md",
];

for (const relativePath of requiredDocs) {
  assert.equal(
    existsSync(resolve(root, relativePath)),
    true,
    `Expected ${relativePath} to exist`,
  );
}

assert.equal(
  existsSync(resolve(root, "tests/visual/home.spec.ts")),
  true,
  "Expected tests/visual/home.spec.ts to exist",
);

const agentsSource = readFileSync(resolve(root, "AGENTS.md"), "utf8");
const requiredMarkers = [
  "# Project goal",
  "## Non-negotiables",
  "## Required workflow",
  "## Build order",
  "## Definition of done",
];

for (const marker of requiredMarkers) {
  assert.equal(
    agentsSource.includes(marker),
    true,
    `Expected AGENTS.md to include section: ${marker}`,
  );
}
