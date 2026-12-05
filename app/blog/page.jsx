import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: articles are listed on /research. Article pages stay at /blog/[slug].
export const metadata = redirectMetadata("/research#articles", "Articles");

export default function Page() {
  return <RedirectStub to="/research#articles" label="Research & Insights — Articles" />;
}
