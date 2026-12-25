import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import CareerJourney from "@/components/play/CareerJourney";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, personId } from "@/lib/jsonld";
import { siteUrl } from "@/lib/metadata";
import Photo from "@/components/media/Photo";
import { Section, SectionHeader, Label, MetaList, ButtonLink, ArrowLink } from "@/components/ui/primitives";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { skillGroups, languages } from "@/data/skills";
import { expertise } from "@/data/expertise";
import { publications } from "@/data/publications";
import { getProject } from "@/data/projects";

export const metadata = {
  title: "About — Civil Engineer, Disaster Risk & Flood Risk Specialist",
  description:
    "Sandip Acharya is a Kathmandu-based civil engineer (Nepal Engineering Council Class 'A') with an MSc in Disaster Risk Management, working on flood risk, seismic vulnerability, post-earthquake reconstruction and geospatial analysis since 2017.",
  alternates: { canonical: "/about" },
};

// Fields of practice evidenced in data/experience.js and data/projects.js.
const breadth = [
  "Civil & structural engineering",
  "Infrastructure development",
  "Solid waste management",
  "Post-earthquake reconstruction",
  "Flood control master planning",
  "Disaster risk reduction",
  "Monitoring & evaluation",
  "GIS & remote sensing",
  "Technical research",
];

// Analytical methods evidenced in the experience, project and publication data.
const methods = [
  "Rainfall-runoff modelling",
  "Flood frequency analysis",
  "Hydrodynamic flood inundation mapping",
  "Seismic vulnerability assessment",
  "Retrofit design",
  "Analytic Hierarchy Process (AHP)",
  "Weighted Sum Model (WSM)",
  "GIS network analysis",
  "Programme evaluation (relevance, effectiveness, efficiency, sustainability, impact)",
];

