import fs from "fs";
import path from "path";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { Section, SectionHeader, Label, ButtonLink, MetaList } from "@/components/ui/primitives";
import ClickToLoadApp from "@/components/geolab/ClickToLoadApp";
import { geolabApps } from "@/data/geolab";
import { siteUrl } from "@/lib/metadata";

// TerraScope is an independent repository (sandipism/terrascope) included as a
// git submodule at public/terrascope. This page only presents and launches it;
// content below follows the app's own README and method file.
const app = geolabApps.find((a) => a.slug === "terrascope");

function appVersion() {
  try {
    const html = fs.readFileSync(path.join(process.cwd(), "public/terrascope/index.html"), "utf8");
    return /TERRASCOPE_VERSION\s*=\s*['"]([^'"]+)['"]/.exec(html)?.[1] || null;
  } catch {
    return null;
  }
}

export const metadata = {
  title: "TerraScope — Preliminary Land Site Screening for Nepal",
  description:
    "TerraScope gives a first look at a plot of land in Nepal from public data: terrain and slope, drainage position, waterways, road access, nearby services, recorded hazard events and soil context, in one printable report.",
  alternates: { canonical: "/terrascope" },
};

const CHECKS = [
  ["Terrain & slope", "Terrain Tiles (AWS Open Data; SRTM-derived, ~30 m)", "Slope bands: gentle < 5°, moderate 5–15°, steep 15–30°, very steep > 30°"],
  ["Drainage position", "Same elevation data", "Site elevation compared with ground within 300 m: lower, similar or higher"],
  ["Waterways", "OpenStreetMap", "Nearest river, stream or canal, distance and height above the channel"],
  ["Road access", "OpenStreetMap", "Nearest motorable road, class and surface as mapped"],
  ["Services nearby", "OpenStreetMap", "Health facilities, schools, emergency services, markets, banks, bus stops, open space"],
  ["Recorded hazard events", "BIPAD portal incident records", "Landslide, flood, inundation, erosion, heavy rainfall, GLOF, avalanche and earthquake records within 5 km"],
  ["Soil context", "ISRIC SoilGrids 2.0 (modelled, 250 m)", "Texture, pH, organic carbon, bulk density, gravel"],
  ["Parcel shape & size", "Your outline", "Area in Nepali units and metric, calculated"],
];

const STEPS = [
  ["Location & use", "Enter coordinates or place a pin on satellite imagery, and choose the intended use."],
  ["Boundary (optional)", "Trace the plot, paste coordinates or upload GeoJSON."],
  ["Review", "A to-scale site plan and a checklist show what is complete or missing."],
  ["Report", "A structured report you can print, save as PDF, or download as text or JSON."],
];

