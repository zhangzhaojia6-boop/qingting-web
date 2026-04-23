import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { targetBoardImagePath, targetBoardSha256 } from "../../content/target-board";
import * as home from "../../content/home";

const image = readFileSync(targetBoardImagePath);
const hash = createHash("sha256").update(image).digest("hex").toUpperCase();

assert.equal(
  hash,
  targetBoardSha256,
  "Expected frozen target board image SHA256 to match contract",
);

assert.equal(
  "homeBoardModules" in home,
  true,
  "Expected content/home.ts to export homeBoardModules contract",
);

const moduleIds =
  (
    home as {
      homeBoardModules?: ReadonlyArray<{ id: string }>;
    }
  ).homeBoardModules?.map((module) => module.id) ?? [];

assert.deepEqual(
  moduleIds,
  ["01", "02", "03", "04"],
  "Expected homeBoardModules ids to lock 01-04 order",
);
