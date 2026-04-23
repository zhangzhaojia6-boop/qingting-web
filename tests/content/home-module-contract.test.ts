import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("app/(marketing)/page.tsx", "utf8");

assert.equal(
  source.includes("InfoArchitectureBoard"),
  true,
  "Expected home page to render InfoArchitectureBoard for module 02",
);

assert.equal(
  source.includes("ConversionFunnelBoard"),
  true,
  "Expected home page to render ConversionFunnelBoard for module 03",
);
