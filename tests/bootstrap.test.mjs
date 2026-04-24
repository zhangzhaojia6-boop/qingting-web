import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

const requiredFiles = [
  "package.json",
  "tsconfig.json",
  "next.config.ts",
  "postcss.config.mjs",
  "app/layout.tsx",
  "app/globals.css",
  "app/(marketing)/layout.tsx",
  "app/(marketing)/page.tsx",
  "README.md",
  ".env.example",
  "vercel.json",
];

for (const relativePath of requiredFiles) {
  assert.equal(
    existsSync(resolve(root, relativePath)),
    true,
    `Expected scaffold file to exist: ${relativePath}`,
  );
}
