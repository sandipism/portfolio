import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import PageIntro from "@/components/layout/PageIntro";
import ResearchIndex from "@/components/research/ResearchIndex";
import { publications } from "@/data/publications";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { thumbFor, imageSize } from "@/lib/images";
import { THEMES, themesFor } from "@/lib/research";

export const metadata = {
  title: "Research & Insights — Disaster Risk, Floods & Himalayan Hazards",
  description:
    "Conference research on seismic vulnerability of school buildings and independent technical articles on the 2026 Rasuwa flood, Himalayan cascading hazards and the 2024 Kathmandu flood.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const articles = getAllBlogPosts().map((post) => {
    const src = thumbFor(post.coverImage);
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      date: post.date,
      formattedDate: post.formattedDate,
      readingTime: post.readingTime,
      themes: themesFor(post.tags),
      image: src ? { src, ...imageSize(src) } : null,
    };
  });
  const pubs = publications.map((p) => ({ ...p, themes: themesFor(p.tags) }));
  // Only offer themes that have at least one item.
  const themes = THEMES.filter((t) => [...pubs, ...articles].some((i) => i.themes.includes(t.id))).map(
    ({ id, label }) => ({ id, label })
  );

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Research & Insights", path: "/research" }])} />
      <PageIntro
        label="Research & Insights"
        title="Evidence for decisions about hazards and infrastructure."
        lead="Peer-reviewed research is listed separately from independent technical articles, which are the author's own analysis of recent events and have not been peer reviewed."
      />
      <ResearchIndex themes={themes} publications={pubs} articles={articles} />
    </>
  );
}
