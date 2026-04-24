import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { caseStudies } from "../../content/case-studies";
import { solutions } from "../../content/solutions";

assert.equal(
  solutions.every((item) => Boolean(item.problemSummary)),
  true,
  "Expected all solutions to provide non-empty problemSummary",
);
assert.equal(
  solutions.every((item) => Boolean(item.approachSummary)),
  true,
  "Expected all solutions to provide non-empty approachSummary",
);
assert.equal(
  solutions.every((item) => item.outcomes.length >= 3),
  true,
  "Expected all solutions to provide at least 3 outcomes",
);
assert.equal(
  solutions.every((item) => item.governanceControls.length >= 2),
  true,
  "Expected all solutions to provide at least 2 governanceControls",
);

assert.equal(
  caseStudies.every((item) => Boolean(item.challenge)),
  true,
  "Expected all case studies to provide non-empty challenge",
);
assert.equal(
  caseStudies.every((item) => Boolean(item.solution)),
  true,
  "Expected all case studies to provide non-empty solution",
);
assert.equal(
  caseStudies.every((item) => item.results.length >= 3),
  true,
  "Expected all case studies to provide at least 3 results",
);
assert.equal(
  caseStudies.every((item) => item.governance.length >= 2),
  true,
  "Expected all case studies to provide at least 2 governance items",
);
assert.equal(caseStudies.length >= 3, true, "Expected case studies page to have at least 3 cards");
assert.equal(
  caseStudies.every((item) => Boolean(item.coverImage)),
  true,
  "Expected all case studies to provide a local coverImage",
);
assert.equal(
  caseStudies.every((item) =>
    existsSync(resolve(process.cwd(), "public", item.coverImage.replace(/^\//, ""))),
  ),
  true,
  "Expected every case study coverImage to exist under public/",
);
