import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

const systemPreviewSource = readFileSync(
  resolve(root, "app/(marketing)/system-preview/page.tsx"),
  "utf8",
);

assert.equal(
  systemPreviewSource.includes("DesignTokensBoard"),
  true,
  "Expected /system-preview page to include DesignTokensBoard",
);
assert.equal(
  systemPreviewSource.includes("ComponentStatesBoard"),
  true,
  "Expected /system-preview page to include ComponentStatesBoard",
);
assert.equal(
  systemPreviewSource.includes("MotionStoryboardBoard"),
  true,
  "Expected /system-preview page to include MotionStoryboardBoard",
);
assert.equal(
  systemPreviewSource.includes("ResponsiveBoard"),
  true,
  "Expected /system-preview page to include ResponsiveBoard",
);
assert.equal(
  systemPreviewSource.includes("SystemOverviewBoard"),
  true,
  "Expected /system-preview page to include SystemOverviewBoard",
);

const contactSource = readFileSync(resolve(root, "app/(marketing)/contact/page.tsx"), "utf8");
const bookSource = readFileSync(resolve(root, "app/(marketing)/book/page.tsx"), "utf8");

assert.equal(
  contactSource.includes("ContactForm"),
  true,
  "Expected /contact page to include ContactForm",
);
assert.equal(
  bookSource.includes("ContactForm"),
  true,
  "Expected /book page to include ContactForm",
);
