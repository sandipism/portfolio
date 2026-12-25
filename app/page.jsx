import Link from "next/link";
import HimalayaHero from "@/components/play/HimalayaHero";
import Reveal from "@/components/Reveal";
import Photo from "@/components/media/Photo";
import {
  Container,
  Section,
  SectionHeader,
  Label,
  ButtonLink,
  ArrowLink,
  MetaList,
  Figure,
  ExternalIcon,
} from "@/components/ui/primitives";
import { profile } from "@/data/profile";
import { stories } from "@/data/stories";
import { expertise } from "@/data/expertise";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { education } from "@/data/education";
import { geolabApps } from "@/data/geolab";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { thumbFor, imageSize } from "@/lib/images";
import { heroPlaces } from "@/lib/portfolio";
import { siteUrl } from "@/lib/metadata";

export const metadata = {
  title: { absolute: "Sandip Acharya | Civil Engineer & Disaster Risk Specialist" },
  description:
    "Sandip Acharya is a registered civil engineer in Nepal working on disaster risk management, flood risk, GIS and resilient infrastructure. Case studies, research and geospatial tools.",
  alternates: { canonical: "/" },
};

// Links into static files (not Next routes) must be plain anchors.
const isStaticFile = (href) => href.startsWith("/event_layout") || href.endsWith(".html");

