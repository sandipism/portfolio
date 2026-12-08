import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import fs from "fs";
import path from "path";
import PageIntro from "@/components/layout/PageIntro";
import { Section, ButtonLink } from "@/components/ui/primitives";
import { geolabApps } from "@/data/geolab";
import { siteUrl } from "@/lib/metadata";

// TerraScope is an independent repository (sandipism/terrascope) included as a git
// submodule at public/terrascope. This page only introduces and launches it; the
// method, data sources and limitations live in the app and its repository.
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
  title: "TerraScope — Land Suitability Explorer for Nepal",
  description:
    "What is this land suitable for, and why? Pick a site on satellite imagery and get residential, commercial, industrial and agricultural suitability scores with reasons, hazard warnings and confidence.",
  alternates: { canonical: "/terrascope" },
};

export default function TerraScopePage() {
  const version = appVersion();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TerraScope",
    applicationCategory: "Geospatial land suitability tool",
    operatingSystem: "Web browser",
    url: `${siteUrl}/terrascope`,
    description: metadata.description,
    ...(version ? { softwareVersion: version } : {}),
    author: { "@type": "Person", name: "Sandip Acharya", url: `${siteUrl}/about` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <>
      <JsonLd data={[jsonLd, breadcrumbLd([{ name: "Home", path: "/" }, { name: "GeoLab", path: "/geolab" }, { name: "TerraScope", path: "/terrascope" }])]} />
      <PageIntro label="GeoLab · TerraScope" title="What is this land suitable for, and why?" lead={app.description}>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <ButtonLink href={app.launchHref}>Launch TerraScope</ButtonLink>
          <p className="text-[0.9375rem] text-forest-500">
            Free · runs in your browser{version ? ` · version ${version}` : ""}
          </p>
        </div>
      </PageIntro>

      <Section>
        <a
          href={app.launchHref}
          className="group block overflow-hidden rounded border border-forest-900/15 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2"
          aria-label="Launch TerraScope"
        >
          <img
            src={app.image}
            srcSet={`${app.imageSmall} 960w, ${app.image} 1440w`}
            sizes="(min-width: 1280px) 1200px, 100vw"
            alt={app.imageAlt}
            width={1440}
            height={900}
            className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
            fetchPriority="high"
          />
        </a>
        <p className="mt-5 max-w-3xl text-[0.9375rem] text-forest-500">
          Preliminary screening from public data (OpenStreetMap, Terrain Tiles, METEOR, BIPAD, SoilGrids, NARC). Not an
          engineering certification or regulatory approval. Method and limitations:{" "}
          <a href="https://github.com/sandipism/terrascope/blob/main/docs/METHODOLOGY.md" className="link" target="_blank" rel="noopener noreferrer">
            methodology<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </Section>
    </>
  );
}
