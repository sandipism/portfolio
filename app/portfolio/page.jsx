import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import ProjectMap from "@/components/maps/ProjectMap";
import { Section, SectionHeader, Label } from "@/components/ui/primitives";
import { mapEntries, orderedProjects } from "@/lib/portfolio";

export const metadata = {
  title: "Portfolio — Flood Risk, Reconstruction & Seismic Assessment Case Studies",
  description:
    "Case studies from engineering and disaster risk work in Nepal: river basin flood control planning, post-earthquake housing reconstruction in Nuwakot, seismic vulnerability assessment of schools and health posts, and independent programme evaluation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const projects = orderedProjects();
  return (
    <>
      <PageIntro
        label="Portfolio"
        title="Work across the disaster risk cycle."
        lead="Flood hazard analysis before events, safer buildings in between, reconstruction after, and independent evaluation of what worked. Each case study sets out the problem, my contribution and the methods used."
      />

      <Section labelledBy="cases-title">
        <SectionHeader index="01" label="Case studies" id="cases-title" title={`${projects.length} assignments and research projects`} />
        <ol className="mt-10 border-b border-line">
          {projects.map((p, i) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-28 border-t border-line">
              <Link href={`/portfolio/${p.slug}`} className="group grid gap-4 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
                <div className="lg:col-span-3">
                  <Label className="text-earth-700">{String(i + 1).padStart(2, "0")} · {p.category}</Label>
                  <p className="label mt-2 text-forest-500">{p.period}</p>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="text-xl font-semibold leading-snug text-forest-900 group-hover:text-teal-700 sm:text-2xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-forest-700">{p.significance}</p>
                </div>
                <div className="flex flex-col justify-between gap-4 lg:col-span-3">
                  <p className="text-[0.9375rem] text-forest-700">
                    {p.shortRole}
                    <span className="block text-forest-500">{p.location}</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-teal-600 underline decoration-teal-600/40 underline-offset-[0.22em] group-hover:text-teal-700">
                    Read case study <span className="arrow no-underline" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="alt" labelledBy="map-title">
        <SectionHeader index="02" label="Geography" id="map-title" title="Where the work happened" lead="Most mapped work sits in the hills and valleys around Kathmandu and the Trishuli corridor to the Nepal–China border." />
        <div className="mt-10">
          <ProjectMap entries={mapEntries()} />
        </div>
      </Section>
    </>
  );
}
