import { profile } from "@/data/profile";

const siteUrl = "https://sandip-acharya.com.np";
const ogImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Sandip Acharya — civil engineering, disaster risk and GIS",
};
const siteName = `${profile.name} | Civil Engineer & Disaster Risk Specialist`;

// Google Search Console: paste the content value of the HTML-tag method here
// (or set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION at build time). Not needed when
// the site is verified with the DNS or HTML-file method.
const rawGoogleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "i1dLLvZv_3-uvd0tFqCDTICJBvHq-VgjWKWHuGcWWUY";
// Accept either the bare code or a pasted full <meta ... content="..."> tag.
const googleSiteVerification =
  rawGoogleVerification.match(/content=["']([^"']+)["']/)?.[1] ?? rawGoogleVerification.trim();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${profile.name}`,
  },
  description:
    "Sandip Acharya, civil engineer in Nepal working on disaster risk management, flood risk, GIS and resilient infrastructure.",
  keywords: [
    "Sandip Acharya",
    "Civil Engineer",
    "Disaster Risk Management",
    "Flood Risk",
    "Resilient Infrastructure",
    "Civil Engineer Nepal",
    "GIS",
    "Hazard Mapping",
    "Post-Disaster Recovery",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: siteName,
    description:
      "Engineering resilience in a changing world — disaster risk, flood risk, GIS and resilient infrastructure in Nepal.",
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage.url],
    title: siteName,
    description:
      "Engineering resilience in a changing world — disaster risk, flood risk, GIS and resilient infrastructure in Nepal.",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
};

export { siteUrl, siteName, ogImage };
