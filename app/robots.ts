import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "./lib/site";
import { BASE_PATH } from "./lib/base-path";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_ORIGIN}${BASE_PATH}/sitemap.xml`,
  };
}
