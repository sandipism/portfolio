import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import ProjectMap from "@/components/maps/ProjectMap";
import { Section, SectionHeader, Label } from "@/components/ui/primitives";
import { buildMapData, orderedProjects } from "@/lib/portfolio";
import { categoryByLabel } from "@/data/mapCategories";

export const metadata = {
  title: "Portfolio — Flood Risk, Infrastructure, Reconstruction & Evaluation Projects in Nepal",
  description:
    "Case studies and an interactive map of engineering and disaster risk work across Nepal: JICA flood control in Biratnagar, solid waste management, post-earthquake reconstruction in Nuwakot, seismic assessment in Surkhet, infrastructure delivery and programme evaluation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const projects = orderedProjects();
  const mapData = buildMapData();
  const mapped = new Set(mapData.projects.map((p) => p.slug));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
      <PageIntro
        label="Portfolio"
        title="Engineering and risk work across Nepal."
        lead="Civil and structural engineering, infrastructure delivery, solid waste management, post-earthquake reconstruction, flood control planning, seismic risk assessment and programme evaluation — from Surkhet in the west to Biratnagar in the east."
      />

      <Section id="project-map" labelledBy="map-title" className="scroll-mt-16">
        <SectionHeader
          index="01"
          label="Project map"
          id="map-title"
          title="Where the work happened"
          lead="Filter by discipline, select a project to highlight its locations, or open a marker for details and the case study."
        />
        <div className="mt-10">
          <ProjectMap data={mapData} />
        </div>
      </Section>

      <Section tone="alt" labelledBy="cases-title">
        <SectionHeader index="02" label="Case studies" id="cases-title" title={`${projects.length} assignments and research projects`} />
        <ol className="mt-10 border-b border-line">
          {projects.map((p, i) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-28 border-t border-line">
              <article className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
                <div className="lg:col-span-3">
                  <Label className="flex items-center gap-2 text-forest-700">
                    <span className="h-2 w-2 rounded-full" style={{ background: categoryByLabel[p.category]?.color }} aria-hidden="true" />
                    {String(i + 1).padStart(2, "0")} · {p.category}
                  </Label>
                  <p className="label mt-2 text-forest-500">{p.period}</p>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="text-xl font-semibold leading-snug sm:text-2xl">
                    <Link href={`/portfolio/${p.slug}`} className="text-forest-900 hover:text-teal-700">{p.title}</Link>
                  </h3>
                  <p className="mt-3 leading-relaxed text-forest-700">{p.significance}</p>
                </div>
                <div className="flex flex-col justify-between gap-4 lg:col-span-3">
                  <p className="text-[0.9375rem] text-forest-700">
                    {p.organization || p.partner}
                    <span className="block text-forest-500">{p.location}</span>
                  </p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
                    <Link href={`/portfolio/${p.slug}`} className="link font-medium">
                      Case study<span className="sr-only">: {p.title}</span>
                    </Link>
                    {mapped.has(p.slug) && (
                      <a href={`/portfolio?project=${p.slug}#project-map`} className="link">
                        Show on map<span className="sr-only">: {p.title}</span>
                      </a>
                    )}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
