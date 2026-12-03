import { SectionWrapper, SectionHeading } from "@/components/Section";

export const metadata = {
  title: "TerraScope",
  description:
    "TerraScope — preliminary site screening for land in Nepal from public data: terrain and slope, drainage, waterways, road access and nearby services.",
};

// TerraScope lives in its own repo (sandipism/terrascope), pulled in as a git
// submodule at public/terrascope. It is shown in an iframe so its light theme
// and the site's dark Tailwind styles stay fully isolated.
export default function TerraScopePage() {
  return (
    <SectionWrapper id="terrascope">
      <SectionHeading
        eyebrow="Tool"
        title="TerraScope"
        description="A first look at a plot of land in Nepal from public data: terrain and slope, drainage, waterways, road access and nearby services, in one shareable report."
      />
      <div className="mt-6 text-center">
        <a
          href="/terrascope/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-resilience-500/40 bg-resilience-500/10 px-5 py-2.5 text-sm font-semibold text-resilience-300 transition-colors hover:bg-resilience-500/20"
        >
          Open full app
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <div className="mt-8">
        <iframe
          src="/terrascope/index.html"
          title="TerraScope land screening"
          className="w-full rounded border-0"
          style={{ height: "calc(100vh - 5rem)", minHeight: 900 }}
        />
      </div>
    </SectionWrapper>
  );
}