export default function AboutPage() {
  const msc = education[0];
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": `${siteUrl}/about#profilepage`,
            url: `${siteUrl}/about`,
            name: "About Sandip Acharya, civil engineer and disaster risk specialist",
            isPartOf: { "@id": `${siteUrl}/#website` },
            mainEntity: { "@id": personId },
            about: { "@id": personId },
            inLanguage: "en",
          },
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
        ]}
      />
      <PageIntro
        title="An engineer across the infrastructure and risk cycle."
        lead="Civil and structural engineering, infrastructure delivery, solid waste management, post-earthquake reconstruction, flood control planning, disaster risk reduction, evaluation, GIS and research: one practice, built project by project since 2017."
      />

      {/* Biography */}
      <Section labelledBy="bio-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:col-start-1">
            <h2 id="bio-title" className="sr-only">Biography</h2>
            <div className="space-y-6 text-[1.125rem] leading-[1.75] text-forest-700">
              <p className="text-xl leading-relaxed text-forest-900 sm:text-[1.375rem]">
                I am a civil engineer based in Kathmandu. My work spans the life of
                infrastructure: designing and building it, keeping it safe from earthquakes
                and floods, rebuilding after disasters and checking whether programmes
                delivered, with geospatial analysis and research running through all of it.
              </p>
              <p>
                I began in 2017 at MRB and Associates, two years after the Gorkha earthquake, in
                structural analysis and design. I carried out seismic vulnerability assessments
                and retrofit designs for schools and health posts under USAID&rsquo;s Nepal
                Reconstruction Engineering Services Project and for a UNDP field office in
                Surkhet, and took part in the structural peer review of the Dharahara tower
                reconstruction.
              </p>
              <p>
                In 2020 I moved from the design office to the field. As a Technical Support and
                Coordination agent with Rolling Plans under UNOPS, on a Government of India-funded
                reconstruction programme in Nuwakot, I guided households and builders through earthquake-resistant
                rebuilding, on-the-job training and the National Reconstruction Authority&rsquo;s
                grant process. From 2021 to 2023 I managed building delivery as a project engineer:
                a mental health facility for Koshish in Pharping, and residential and other projects
                around Chandragiri, Balambu, Dakshindhoka, Kapan and Sokhel. Since 2019 I have consulted
                independently on risk-informed design and municipal disaster and climate resilience
                plans.
              </p>
              <p>
                I then completed an MSc in Disaster Risk Management at the Institute of Engineering,
                Pulchowk Campus (2022–2024). My thesis developed a multi-criteria method for
                ranking the seismic vulnerability of public school buildings, combining structural,
                geotechnical, social and systemic factors.
              </p>
              <p>
                I joined Yachiyo Engineering in November 2023 on a solid waste management project
                covering Kathmandu, Bhaktapur, Lalitpur and Pokhara, and moved onto the JICA-funded
                flood control project based in Biratnagar, working on both for about three months: hydrological analysis, rainfall-runoff and flood
                frequency modelling, and flood inundation mapping reviewed with DWRI, NDRRMA and DHM. In 2026 I led an independent evaluation of
                disaster risk reduction projects for the Social Welfare Council, with fieldwork in
                Pokhara, Kawasoti, Madhyabindu, Bungdikali and Bulingtar.
              </p>
              <p>
                Alongside client work I publish independent analysis of Himalayan hazards, including
                a reconstruction of the August 2026 Rasuwa flood, and build open geospatial tools such
                as <Link href="/terrascope" className="link">TerraScope</Link>. The aim throughout is
                infrastructure that withstands hazards, protects lives and recovers faster.
              </p>
              <Photo id="building-scaffold" sizes="(min-width: 1024px) 56vw, 100vw" className="!mt-10" />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="At a glance">
            <div className="border-t border-forest-900 pt-5 lg:sticky lg:top-28">
              <Label className="text-teal-600">At a glance</Label>
              <MetaList
                className="mt-5"
                items={[
                  { term: "Based in", value: profile.location },
                  { term: "Practice", value: `Civil engineering since ${profile.practiceSince}` },
                  { term: "Registration", value: `${profile.necRegistration.title}, ${profile.necRegistration.council} (No. ${profile.necRegistration.number.replace(/\D/g, "")})` },
                  { term: "Education", value: `${msc.degree}, ${msc.period.split("–")[1]}` },
                  { term: "Languages", value: languages.map((l) => `${l.language} (${l.level.toLowerCase()})`).join(", ") },
                ]}
              />
              <div className="mt-7 flex flex-wrap gap-3">
                {profile.cvUrl && (
                  <ButtonLink href={profile.cvUrl} download>
                    Download CV
                  </ButtonLink>
                )}
                <ButtonLink href="/contact" variant={profile.cvUrl ? "secondary" : "primary"}>
                  Get in touch
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Specialisations */}
      <Section tone="alt" labelledBy="spec-title">
        <SectionHeader label="Specialisations" id="spec-title" title="Four connected areas of practice" />
        <p className="mt-8 max-w-4xl font-mono text-[0.8125rem] leading-relaxed text-forest-700">
          {breadth.join(", ")}
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((a) => (
            <li key={a.id} className="border-t border-forest-900 pt-5">
              <h3 className="text-lg font-semibold text-forest-900">{a.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-forest-700">{a.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The same roles as a scroll story */}
      <CareerJourney afterId="experience" />

      {/* Career */}
      <Section id="experience" labelledBy="exp-title" className="scroll-mt-16">
        <SectionHeader label="Career" id="exp-title" title="Professional experience" lead="Open a role to see what I did, or go straight to its case study." />
        <ol className="mt-10 border-b border-line">
          {experience.map((r) => (
            <li key={r.title} id={`role-${r.start || r.caseStudy}`} className="scroll-mt-28 border-t border-line">
              <article className="grid gap-4 py-7 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-3">
                  <p className="label text-forest-900">{r.period}</p>
                  <p className="mt-1 text-[0.9375rem] text-forest-500">{r.location}</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="text-xl font-semibold leading-snug text-forest-900">{r.title}</h3>
                  <p className="mt-1 text-[0.9375rem] font-medium text-teal-700">
                    {r.employer}
                    {r.project && <span className="font-normal text-forest-700">, {r.project}</span>}
                  </p>
                  {r.bullets.length > 0 && (
                    <details className="role-details mt-2">
                      <summary>
                        <span className="when-closed">Show details</span>
                        <span className="when-open">Hide details</span>
                        <span className="sr-only">: {r.title}, {r.employer}</span>
                      </summary>
                      <ul className="mt-3 max-w-[46rem] space-y-2.5">
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-3 leading-relaxed text-forest-700">
                            <span className="mt-[0.75em] h-px w-4 shrink-0 bg-earth-500" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  {(r.caseStudies || (r.caseStudy ? [r.caseStudy] : [])).length > 0 && (
                    <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                      {(r.caseStudies || [r.caseStudy]).map((slug) => (
                        <ArrowLink key={slug} href={`/portfolio/${slug}`}>
                          {r.caseStudies?.length > 1 ? getProject(slug)?.title : "Case study"}
                          {!(r.caseStudies?.length > 1) && <span className="sr-only">: {getProject(slug)?.title}</span>}
                        </ArrowLink>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      {/* Education & registration */}
      <Section id="education" tone="alt" labelledBy="edu-title" className="scroll-mt-16">
        <SectionHeader label="Education & registration" id="edu-title" title="Qualifications" />
        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {education.map((e) => (
            <article key={e.degree} className="border-t border-forest-900 pt-5">
              <p className="label text-forest-500">{e.period}</p>
              <h3 className="mt-2 text-lg font-semibold text-forest-900">{e.degree}</h3>
              <p className="mt-1 text-[0.9375rem] text-forest-700">{e.institution}</p>
              {e.thesis && (
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-forest-700">
                  <span className="label mb-1 block text-teal-600">Thesis</span>
                  {e.thesis.title.replace(/[“”]/g, "")}.{" "}
                  {e.thesis.description}{" "}
                  {publications[0] && (
                    <Link href="/portfolio/seismic-vulnerability-public-schools-dakchinkali" className="link">Case study</Link>
                  )}
                </p>
              )}
              {e.coursework && (
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-forest-700">
                  <span className="label mb-1 block text-teal-600">Relevant coursework</span>
                  {e.coursework.join(", ")}
                </p>
              )}
            </article>
          ))}
          <article className="border-t border-forest-900 pt-5">
            <p className="label text-forest-500">Professional registration</p>
            <h3 className="mt-2 text-lg font-semibold text-forest-900">{profile.necRegistration.title}</h3>
            <p className="mt-1 text-[0.9375rem] text-forest-700">
              {profile.necRegistration.council}, {profile.necRegistration.number}
            </p>
          </article>
        </div>
      </Section>

      {/* Capabilities */}
      <Section id="capabilities" labelledBy="cap-title" className="scroll-mt-16">
        <SectionHeader label="Technical capabilities" id="cap-title" title="Methods and tools" lead="Grouped by purpose. No proficiency bars; the case studies show how each is used." />
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="border-t border-forest-900 pt-5 sm:col-span-2 lg:col-span-2">
            <h3 className="label text-teal-600">Analytical methods</h3>
            <ul className="mt-4 space-y-2 text-[0.9375rem] text-forest-900">
              {methods.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
          {skillGroups.map((g) => (
            <div key={g.title} className="border-t border-forest-900 pt-5 lg:col-span-1">
              <h3 className="label text-teal-600">{g.title}</h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] text-forest-900">
                {g.skills.map((s) => {
                  const nested = g.nested?.find((n) => n.parent === s);
                  return (
                    <li key={s}>
                      {s}
                      {nested && <span className="text-forest-500"> ({nested.skills.join(", ")})</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" labelledBy="about-cta">
        <div className="flex flex-col gap-6 border-t border-forest-900 pt-8 md:flex-row md:items-end md:justify-between">
          <h2 id="about-cta" className="max-w-xl text-2xl font-semibold leading-snug text-forest-900 sm:text-3xl">
            See the work behind the roles.
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/portfolio">Case studies</ButtonLink>
            <ButtonLink href="/research" variant="secondary">Research &amp; insights</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
