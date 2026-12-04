// Site-wide navigation and identity. Single source for Header, Footer, sitemap.
export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/research", label: "Research & Insights" },
  { href: "/geolab", label: "GeoLab" },
  { href: "/contact", label: "Contact" },
];

// Routes that belong to a primary section (used for the active nav state).
export const sectionPrefixes = {
  "/about": ["/about", "/experience", "/education", "/skills"],
  "/portfolio": ["/portfolio", "/projects"],
  "/research": ["/research", "/blog", "/publications"],
  "/geolab": ["/geolab", "/terrascope"],
  "/contact": ["/contact"],
};

export function isActive(href, pathname) {
  if (href === "/") return pathname === "/";
  const prefixes = sectionPrefixes[href] || [href];
  return prefixes.some((p) => pathname === p || pathname?.startsWith(`${p}/`));
}

// Kathmandu, as published in the Rasuwa map's reference layer.
export const baseCoordinates = { lat: 27.7172, lon: 85.324, label: "Kathmandu, Nepal" };
