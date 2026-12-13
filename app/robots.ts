import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keeps crawlers out of the dashboard. It is protected by sign-in, not by this file.
        disallow: ["/admin/"],
      },
    ],
    sitemap: absolute("/sitemap.xml"),
  };
}
