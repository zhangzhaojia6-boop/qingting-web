import assert from "node:assert/strict";

import { methodologySteps } from "../../content/methodology";
import { aboutDifferentiators, aboutPrinciples } from "../../content/company";
import { governancePillars, deploymentModes } from "../../content/security";

assert.equal(methodologySteps.length, 5, "Expected five methodology steps");
assert.equal(
  methodologySteps[0]?.title,
  "Audit",
  "Expected methodology to start from Audit",
);

assert.equal(
  aboutDifferentiators.length >= 3,
  true,
  "Expected multiple about differentiators",
);
assert.equal(
  aboutPrinciples.some((item) => item.includes("可治理")),
  true,
  "Expected governance principle in about content",
);

assert.equal(governancePillars.length >= 4, true, "Expected governance pillars to exist");
assert.equal(
  deploymentModes.some((item) => item.titleZh === "混合部署"),
  true,
  "Expected deployment modes to include hybrid deployment",
);
