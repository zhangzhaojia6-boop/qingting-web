import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const homeSource = readFileSync(resolve(root, "app/(marketing)/page.tsx"), "utf8");
const heroVisualSource = readFileSync(resolve(root, "components/sections/hero-flow-visual.tsx"), "utf8");

assert.equal(
  homeSource.includes("heroModule"),
  true,
  "Expected homepage to keep module-01 hero mapping",
);

assert.equal(
  homeSource.includes("InfoArchitectureBoard"),
  true,
  "Expected homepage to render module-02 information architecture board",
);

assert.equal(
  homeSource.includes("ConversionFunnelBoard"),
  true,
  "Expected homepage to render module-03 conversion funnel board",
);

assert.equal(
  homeSource.includes("responsiveModule"),
  true,
  "Expected homepage to keep module-04 responsive-preview mapping",
);

assert.equal(
  homeSource.includes('const heroTitle = "制造业 AI 自动化门户"'),
  true,
  "Expected homepage hero title to match reference artboard 01",
);

assert.equal(
  homeSource.includes('const heroSubtitle = "让工厂运营更智能，更高效，更可控"'),
  true,
  "Expected homepage hero subtitle to match reference artboard 01",
);

assert.equal(
  heroVisualSource.includes('src="/reference/artboards/01.png"'),
  true,
  "Expected homepage hero visual to use artboard 01 as the source of truth",
);

assert.equal(
  heroVisualSource.includes("hero-flow__reference-image"),
  true,
  "Expected homepage hero visual to expose a dedicated crop class",
);
