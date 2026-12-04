import RedirectStub, { redirectMetadata } from "@/components/layout/RedirectStub";

// Retired route: content consolidated into /about#education. Kept so existing links work.
export const metadata = redirectMetadata("/about#education", "Education");

export default function Page() {
  return <RedirectStub to="/about#education" label="About — Education" />;
}
