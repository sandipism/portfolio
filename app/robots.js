import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Unlinked legacy map export kept for future rebuild (REDESIGN_PLAN.md).
      disallow: ["/event_layout/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
