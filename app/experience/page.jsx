import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: content consolidated into /about#experience. Kept so existing links work.
export const metadata = redirectMetadata("/about#experience", "Experience");

export default function Page() {
  return <RedirectStub to="/about#experience" label="About — Experience" />;
}
