import type { MetadataRoute } from "next";
import { SITE_URL, STAGING } from "@/config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Staging must never be indexed.
  if (STAGING) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