function SmartLink({ href, className, children }) {
  return isStaticFile(href) ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function formatMonthYear(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

export default function HomePage() {
  const posts = getAllBlogPosts();
  const [lead, ...restPosts] = posts;
  const selected = [...projects].filter((p) => p.featured).sort((a, b) => a.featured - b.featured).slice(0, 4);
  const terrascope = geolabApps.find((a) => a.slug === "terrascope");
  const msc = education[0];
  const pub = publications[0];
  const leadSize = lead?.coverImage ? imageSize(thumbFor(lead.coverImage)) : null;

  const personId = `${siteUrl}/#person`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/profile/sandip-800.jpg`,
        jobTitle: "Civil Engineer",
        description:
          "Civil engineer in Nepal working on disaster risk management, flood risk, GIS and resilient infrastructure.",
        address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
        nationality: { "@type": "Country", name: "Nepal" },
        sameAs: [profile.linkedin],
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Professional registration",
          name: `${profile.necRegistration.title}, ${profile.necRegistration.council}`,
        },
        knowsAbout: [
          "Civil engineering",
          "Disaster risk management",
          "Flood risk assessment",
          "Hydrological modelling",
          "Geographic information systems",
          "Seismic vulnerability assessment",
          "Resilient infrastructure",
          "Post-disaster reconstruction",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: profile.name,
        description: "Professional website of Sandip Acharya, civil engineer and disaster risk specialist in Nepal.",
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: "Sandip Acharya | Civil Engineer & Disaster Risk Specialist",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/images/profile/sandip-800.jpg` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section aria-labelledby="hero-title" className="on-dark overflow-hidden bg-forest-900 text-ivory-50">
        <HimalayaHero places={heroPlaces()}>
          <h1 id="hero-title" className="text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[3.5rem] lg:text-[4.25rem]">
            Sandip Acharya
          </h1>
          <p className="mt-4 font-display text-[1.5rem] font-semibold leading-[1.2] text-sage-300 sm:text-[1.875rem]">
            Engineering resilience in a changing world.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-ivory-50/85">{profile.positioning}, from Kathmandu.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/portfolio" variant="light">Explore my work</ButtonLink>
            <ButtonLink href="/contact" variant="ghostLight">Get in touch</ButtonLink>
          </div>
        </HimalayaHero>
      </section>

      {/* ───────────────────────── INTRODUCTION ───────────────────────── */}
      <section aria-labelledby="intro-title" className="border-b border-line">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[26rem] lg:max-w-none">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 h-full w-full border border-earth-500/40 sm:-bottom-4 sm:-right-4"
                />
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/images/profile/sandip-480.webp 480w, /images/profile/sandip-800.webp 800w, /images/profile/sandip-1200.webp 1200w"
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 26rem, 90vw"
                  />
                  <img
                    src="/images/profile/sandip-800.jpg"
                    srcSet="/images/profile/sandip-480.jpg 480w, /images/profile/sandip-800.jpg 800w, /images/profile/sandip-1200.jpg 1200w"
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 26rem, 90vw"
                    width={1200}
                    height={1500}
                    alt={`${profile.name} on a construction site, wearing a safety helmet and high-visibility vest`}
                    loading="lazy"
                    decoding="async"
                    className="relative aspect-[4/5] w-full border border-line bg-ivory-100 object-cover"
                  />
                </picture>
              </div>
              <figcaption className="mt-7 text-[0.875rem] text-forest-500">
                On site.{" "}
                <Link href="/portfolio#project-map" className="link">Explore the project map</Link>
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-7">
            <h2 id="intro-title" className="max-w-[20ch] text-[1.75rem] font-semibold leading-[1.15] text-forest-900 sm:text-4xl">
              A civil engineer who works where people and hazards meet.
            </h2>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-forest-700 sm:text-xl sm:leading-relaxed">
              I work at the intersection of engineering, disaster risk, hydrology and
              geospatial science to support safer infrastructure, resilient communities
              and evidence-based decision-making.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {profile.cvUrl ? (
                <ButtonLink href={profile.cvUrl} variant="secondary" download>
                  Download CV
                </ButtonLink>
              ) : (
                <ButtonLink href="/about" variant="secondary">
                  Professional profile
                </ButtonLink>
              )}
            </div>
            <p className="mt-8 text-[0.9375rem] text-forest-500">
              {profile.necRegistration.title}, {profile.necRegistration.council}, {profile.location}
            </p>
          </div>
        </Container>
      </section>

      {/* ───────────────────────── CREDENTIALS ───────────────────────── */}
      <section aria-label="Professional credentials" className="border-b border-line bg-ivory-50">
        <Container>
          <dl className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {[
              {
                term: "Registration",
                value: `${profile.necRegistration.title.replace("Registered ", "")}`,
                detail: `${profile.necRegistration.council}, No. ${profile.necRegistration.number.replace(/\D/g, "")}`,
              },
              {
                term: "Education",
                value: msc.degree,
                detail: "Institute of Engineering, Pulchowk Campus, Tribhuvan University",
              },
              {
                term: "Practice",
                value: `Engineering practice since ${profile.practiceSince}`,
                detail: "Structural design, infrastructure, solid waste, reconstruction, flood risk, evaluation",
              },
              {
                term: "Research",
                value: `${publications.length} conference paper, ${posts.length} technical articles`,
                detail: "Seismic vulnerability, floods, Himalayan cascading hazards",
              },
            ].map((c, i) => (
              <div
                key={c.term}
                className={`py-7 sm:py-9 lg:px-7 ${i === 0 ? "lg:pl-0" : ""} ${i % 2 === 1 ? "sm:pl-7 lg:pl-7" : ""} ${i < 2 ? "sm:border-b sm:border-line lg:border-b-0" : ""}`}
              >
                <dt className="label text-forest-500">{c.term}</dt>
                <dd className="mt-3">
                  <span className="block font-display text-[1.0625rem] font-semibold leading-snug text-forest-900">
                    {c.value}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-forest-500">{c.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line py-5 text-sm text-forest-500">
            <span className="label mr-3 text-forest-700">Programme contexts</span>
            JICA, UNDP, USAID (NRSEP), UNOPS, Government of India reconstruction programme, Social Welfare Council of Nepal
          </p>
        </Container>
      </section>

      {/* ───────────────────────── INTERACTIVE STORIES ───────────────────────── */}
      <Section id="explore" tone="alt" labelledBy="explore-title">
        <SectionHeader
          label="Explore"
          id="explore-title"
          title="Two floods and a career, told on maps."
          lead="Scroll through each one and the map moves with you."
        />
        <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-16">
          {stories.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group block">
                <span className="block overflow-hidden bg-forest-900">
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </span>
                <h3 className="mt-5 text-[1.375rem] font-semibold leading-snug text-forest-900 group-hover:text-teal-700">
                  {s.title}
                </h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-forest-700">{s.text}</p>
                <span className="mt-4 inline-block text-[0.9375rem] font-medium text-teal-600 underline decoration-teal-600/30 underline-offset-[0.22em] group-hover:decoration-teal-700">
                  {s.action}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────────────────────── EXPERTISE ───────────────────────── */}
      <Section id="expertise" labelledBy="expertise-title">
        <SectionHeader
          label="Expertise"
          id="expertise-title"
          title="Four areas where engineering meets risk."
          lead="Each area connects field engineering with data and analysis, and with work you can read or use on this site."
        />
        <div className="mt-12 grid lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Photo id="river-bamboo-works" sizes="(min-width: 1024px) 55vw, 100vw" className="lg:col-span-7 lg:col-start-4" />
        </div>
        <ol className="mt-12 border-b border-line lg:mt-16">
          {expertise.map((area) => (
            <li key={area.id} id={area.id} className="border-t border-line">
              <Reveal className="grid gap-5 py-9 lg:grid-cols-12 lg:gap-12 lg:py-11">
                <div className="lg:col-span-3">
                  <h3 className="text-[1.375rem] font-semibold leading-tight text-forest-900 lg:text-2xl">
                    {area.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[1.0625rem] leading-relaxed text-forest-700">{area.summary}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-forest-500">
                    {area.capabilities.join(", ")}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <p className="label text-forest-500">Related</p>
                  <ul className="mt-3 space-y-2.5">
                    {area.related.map((r) => (
                      <li key={r.href}>
                        <SmartLink href={r.href} className="group inline-flex items-baseline gap-2 text-[0.9375rem] text-teal-600 hover:text-teal-700">
                          <span className="underline decoration-teal-600/30 underline-offset-[0.22em] group-hover:decoration-teal-700">{r.label}</span>
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───────────────────────── SELECTED WORK ───────────────────────── */}
      <Section id="selected-work" tone="alt" labelledBy="work-title">
        <SectionHeader
          label="Selected work"
          id="work-title"
          title="From flood control planning to post-earthquake recovery."
          action={<ArrowLink href="/portfolio">All work</ArrowLink>}
        />
        <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:mt-16">
          {selected.map((p, i) => (
            <Reveal as="article" key={p.slug} delay={(i % 2) * 80} className="flex flex-col border-t border-forest-900 pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <Label className="text-teal-600">{p.category}</Label>
                <span className="label text-forest-500">{p.period}</span>
              </div>
              <h3 className="mt-5 text-[1.375rem] font-semibold leading-snug text-forest-900 sm:text-2xl">
                {p.title}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-forest-700">{p.significance}</p>
              <MetaList
                className="mt-6 grid-cols-2"
                items={[
                  { term: "Role", value: p.role.split("–")[0].trim() },
                  { term: "Location", value: p.location },
                  { term: "Context", value: p.partner },
                ]}
              />
              <div className="mt-auto pt-6">
                <ArrowLink href={`/portfolio/${p.slug}`}>
                  View project<span className="sr-only">: {p.title}</span>
                </ArrowLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── FEATURED INNOVATION ───────────────────────── */}
      <section aria-labelledby="terrascope-title" className="on-dark relative overflow-hidden bg-forest-900 text-ivory-50">
        <div className="topo-texture pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-screen" aria-hidden="true" />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <SectionHeader
            dark
            label="GeoLab"
            id="terrascope-title"
            title="TerraScope: what is this land suitable for, and why?"
          />
          <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-ivory-50/90">{terrascope.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={terrascope.launchHref} variant="light" external>
                  Launch TerraScope
                </ButtonLink>
                <ButtonLink href={terrascope.href} variant="ghostLight">
                  About TerraScope
                </ButtonLink>
              </div>
              <p className="mt-8 border-l-2 border-earth-500 pl-4 text-sm leading-relaxed text-forest-300">
                Preliminary screening from public data, not engineering certification or
                regulatory approval.
              </p>
            </div>
            <div className="lg:col-span-7">
              <Figure
                dark
                number="02"
                caption="TerraScope: pick a site on satellite imagery and get residential, commercial, industrial and agricultural suitability scores with reasons and confidence."
              >
                <picture>
                  <source media="(max-width: 960px)" srcSet={terrascope.imageSmall} />
                  <img
                    src={terrascope.image}
                    alt={terrascope.imageAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full border border-forest-700"
                  />
                </picture>
              </Figure>
              <div className="mt-8 flex flex-col gap-2 border-t border-forest-700 pt-5 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-[0.9375rem] text-ivory-50/85">
                  <span className="label mr-3 text-sage-300">GeoLab</span>
                  Independent geospatial tools, with more in development
                </p>
                <ArrowLink href="/geolab" dark>
                  Explore GeoLab
                </ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────────────────── RESEARCH & INSIGHTS ───────────────────────── */}
      <Section id="research" labelledBy="research-title">
        <SectionHeader
          label="Research & insights"
          id="research-title"
          title="Evidence on Himalayan hazards, floods and safer buildings."
          action={<ArrowLink href="/research">All research</ArrowLink>}
        />
        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
          {lead && (
            <article className="lg:col-span-7">
              <Link href={`/blog/${lead.slug}`} className="group block">
                {lead.coverImage && (
                   
                  <img
                    src={thumbFor(lead.coverImage)}
                    alt={lead.coverImageAlt || ""}
                    width={leadSize.width}
                    height={leadSize.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover grayscale-[15%] transition duration-300 group-hover:grayscale-0"
                  />
                )}
                <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <Label className="text-teal-600">{lead.category} article</Label>
                  <time dateTime={lead.date} className="label text-forest-500">
                    {lead.formattedDate}
                  </time>
                </div>
                <h3 className="mt-3 text-2xl font-semibold leading-snug text-forest-900 group-hover:text-teal-700 sm:text-[1.75rem]">
                  {lead.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-[1.0625rem] leading-relaxed text-forest-700">{lead.excerpt}</p>
                <p className="label mt-4 text-forest-500">{lead.readingTime}</p>
              </Link>
            </article>
          )}

          <div className="lg:col-span-5">
            <ul className="border-b border-line">
              {restPosts.map((post) => (
                <li key={post.slug} className="border-t border-line">
                  <Link href={`/blog/${post.slug}`} className="group block py-6">
                    <div className="flex flex-wrap items-baseline gap-x-4">
                      <Label className="text-teal-600">Article</Label>
                      <time dateTime={post.date} className="label text-forest-500">
                        {formatMonthYear(post.date)}
                      </time>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-forest-900 group-hover:text-teal-700">
                      {post.title}
                    </h3>
                    <p className="label mt-2 text-forest-500">{post.readingTime}</p>
                  </Link>
                </li>
              ))}
              {pub && (
                <li className="border-t border-line">
                  <a href={pub.url} target="_blank" rel="noopener noreferrer" className="group block py-6">
                    <div className="flex flex-wrap items-baseline gap-x-4">
                      <Label className="text-earth-700">Conference paper</Label>
                      <span className="label text-forest-500">{pub.year}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-forest-900 group-hover:text-teal-700">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-sm leading-snug text-forest-500">
                      {pub.authors.join(", ")}. <cite className="not-italic">{pub.venue}</cite>, pp. {pub.pages}
                      <ExternalIcon className="ml-1.5" />
                      <span className="sr-only"> (PDF, opens in a new tab)</span>
                    </p>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </Section>

      {/* ───────────────────────── CLOSING CTA ───────────────────────── */}
      <Section id="collaborate" tone="alt" labelledBy="collab-title">
        <div className="grid gap-12 border-t border-forest-900 pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="collab-title" className="text-[1.75rem] font-semibold leading-[1.15] text-forest-900 sm:text-4xl">
              Have a risk question that needs engineering and evidence?
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a conversation</ButtonLink>
              <ButtonLink href={profile.linkedin} variant="secondary" external>
                LinkedIn
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {[
              ["Technical consulting", "Flood hazard and risk assessment, hydrological analysis, seismic vulnerability and resilient design input."],
              ["Research collaboration", "Himalayan cascading hazards, flood risk, school and infrastructure safety, open geospatial methods."],
              ["Geospatial development", "Site-screening tools and interactive hazard maps built on open data."],
              ["Development assignments", "Evaluation, DRR planning and recovery programmes with government and international partners."],
            ].map(([t, d]) => (
              <li key={t} className="border-t border-line pt-5">
                <h3 className="text-lg font-semibold text-forest-900">{t}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-forest-700">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
