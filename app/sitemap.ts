import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "./lib/site";
import { BASE_PATH } from "./lib/base-path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_ORIGIN}${BASE_PATH}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
