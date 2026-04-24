import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const referenceDir = resolve(root, "public/reference");
const artboardsDir = resolve(referenceDir, "artboards");

assert.equal(
  existsSync(resolve(referenceDir, "portal-board.png")),
  true,
  "Expected public/reference/portal-board.png to exist",
);

for (let index = 1; index <= 18; index += 1) {
  const fileName = `${String(index).padStart(2, "0")}.png`;
  assert.equal(
    existsSync(resolve(artboardsDir, fileName)),
    true,
    `Expected public/reference/artboards/${fileName} to exist`,
  );
}
