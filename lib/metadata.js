import { profile } from "@/data/profile";

const siteUrl = "https://sandip-acharya.com.np";
const ogImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Sandip Acharya — civil engineering, disaster risk and GIS",
};
const siteName = `${profile.name} | Disaster Risk, Flood Risk & GIS Specialist – Nepal`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${profile.name}`,
  },
  description:
    "Civil engineer in Kathmandu working on disaster risk reduction, flood risk and hydrological modelling, GIS and remote sensing, and resilient infrastructure.",
  keywords: [
    "Sandip Acharya",
    "Disaster Risk Reduction",
    "Flood Risk Management",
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
};

export { siteUrl, siteName, ogImage };
