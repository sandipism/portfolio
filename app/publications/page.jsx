import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: publications are listed on /research. Kept so existing links work.
export const metadata = redirectMetadata("/research#publications", "Publications");

export default function Page() {
  return <RedirectStub to="/research#publications" label="Research & Insights — Publications" />;
}
