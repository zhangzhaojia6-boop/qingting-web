import type { MetadataRoute } from "next";

import { buildRobotsRules } from "@/lib/seo/routes";

export default function robots(): MetadataRoute.Robots {
  return buildRobotsRules();
}

