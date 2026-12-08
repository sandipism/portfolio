import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import Photo from "@/components/media/Photo";
import { projectPhotos } from "@/data/photos";
import ProjectMap from "@/components/maps/ProjectMap";
import { Container, Section, Label, MetaList, ButtonLink } from "@/components/ui/primitives";
import { projects, getProject } from "@/data/projects";
import { publications } from "@/data/publications";
import { orderedProjects, buildMapData } from "@/lib/portfolio";
import { locations, PRECISION_NOTE } from "@/data/locations";
import { siteUrl, ogImage } from "@/lib/metadata";
import { profile } from "@/data/profile";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — Case Study`,
    description: p.significance,
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: { images: [ogImage], title: p.title, description: p.significance, url: `${siteUrl}/portfolio/${p.slug}`, type: "article" },
  };
}

function Block({ label, children }) {
  return (
    <div className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
      <h2 className="label pt-1 text-teal-600 lg:col-span-3">{label}</h2>
      <div className="max-w-[44rem] lg:col-span-9">{children}</div>
    </div>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed text-forest-700">
          <span className="mt-[0.7em] h-px w-4 shrink-0 bg-earth-500" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}


export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const all = orderedProjects();
  const idx = all.findIndex((x) => x.slug === p.slug);
  const next = all[(idx + 1) % all.length];
  const related = (p.related || []).map(getProject).filter(Boolean);
  const pub = p.publication ? publications[0] : null;
  const mapped = (p.locationIds || []).map((id) => locations[id]).filter(Boolean);
  const mapData = mapped.length ? buildMapData([p.slug]) : null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.significance,
    url: `${siteUrl}/portfolio/${p.slug}`,
    creator: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, url: siteUrl },
    about: p.category,
    ...(p.location ? { locationCreated: { "@type": "Place", name: p.location } } : {}),
  };

  return (
    <article>
      <JsonLd data={[ld, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: p.title, path: `/portfolio/${p.slug}` }])]} />
      <header className="border-b border-line">
        <Container className="py-12 sm:py-16">
          <nav aria-label="Breadcrumb">
            <ol className="label flex flex-wrap gap-2 text-forest-500">
              <li><Link href="/portfolio" className="hover:text-teal-600">Portfolio</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-forest-700">Case study</li>
            </ol>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <Label className="text-earth-700">{p.category}</Label>
              <h1 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] text-forest-900 sm:text-[2.75rem]">{p.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-forest-700 sm:text-xl">{p.significance}</p>
            </div>
            <MetaList
              className="content-start border-t border-forest-900 pt-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
              items={[
                { term: "My role", value: p.role },
                { term: "Period", value: p.period },
                { term: "Location", value: p.location },
                { term: "Organisation", value: p.organization || p.partner },
                { term: "Development partner", value: p.developmentPartner },
                { term: "Programme", value: p.programme },
                { term: "Status", value: p.status },
              ]}
            />
          </div>
        </Container>
      </header>

      <Section className="!pt-4 sm:!pt-6 lg:!pt-8">
        {projectPhotos[p.slug] && (
          <Block label="Photograph">
            <Photo id={projectPhotos[p.slug]} sizes="(min-width: 1024px) 40vw, 100vw" maxWidth="34rem" />
          </Block>
        )}
        {p.problem && (
          <Block label="Context & problem">
            <p className="text-[1.0625rem] leading-relaxed text-forest-700">{p.problem}</p>
          </Block>
        )}
        {p.contribution?.length > 0 && (
          <Block label="My contribution">
            <List items={p.contribution} />
          </Block>
        )}
        {p.methods?.length > 0 && (
          <Block label="Methods & tools">
            <ul className="flex flex-wrap gap-x-3 gap-y-2">
              {p.methods.map((m) => (
                <li key={m} className="border border-line bg-ivory-100 px-3 py-1.5 font-mono text-[0.8125rem] text-forest-700">{m}</li>
              ))}
            </ul>
          </Block>
        )}
        {p.deliverables?.length > 0 && (
          <Block label="Key deliverables">
            <List items={p.deliverables} />
          </Block>
        )}
        {p.outcomes?.length > 0 && (
          <Block label="Outcomes">
            <List items={p.outcomes} />
          </Block>
        )}
        {p.stakeholders?.length > 0 && (
          <Block label="Worked with">
            <List items={p.stakeholders} />
          </Block>
        )}
        {pub && (
          <Block label="Publication">
            <p className="leading-relaxed text-forest-700">
              {pub.authors.join(", ")} ({pub.year}). <span className="font-medium text-forest-900">{pub.title}</span>. <cite>{pub.venue}</cite>, pp. {pub.pages}.
            </p>
            <p className="mt-3">
              <a href={pub.url} target="_blank" rel="noopener noreferrer" className="link">Read the paper (PDF)<span className="sr-only">, opens in a new tab</span> ↗</a>
            </p>
          </Block>
        )}
        {!p.problem && !p.contribution?.length && p.description && (
          <Block label="Details">
            <p className="text-[1.0625rem] leading-relaxed text-forest-700">{p.description}</p>
          </Block>
        )}
        {mapData && (
          <Block label={mapped.length > 1 ? "Locations" : "Location"}>
            <p className="mb-4 text-[0.9375rem] text-forest-700">
              {mapped.map((l) => l.name).join(", ")} — {PRECISION_NOTE[mapped[0].precision].toLowerCase()}
              {mapped.length > 1 ? " and similar" : ""}; not the exact project site.
            </p>
            <ProjectMap data={mapData} mode="single" />
            <p className="mt-3 text-sm">
              <Link href={`/portfolio?project=${p.slug}#project-map`} className="link">See all projects on the map</Link>
            </p>
          </Block>
        )}
        {p.confidentialityNote && (
          <Block label="Note">
            <p className="text-[0.9375rem] leading-relaxed text-forest-500">{p.confidentialityNote}</p>
          </Block>
        )}
        <div className="border-t border-line" />
      </Section>

      <Section tone="alt" labelledBy="related-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <h2 id="related-title" className="label text-teal-600">Related work</h2>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-9">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-forest-900 pt-5">
                <Link href={`/portfolio/${r.slug}`} className="group block">
                  <Label className="text-earth-700">{r.category}</Label>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-forest-900 group-hover:text-teal-700">{r.title}</h3>
                  <p className="label mt-2 text-forest-500">{r.period}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href={`/portfolio/${next.slug}`} className="group">
            <span className="label block text-forest-500">Next case study</span>
            <span className="mt-1 block font-display text-lg font-semibold text-forest-900 group-hover:text-teal-700">
              {next.title} <span className="arrow" aria-hidden="true">→</span>
            </span>
          </Link>
          <ButtonLink href="/contact" variant="secondary">Discuss similar work</ButtonLink>
        </div>
      </Section>
    </article>
  );
}
