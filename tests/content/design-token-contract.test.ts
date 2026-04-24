import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const globalsCssPath = resolve(process.cwd(), "app/globals.css");
const globalsCss = readFileSync(globalsCssPath, "utf8");

const requiredTokenVars = [
  "--portal-color-brand-primary",
  "--portal-radius-base",
  "--portal-motion-enter-ms",
];

for (const tokenVar of requiredTokenVars) {
  assert.equal(
    globalsCss.includes(tokenVar),
    true,
    `Expected app/globals.css to define ${tokenVar}`,
  );
}
