import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Tells search engines they can read every page, and where the page list is
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
