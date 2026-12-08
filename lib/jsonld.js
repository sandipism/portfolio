import { siteUrl } from "@/lib/metadata";

export const personId = `${siteUrl}/#person`;

// BreadcrumbList from [{ name, path }]; the last item is the current page.
export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  };
}
