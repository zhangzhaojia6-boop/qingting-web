import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

const headerSource = readFileSync(
  resolve(root, "components/layout/site-header.tsx"),
  "utf8",
);
const footerSource = readFileSync(
  resolve(root, "components/layout/site-footer.tsx"),
  "utf8",
);
const buttonSource = readFileSync(
  resolve(root, "components/ui/button.tsx"),
  "utf8",
);
const metricGridSource = readFileSync(
  resolve(root, "components/sections/metric-grid.tsx"),
  "utf8",
);
const solutionGridSource = readFileSync(
  resolve(root, "components/sections/solution-grid.tsx"),
  "utf8",
);
const caseGridSource = readFileSync(
  resolve(root, "components/sections/case-study-grid.tsx"),
  "utf8",
);
const methodologySource = readFileSync(
  resolve(root, "app/(marketing)/methodology/page.tsx"),
  "utf8",
);
const homepageSource = readFileSync(
  resolve(root, "app/(marketing)/page.tsx"),
  "utf8",
);
const globalStyles = readFileSync(resolve(root, "app/globals.css"), "utf8");

assert.match(
  headerSource,
  /BrandWordmark/,
  "Expected site header to integrate the reusable brand wordmark.",
);

assert.match(
  footerSource,
  /BrandWordmark/,
  "Expected site footer to reuse the brand wordmark.",
);

assert.match(
  buttonSource,
  /button-shell/,
  "Expected buttons to use the branded button shell classes.",
);

assert.match(
  metricGridSource,
  /metric-band/,
  "Expected metric grid to use branded metric band treatment.",
);

assert.match(
  solutionGridSource,
  /solution-shell/,
  "Expected solution grid to use branded solution shell treatment.",
);

assert.match(
  caseGridSource,
  /case-shell/,
  "Expected case study grid to use branded case shell treatment.",
);

assert.match(
  homepageSource,
  /HeroFlowVisual/,
  "Expected homepage to render the new hero flow visual.",
);

assert.match(
  homepageSource,
  /BrandWordmark/,
  "Expected homepage hero to include the brand wordmark.",
);

assert.match(
  methodologySource,
  /BrandWordmark/,
  "Expected methodology page to include the brand wordmark.",
);

assert.match(
  globalStyles,
  /\.hero-flow/,
  "Expected global styles to define hero flow visual primitives.",
);

assert.match(
  globalStyles,
  /\.brand-wordmark/,
  "Expected global styles to define the brand wordmark treatment.",
);

assert.match(
  globalStyles,
  /\.brand-mark/,
  "Expected global styles to define the reusable brand mark.",
);

assert.match(
  globalStyles,
  /\.button-shell/,
  "Expected global styles to define branded button treatment.",
);

assert.match(
  globalStyles,
  /\.methodology-stage/,
  "Expected global styles to define methodology hero treatment.",
);

assert.match(
  globalStyles,
  /\.metric-band/,
  "Expected global styles to define branded metric band styling.",
);

assert.match(
  globalStyles,
  /\.solution-shell/,
  "Expected global styles to define branded solution shell styling.",
);

assert.match(
  globalStyles,
  /\.case-shell/,
  "Expected global styles to define branded case shell styling.",
);
