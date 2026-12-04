import Link from "next/link";
import { Container, Label } from "@/components/ui/primitives";

// Static-hosting redirect (GitHub Pages has no server redirects).
// React 19 hoists the <meta> into <head>; the inline script keeps the hash.
// Pair with redirectMetadata() so search engines index only the target.
export function redirectMetadata(to, title) {
  return {
    title,
    robots: { index: false, follow: true },
    alternates: { canonical: to.split("#")[0] || "/" },
  };
}

export default function RedirectStub({ to, label }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)})` }} />
      <Container className="py-24">
        <Label className="text-teal-600">Page moved</Label>
        <p className="mt-4 text-xl text-forest-900">
          This page is now part of <Link href={to} className="link">{label}</Link>.
        </p>
      </Container>
    </>
  );
}
