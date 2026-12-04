import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { Section, SectionHeader, Label } from "@/components/ui/primitives";
import { publications } from "@/data/publications";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { thumbFor, imageSize } from "@/lib/images";

export const metadata = {
  title: "Research & Insights — Disaster Risk, Floods & Himalayan Hazards",
  description:
    "Conference research on seismic vulnerability of school buildings and independent technical articles on the 2026 Rasuwa flood, Himalayan cascading hazards and the 2024 Kathmandu flood.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const posts = getAllBlogPosts();
  return (
    <>
      <PageIntro
        label="Research & Insights"
        title="Evidence for decisions about hazards and infrastructure."
        lead="Academic publications are listed separately from independent technical articles, which are the author's own analysis and have not been peer reviewed."
      />

      <Section id="publications" labelledBy="pub-title">
        <SectionHeader index="01" label="Academic publications" id="pub-title" title="Publications" />
        <ul className="mt-10 border-b border-line">
          {publications.map((p) => (
            <li key={p.title} className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-3">
                <Label className="text-earth-700">Conference paper · {p.year}</Label>
              </div>
              <div className="lg:col-span-9">
                <h3 className="text-xl font-semibold leading-snug text-forest-900">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-forest-700">
                  {p.authors.join(", ")} ({p.year}). <cite>{p.venue}</cite>, pp. {p.pages}.
                </p>
                <p className="mt-4 max-w-3xl leading-relaxed text-forest-700">{p.description}</p>
                <p className="mt-4">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                    Read the paper (PDF)<span className="sr-only">, opens in a new tab</span> ↗
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="articles" tone="alt" labelledBy="art-title">
        <SectionHeader index="02" label="Technical articles" id="art-title" title="Articles" />
        <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const src = thumbFor(post.coverImage);
            const size = src ? imageSize(src) : null;
            return (
              <li key={post.slug} className="border-t border-forest-900 pt-5">
                <Link href={`/blog/${post.slug}`} className="group block">
                  {src && (
                     
                    <img src={src} alt={post.coverImageAlt || ""} width={size.width} height={size.height} loading="lazy" decoding="async" className="mb-5 aspect-[3/2] w-full object-cover" />
                  )}
                  <div className="flex flex-wrap gap-x-4">
                    <Label className="text-teal-600">{post.category}</Label>
                    <time dateTime={post.date} className="label text-forest-500">{post.formattedDate}</time>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-forest-900 group-hover:text-teal-700">{post.title}</h3>
                  <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-forest-700">{post.excerpt}</p>
                  <p className="label mt-3 text-forest-500">{post.readingTime}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
