import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Container, Label, ArrowLink } from "@/components/ui/primitives";
import { getBlogPost, getAllBlogPosts } from "@/lib/blog/posts";
import { thumbFor, largeFor, imageSize } from "@/lib/images";
import { attachFigureCaptions, createSlugger, extractHeadings, themesFor, wantsToc, THEMES } from "@/lib/research";
import FloodStory from "@/components/play/FloodStory";
import ValleyStory from "@/components/play/ValleyStory";
import { rasuwaStory } from "@/data/rasuwaStory";
import { kathmanduStory } from "@/data/kathmanduStory";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { siteUrl, ogImage } from "@/lib/metadata";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const description = post.excerpt || `Article on ${post.category}.`;
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.date,
      tags: post.tags,
      section: post.category,
      ...(post.coverImage ? { images: [{ url: `${siteUrl}${largeFor(post.coverImage)}`, alt: post.coverImageAlt }] } : {}),
    },
  };
}

/** Responsive <img> for a public image: 800px thumbnail + article-width version. */
function ArticleImage({ src, alt, priority = false, className = "" }) {
  const large = largeFor(src);
  const thumb = thumbFor(src);
  const size = imageSize(large);
  const set = [...new Set([thumb, large])]
    .map((s) => `${s} ${imageSize(s).width}w`)
    .join(", ");
  return (
    <img
      src={large}
      srcSet={src.startsWith("/images/") ? set : undefined}
      sizes="(min-width: 1024px) 720px, 100vw"
      alt={alt || ""}
      width={size.width}
      height={size.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`h-auto w-full bg-ivory-100 ${className}`}
    />
  );
}

function textOf(children) {
  if (children == null || typeof children === "boolean") return "";
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(textOf).join("");
  return textOf(children.props?.children);
}

function markdownComponents() {
  const slug = createSlugger();
  let tables = 0;
  const heading = (Tag) =>
    function Heading({ children }) {
      const id = slug(textOf(children));
      return (
        <Tag id={id} className="group scroll-mt-24">
          {children}
          <a href={`#${id}`} className="heading-anchor" aria-label="Link to this section">
            #
          </a>
        </Tag>
      );
    };
  return {
    h1: heading("h2"), // the page title is the only h1
    h2: heading("h2"),
    h3: heading("h3"),
    // A paragraph holding only an image becomes a figure; the image title
    // (from an italic "Figure N:" line, see attachFigureCaptions) or its alt
    // text is the caption.
    p({ node, children }) {
      const kids = node?.children?.filter((c) => !(c.type === "text" && !c.value.trim())) || [];
      if (kids.length === 1 && kids[0].tagName === "img") {
        const { src, alt, title } = kids[0].properties;
        const caption = title || alt;
        return (
          <figure className="article-figure">
            <ArticleImage src={src} alt={alt} />
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        );
      }
      return <p>{children}</p>;
    },
    img({ src, alt }) {
      return <ArticleImage src={src} alt={alt} className="my-6" />;
    },
    pre({ children }) {
      return <pre tabIndex={0}>{children}</pre>;
    },
    table({ children }) {
      tables += 1;
      return (
        <div className="table-wrap" role="region" aria-label={`Table ${tables}`} tabIndex={0}>
          <table>{children}</table>
        </div>
      );
    },
    a({ href = "", children }) {
      const external = /^https?:\/\//.test(href);
      return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <a href={href}>{children}</a>
      );
    },
  };
}

