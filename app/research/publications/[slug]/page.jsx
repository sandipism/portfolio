import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Label, MetaList, ArrowLink } from "@/components/ui/primitives";
import CopyButton from "@/components/research/CopyButton";
import { publications, getPublication } from "@/data/publications";
import { getProject } from "@/data/projects";
import { siteUrl, ogImage } from "@/lib/metadata";

export const dynamic = "force-static";

export function generateStaticParams() {
  return publications.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPublication(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/research/publications/${p.slug}` },
    openGraph: { images: [ogImage], title: p.title, description: p.description, type: "article", url: `${siteUrl}/research/publications/${p.slug}` },
    other: {
      citation_title: p.title,
      citation_author: p.authors,
      citation_publication_date: p.year,
      citation_conference_title: p.venue,
      ...(p.pages ? { citation_firstpage: p.pages.split(/[–-]/)[0], citation_lastpage: p.pages.split(/[–-]/)[1] } : {}),
      ...(p.url ? { citation_pdf_url: p.url } : {}),
    },
  };
}

// "Gokarna Bahadur Motra" → "Motra, G. B."
function apaName(name) {
  const parts = name.trim().split(/\s+/);
  const last = parts.pop();
  return `${last}, ${parts.map((n) => `${n[0]}.`).join(" ")}`;
}
function apaAuthors(list) {
  const names = list.map(apaName);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names.at(-1)}` : names[0];
}
function bibtex(p) {
  const key = `${p.authors[0].split(" ").pop().toLowerCase()}${p.year}${p.title.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "")}`;
  const authors = p.authors.map((n) => {
    const parts = n.split(" ");
    const last = parts.pop();
    return `${last}, ${parts.join(" ")}`;
  });
  const lines = [
    `  author    = {${authors.join(" and ")}}`,
    `  title     = {${p.title}}`,
    `  booktitle = {${p.venue}}`,
    `  year      = {${p.year}}`,
    p.pages && `  pages     = {${p.pages.replace("–", "--")}}`,
    p.url && `  url       = {${p.url}}`,
  ].filter(Boolean);
  return `@inproceedings{${key},\n${lines.join(",\n")}\n}`;
}

export default async function PublicationPage({ params }) {
  const { slug } = await params;
  const p = getPublication(slug);
  if (!p) notFound();
  const study = p.caseStudy ? getProject(p.caseStudy) : null;
  const apa = `${apaAuthors(p.authors)} (${p.year}). ${p.title}. In ${p.venue}${p.pages ? ` (pp. ${p.pages})` : ""}.${p.url ? ` ${p.url}` : ""}`;
  const bib = bibtex(p);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: p.title,
    name: p.title,
    author: p.authors.map((name) => ({ "@type": "Person", name })),
    datePublished: p.year,
    isPartOf: { "@type": "PublicationIssue", name: p.venue },
    ...(p.pages ? { pagination: p.pages } : {}),
    keywords: p.tags.join(", "),
    ...(p.url ? { url: p.url } : {}),
    abstract: p.description,
  };

  return (
    <article>
      <JsonLd data={[jsonLd, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Research & Insights", path: "/research" }, { name: p.title, path: `/research/publications/${p.slug}` }])]} />
      <header className="border-b border-line">
        <Container className="py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="label text-forest-500">
            <Link href="/research" className="hover:text-teal-700">Research &amp; Insights</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/research#publications" className="hover:text-teal-700">Publications</Link>
          </nav>
          <Label className="mt-8 text-earth-700">
            {p.type} · {p.year}
          </Label>
          <h1 className="mt-5 max-w-4xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-forest-900 sm:text-[2.75rem]">
            {p.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-forest-700">{p.authors.join(", ")}</p>
          <p className="mt-1 text-forest-500">
            <cite>{p.venue}</cite>
            {p.pages ? `, pp. ${p.pages}` : ""}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-teal-600 bg-teal-600 px-5 py-3 text-[0.9375rem] font-medium text-ivory-50 hover:border-teal-700 hover:bg-teal-700"
              >
                Read the paper (PDF)<span className="sr-only">, opens in a new tab</span> <span aria-hidden="true">↗</span>
              </a>
            )}
            <a href="#cite" className="inline-flex items-center border border-forest-900 px-5 py-3 text-[0.9375rem] font-medium text-forest-900 hover:bg-forest-900 hover:text-ivory-50">
              Cite this paper
            </a>
          </div>
        </Container>
      </header>

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 max-w-[68ch] lg:col-span-8 lg:row-start-1">
          <section aria-labelledby="summary">
            <h2 id="summary" className="text-2xl font-semibold text-forest-900">Summary</h2>
            <p className="mt-4 text-lg leading-relaxed text-forest-700">{p.description}</p>
            <p className="mt-4 text-[0.9375rem] text-forest-500">
              Summary by the author. The full abstract, results and discussion are in the published paper.
            </p>
          </section>

          {study && (
            <>
              {study.methods?.length > 0 && (
                <section aria-labelledby="method" className="mt-14 border-t border-line pt-10">
                  <h2 id="method" className="text-2xl font-semibold text-forest-900">Method</h2>
                  <ul className="mt-5 space-y-3 leading-relaxed text-forest-700">
                    {study.contribution?.map((c) => (
                      <li key={c} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-earth-500" />{c}</li>
                    ))}
                  </ul>
                  <p className="label mt-6 text-forest-500">Techniques</p>
                  <p className="mt-2 text-forest-700">{study.methods.join(" · ")}</p>
                </section>
              )}
              {study.outcomes?.length > 0 && (
                <section aria-labelledby="findings" className="mt-14 border-t border-line pt-10">
                  <h2 id="findings" className="text-2xl font-semibold text-forest-900">Contribution</h2>
                  <ul className="mt-5 space-y-3 leading-relaxed text-forest-700">
                    {study.outcomes.map((o) => (
                      <li key={o} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-earth-500" />{o}</li>
                    ))}
                  </ul>
                  {p.url && (
                    <p className="mt-5 text-[0.9375rem] text-forest-500">
                      Detailed results are reported in the{" "}
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">paper<span className="sr-only"> (PDF, opens in a new tab)</span></a>.
                    </p>
                  )}
                </section>
              )}
            </>
          )}

          <section aria-labelledby="cite" className="mt-14 border-t border-line pt-10">
            <h2 id="cite" className="scroll-mt-24 text-2xl font-semibold text-forest-900">Cite this paper</h2>
            <div className="mt-6">
              <div className="flex items-center justify-between gap-4">
                <p className="label text-forest-500">APA</p>
                <CopyButton text={apa} label="Copy APA" />
              </div>
              <p className="mt-3 border-l-2 border-earth-500 pl-4 leading-relaxed text-forest-900">
                {apaAuthors(p.authors)} ({p.year}). {p.title}. In <i>{p.venue}</i>
                {p.pages ? ` (pp. ${p.pages})` : ""}.
                {p.url && <> <a href={p.url} className="link break-all">{p.url}</a></>}
              </p>
            </div>
            <div className="mt-8">
              <div className="flex items-center justify-between gap-4">
                <p className="label text-forest-500">BibTeX</p>
                <CopyButton text={bib} label="Copy BibTeX" />
              </div>
              <pre tabIndex={0} aria-label="BibTeX citation" className="mt-3 overflow-x-auto border border-line bg-ivory-100 p-4 font-mono text-[0.8125rem] leading-relaxed text-forest-900">{bib}</pre>
            </div>
          </section>

          {study && (
            <div className="mt-14 border-t border-forest-900 pt-6">
              <p className="label text-forest-500">Related case study</p>
              <p className="mt-3 text-lg font-semibold text-forest-900">{study.title}</p>
              <ArrowLink href={`/portfolio/${study.slug}`} className="mt-3">Read the case study</ArrowLink>
            </div>
          )}
        </div>
        <aside className="min-w-0 lg:col-span-4 lg:col-start-9 lg:row-start-1">
          <MetaList
            className="border-t border-forest-900 pt-6"
            items={[
              { term: "Type", value: p.type },
              { term: "Venue", value: p.venue },
              { term: "Year", value: p.year },
              { term: "Pages", value: p.pages },
              { term: "Authors", value: p.authors.join(", ") },
            ]}
          />
          <div className="mt-8 border-t border-line pt-6">
            <p className="label text-forest-500">Keywords</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="border border-line px-2.5 py-1 text-[0.8125rem] text-forest-700">{t}</li>
              ))}
            </ul>
          </div>
        </aside>

      </Container>
    </article>
  );
}
