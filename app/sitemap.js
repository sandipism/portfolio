import { getAllBlogPosts } from "@/lib/blog/posts";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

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
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: route === "" ? 1 : 0.7,
    })),
    ...publications.map((p) => ({
      url: `${siteUrl}/research/publications/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    })),
    ...projects.map((p) => ({
      url: `${siteUrl}/portfolio/${p.slug}`,
      lastModified: new Date(),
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