function relatedPosts(post, all) {
  const tags = new Set(post.tags.map((t) => t.toLowerCase()));
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => tags.has(t.toLowerCase())).length + (p.category === post.category ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.p.date) - new Date(a.p.date))
    .slice(0, 3)
    .map((x) => x.p);
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const hasStory = post.slug === rasuwaStory.slug;
  const all = getAllBlogPosts();
  const related = relatedPosts(post, all);
  const content = attachFigureCaptions(post.content);
  const headings = extractHeadings(content);
  const toc = wantsToc(content, headings) ? headings.filter((h) => h.level === 2) : [];
  const themes = themesFor(post.tags).map((id) => THEMES.find((t) => t.id === id).label);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: "en",
    author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: post.author, url: `${siteUrl}/about` },
    publisher: { "@id": `${siteUrl}/#person` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/blog/${post.slug}` },
    keywords: post.tags.join(", "),
    image: post.coverImage ? `${siteUrl}${largeFor(post.coverImage)}` : ogImage.url,
  };

  const tocNav = (key) => (
    <nav aria-labelledby={`toc-title-${key}`} className="toc">
      <p id={`toc-title-${key}`} className="label text-forest-500">
        Contents
      </p>
      <ol className="mt-4 space-y-2.5 text-[0.9375rem] leading-snug">
        {toc.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="text-forest-700 hover:text-teal-700">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );

  return (
    <article>
      <JsonLd data={[jsonLd, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Research & Insights", path: "/research" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <header className="border-b border-line">
        <Container className="py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="label text-forest-500">
            <Link href="/research" className="hover:text-teal-700">
              Research &amp; Insights
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/research#articles" className="hover:text-teal-700">
              Articles
            </Link>
          </nav>
          <div className="mt-8 max-w-[52rem]">
            <Label className="text-teal-600">{post.category}</Label>
            <h1 className="mt-5 text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-forest-900 sm:text-[2.75rem]">
              {post.title}
            </h1>
            {post.excerpt && <p className="mt-6 text-lg leading-relaxed text-forest-700 sm:text-xl">{post.excerpt}</p>}
            <p className="mt-8 flex flex-wrap gap-x-3 gap-y-1 text-[0.9375rem] text-forest-500">
              <span>
                By <Link href="/about" className="text-forest-900 hover:text-teal-700">{post.author}</Link>
              </span>
              {post.formattedDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date}>{post.formattedDate}</time>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </p>
            <p className="mt-3 text-[0.875rem] text-forest-500">
              Independent technical article — the author&rsquo;s own analysis, not peer reviewed.
            </p>
          </div>
        </Container>
      </header>

      {hasStory && <FloodStory steps={rasuwaStory.steps} afterId="article-text" />}
      {post.slug === kathmanduStory.slug && <ValleyStory steps={kathmanduStory.steps} afterId="article-text" />}

      <div id="article-text" className="scroll-mt-16" />
      <Container className="py-12 sm:py-16">
        {/* The scroll story already opens the article with the same map. */}
        {post.coverImage && !hasStory && (
          <figure className="mx-auto max-w-[60rem]">
            <ArticleImage src={post.coverImage} alt={post.coverImageAlt || ""} priority />
            {(post.coverImageCaption || post.coverImageAlt) && (
              <figcaption className="mt-3 text-sm leading-snug text-forest-500">
                {post.coverImageCaption || post.coverImageAlt}
              </figcaption>
            )}
          </figure>
        )}

        <div className={`mt-12 ${toc.length ? "lg:grid lg:grid-cols-12 lg:gap-14" : ""}`}>
          {toc.length > 0 && (
            <>
              <details className="toc-mobile mb-10 border-y border-line py-4 lg:hidden">
                <summary className="label cursor-pointer text-forest-700">Contents</summary>
                <div className="mt-4">{tocNav("mobile")}</div>
              </details>
              <aside className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto border-t border-forest-900 pt-5">
                  {tocNav("desktop")}
                </div>
              </aside>
            </>
          )}
          <div className={`prose-article mx-auto max-w-[68ch] ${toc.length ? "lg:col-span-9 lg:mx-0" : ""}`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents()}>
              {content}
            </ReactMarkdown>
          </div>
        </div>

        <footer className={`mx-auto mt-14 max-w-[68ch] ${toc.length ? "lg:ml-[calc(25%+0.875rem)] lg:mr-0" : ""}`}>
          {post.tags?.length > 0 && (
            <div className="border-t border-line pt-6">
              <p className="label text-forest-500">Topics</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="border border-line px-2.5 py-1 text-[0.8125rem] text-forest-700">
                    {t}
                  </li>
                ))}
              </ul>
              {themes.length > 0 && (
                <p className="mt-4 text-[0.9375rem] text-forest-500">
                  Filed under {themes.join(", ")} ·{" "}
                  <Link href="/research" className="link">
                    All research
                  </Link>
                </p>
              )}
            </div>
          )}
          <div className="mt-10 border-t border-forest-900 pt-6">
            <p className="label text-forest-500">About the author</p>
            <p className="mt-3 leading-relaxed text-forest-700">
              Sandip Acharya is a civil engineer in Kathmandu working on disaster risk, flood risk and geospatial
              analysis.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <ArrowLink href="/about">Professional profile</ArrowLink>
              <ArrowLink href="/contact">Get in touch</ArrowLink>
            </div>
          </div>
        </footer>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-ivory-100 py-16">
          <Container>
            <h2 id="related-title" className="text-2xl font-semibold text-forest-900">
              Related articles
            </h2>
            <ul className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-forest-900 pt-5">
                  <Link href={`/blog/${r.slug}`} className="group block">
                    <div className="flex flex-wrap gap-x-4">
                      <Label as="span" className="text-teal-600">
                        {r.category}
                      </Label>
                      <time dateTime={r.date} className="label text-forest-500">
                        {r.formattedDate}
                      </time>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-forest-900 group-hover:text-teal-700">
                      {r.title}
                    </h3>
                    <p className="label mt-3 text-forest-500">{r.readingTime}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
