import assert from "node:assert/strict";

import { industries } from "../../content/industries";
import { insights } from "../../content/insights";
import { methodologySteps } from "../../content/methodology";
import { governancePillars } from "../../content/security";

assert.equal(methodologySteps.length, 5, "Expected methodologySteps.length to equal 5");

assert.equal(
  industries.every((item) => Boolean(item.iconKey)),
  true,
  "Expected every industry item to have iconKey",
);

assert.equal(
  insights.every((item) => Boolean(item.coverImage)),
  true,
  "Expected every insight item to have coverImage",
);

assert.equal(
  governancePillars.every((item) => item.controls.length >= 2),
  true,
  "Expected every governance pillar to have at least 2 controls",
);