export default function TerraScopePage() {
  const version = appVersion();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TerraScope",
    applicationCategory: "Geospatial screening tool",
    operatingSystem: "Web browser",
    url: `${siteUrl}/terrascope`,
    description: metadata.description,
    ...(version ? { softwareVersion: version } : {}),
    author: { "@type": "Person", name: "Sandip Acharya", url: `${siteUrl}/about` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro label="GeoLab · TerraScope" title="A first look at a plot of land in Nepal, from public data." lead={app.description}>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={app.launchHref} external>Launch TerraScope</ButtonLink>
          <ButtonLink href="#how-it-works" variant="secondary">How it works</ButtonLink>
        </div>
        <p className="mt-6 text-[0.9375rem] text-forest-500">
          Beta · free · runs in your browser, no account{version ? ` · version ${version}` : ""}
        </p>
      </PageIntro>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <ClickToLoadApp
              src={app.launchHref}
              title="TerraScope"
              poster={app.image}
              posterSmall={app.imageSmall}
              posterAlt={app.imageAlt}
            />
            <p className="mt-3 text-sm text-forest-500">
              Works best full screen.{" "}
              <a href={app.launchHref} target="_blank" rel="noopener noreferrer" className="link">
                Open in a new tab<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="lg:col-span-4">
            <MetaList
              className="border-t border-forest-900 pt-6"
              items={[
                { term: "Who it is for", value: app.audience },
                { term: "What it gives you", value: "An organised list of what to check and what to ask next, with the evidence and its source for each section." },
                { term: "Status", value: "Beta. Experimental tool, not validated for engineering design." },
                { term: "Source code", value: "Independent open repository, sandipism/terrascope" },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section id="how-it-works" tone="alt" labelledBy="how-title">
        <SectionHeader index="01" label="Workflow" id="how-title" title="How it works" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-t border-forest-900 pt-5">
              <Label className="text-earth-700">{String(i + 1).padStart(2, "0")}</Label>
              <h3 className="mt-3 text-lg font-semibold text-forest-900">{t}</h3>
              <p className="mt-2 leading-relaxed text-forest-700">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="checks-title">
        <SectionHeader
          index="02"
          label="Method & data"
          id="checks-title"
          title="What it checks"
          lead="All data is fetched directly by your browser from public sources. If one source is unavailable, only its section says so; the rest of the report still works."
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-[0.9375rem]">
            <thead>
              <tr className="border-b border-forest-900">
                <th scope="col" className="py-3 pr-6 font-semibold text-forest-900">Section</th>
                <th scope="col" className="py-3 pr-6 font-semibold text-forest-900">Source &amp; resolution</th>
                <th scope="col" className="py-3 font-semibold text-forest-900">What is reported</th>
              </tr>
            </thead>
            <tbody>
              {CHECKS.map(([s, src, what]) => (
                <tr key={s} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-6 font-medium text-forest-900">{s}</th>
                  <td className="py-3 pr-6 text-forest-700">{src}</td>
                  <td className="py-3 text-forest-700">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-[0.9375rem] text-forest-500">
          Thresholds, search radii and labels live in the app&rsquo;s method file; its version is printed on every report.
        </p>
      </Section>

      <Section tone="alt" labelledBy="limits-title">
        <SectionHeader index="03" label="Interpretation" id="limits-title" title="Limitations and how to read the report" />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4 leading-relaxed text-forest-700">
            {[
              "Elevation is SRTM-derived (~30 m), so slope on small plots and local cuts or fills is not captured.",
              "OpenStreetMap is only as complete as its mapping; a missing road or facility may simply be unmapped.",
              "BIPAD records can share approximate coordinates; the report flags clustered records as approximate.",
              "Soil data is modelled at 250 m and describes topsoil context, not geotechnical conditions.",
              "Flood hazard maps and landslide susceptibility maps are not yet connected.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-earth-500" />
                {t}
              </li>
            ))}
          </ul>
          <div className="border-l-2 border-earth-500 pl-6">
            <p className="label text-earth-700">Disclaimer</p>
            <p className="mt-3 text-lg leading-relaxed text-forest-900">
              TerraScope does not say whether land is safe, unsafe, buildable or suitable. It organises what to check and
              what to ask next. It does not replace site visits, surveys, geotechnical investigation or professional
              judgement.
            </p>
            <p className="mt-5 text-[0.9375rem] text-forest-500">
              Map data © OpenStreetMap contributors (ODbL). Imagery © Esri and its partners. Terrain Tiles via AWS Open Data.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="next-title">
        <div className="flex flex-col gap-6 border-t border-forest-900 pt-6 md:flex-row md:items-center md:justify-between">
          <h2 id="next-title" className="text-2xl font-semibold text-forest-900">Need a site assessment beyond screening?</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/geolab" variant="secondary">All GeoLab tools</ButtonLink>
          </div>
        </div>
        <p className="mt-6 text-[0.9375rem] text-forest-500">
          Related: <Link href="/portfolio" className="link">engineering and disaster risk case studies</Link>.
        </p>
      </Section>
    </>
  );
}
