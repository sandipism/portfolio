import { getAllBlogPosts } from "@/lib/blog/posts";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

// Last meaningful content change for pages without their own date. Update when
// page content changes; a build-time `new Date()` would claim everything changed daily.
const CONTENT_UPDATED = new Date("2026-12-08");

const staticRoutes = [
  "",
  "/about",
  "/portfolio",
  "/research",
  "/geolab",
  "/terrascope",
  "/contact",
];

export default async function sitemap() {
  const posts = getAllBlogPosts();
  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: route === "" ? 1 : 0.7,
    })),
    ...publications.map((p) => ({
      url: `${siteUrl}/research/publications/${p.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "yearly",
      priority: 0.7,
    })),
    ...projects.map((p) => ({
      url: `${siteUrl}/portfolio/${p.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : new Date(),
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];
}
