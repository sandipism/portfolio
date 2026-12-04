import PageIntro from "@/components/layout/PageIntro";
import { Section, Label, MetaList, ArrowLink } from "@/components/ui/primitives";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Portfolio — Flood Risk, Reconstruction & Seismic Assessment Projects",
  description:
    "Selected engineering and disaster risk assignments in Nepal: river basin flood control planning, post-earthquake housing reconstruction, seismic vulnerability assessment of schools and health posts, and independent programme evaluation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const ordered = [...projects].sort((a, b) => (a.featured || 99) - (b.featured || 99));
  return (
    <>
      <PageIntro
        label="Portfolio"
        title="Work across the disaster risk cycle."
        lead="Flood hazard analysis before events, safer buildings in between, reconstruction after, and independent evaluation of what worked."
      />
      <Section>
        <ol className="border-b border-line">
          {ordered.map((p, i) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-28 border-t border-forest-900">
              <article className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                <div className="lg:col-span-4">
                  <Label className="text-earth-700">{String(i + 1).padStart(2, "0")} · {p.category}</Label>
                  <h2 className="mt-4 text-2xl font-semibold leading-snug text-forest-900 sm:text-[1.75rem]">{p.title}</h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[1.0625rem] leading-relaxed text-forest-700">{p.description}</p>
                  {p.scope && (
                    <p className="mt-4 text-[0.9375rem] text-forest-700">
                      <span className="label mr-2 text-forest-500">Scope</span>
                      {p.scope}
                    </p>
                  )}
                  {p.methods && (
                    <p className="mt-4 font-mono text-[0.8125rem] leading-relaxed text-forest-500">{p.methods.join("  ·  ")}</p>
                  )}
                </div>
                <MetaList
                  className="lg:col-span-3"
                  items={[
                    { term: "Role", value: p.role },
                    { term: "Period", value: p.period },
                    { term: "Location", value: p.location },
                    { term: "Context", value: p.partner },
                  ]}
                />
              </article>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-forest-700">
          Detailed case studies are being prepared. The complete employment history is on{" "}
          <ArrowLink href="/experience">Experience</ArrowLink>
        </p>
      </Section>
    </>
  );
}
