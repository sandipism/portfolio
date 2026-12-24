import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import PageIntro from "@/components/layout/PageIntro";
import HeroContours from "@/components/home/HeroContours";
import { Section, Label, ButtonLink, MetaList, Figure } from "@/components/ui/primitives";
import { geolabApps } from "@/data/geolab";

export const metadata = {
  title: "GeoLab — Geospatial Tools for Hazard & Site Screening in Nepal",
  description:
    "GeoLab collects independent geospatial applications built on public data, starting with TerraScope for land suitability screening in Nepal.",
  alternates: { canonical: "/geolab" },
};

const STATUS = {
  live: "Live",
  beta: "Beta",
  experimental: "Experimental",
  archive: "Archived",
};
const VALIDATION = {
  experimental: "Experimental tool — not validated for engineering design",
  reference: "Reference map — compiled for research communication",
};

export default function GeoLabPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "GeoLab", path: "/geolab" }])} />
      <PageIntro
        label="GeoLab"
        title="Open geospatial tools for understanding hazard and land."
        lead="Independent applications built on public data. They support early questions and research communication; none replaces site investigation or professional engineering judgement."
      />
      <Section>
        <ol className="border-b border-line">
          {geolabApps.filter((a) => a.public !== false).map((app, i) => (
            <li key={app.slug} id={app.slug} className="scroll-mt-28 border-t border-forest-900">
              <article className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <Label className="text-earth-700">{String(i + 1).padStart(2, "0")}</Label>
                    <Label className="text-teal-600">{STATUS[app.status]}</Label>
                  </div>
                  <h2 className="mt-4 text-[1.75rem] font-semibold leading-tight text-forest-900 sm:text-3xl">{app.name}</h2>
                  <p className="mt-3 text-lg text-forest-700">{app.tagline}</p>
                  <p className="mt-4 leading-relaxed text-forest-700">{app.description}</p>
                  <MetaList
                    className="mt-6"
                    items={[
                      { term: "Intended audience", value: app.audience },
                      { term: "Data sources", value: app.dataSources.join("; ") },
                      { term: "Status", value: VALIDATION[app.validation] },
                    ]}
                  />
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={app.launchHref} external>Launch {app.name}</ButtonLink>
                    {app.href !== app.launchHref && (
                      <ButtonLink href={app.href} variant="secondary">Method, data &amp; limitations</ButtonLink>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  {app.image ? (
                    <Figure caption={app.imageAlt}>
                      <picture>
                        {app.imageSmall && <source media="(max-width: 960px)" srcSet={app.imageSmall} />}
                        <img src={app.image} alt={app.imageAlt} width={1440} height={900} loading="lazy" decoding="async" className="h-auto w-full border border-line" />
                      </picture>
                    </Figure>
                  ) : (
                    <Figure caption="Corridor covered by the map: Bhote Koshi and Trishuli rivers below the Nepal–China border." source="Terrain Tiles (SRTM-derived); river lines from the map's own layer.">
                      <HeroContours className="aspect-[4/3] w-full border border-line" />
                    </Figure>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
        <aside aria-labelledby="private-planner" className="mt-10 flex flex-col gap-6 border-l-2 border-teal-600 bg-ivory-100 px-6 py-7 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <Label className="text-teal-600">Private workspace</Label>
            <h2 id="private-planner" className="mt-2 text-2xl font-semibold text-forest-900">Build Up Nepal</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-forest-700">
              Turn a plot boundary into a preliminary floor plan and explore the house in 3D. Owner sign-in required.
            </p>
          </div>
          <ButtonLink href="https://sandipism-geolab-planner.onrender.com/" external className="shrink-0 self-start md:self-center">
            Sign in to planner
          </ButtonLink>
        </aside>
      </Section>
    </>
  );
}
