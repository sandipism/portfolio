import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: content consolidated into /portfolio. Kept so existing links work.
export const metadata = redirectMetadata("/portfolio", "Projects");

export default function Page() {
  return <RedirectStub to="/portfolio" label="Portfolio" />;
}
