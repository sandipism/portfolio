import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: content consolidated into /about#capabilities. Kept so existing links work.
export const metadata = redirectMetadata("/about#capabilities", "Skills");

export default function Page() {
  return <RedirectStub to="/about#capabilities" label="About — Capabilities" />;
}
