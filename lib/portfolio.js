import { projects } from "@/data/projects";
import { locations, PRECISION_NOTE } from "@/data/locations";
import { categories, categoryByLabel, BASE_STYLE } from "@/data/mapCategories";

export function orderedProjects() {
  return [...projects].sort((a, b) => (a.featured || 99) - (b.featured || 99));
}

// Research that is not a client assignment but has a mapped reference point.
const extraEntries = [
  {
    slug: "rasuwa-2026-research",
    title: "Reconstructing the 26 August 2026 Rasuwa flood",
    organization: "Independent research article",
    role: "Author",
    period: "2026",
    category: "Research",
    href: "/blog/reconstructing-rasuwa-bhote-koshi-trishuli-flood-2026",
    locationIds: ["rasuwagadhi"],
  },
];

/**
 * Serializable data for the interactive project map.
 * @param {string[]} [onlySlugs] restrict to these projects (case-study pages)
 */
export function buildMapData(onlySlugs) {
  const entries = [
    ...projects.map((p) => ({
      slug: p.slug,
      title: p.title,
      organization: p.organization || p.partner,
      developmentPartner: p.developmentPartner || null,
      role: p.role,
      period: p.period,
      category: p.category,
      href: `/portfolio/${p.slug}`,
      locationIds: p.locationIds || [],
    })),
    ...extraEntries,
  ].filter((e) => e.locationIds.length && (!onlySlugs || onlySlugs.includes(e.slug)));

  const used = new Set(entries.flatMap((e) => e.locationIds));
  if (!onlySlugs) used.add("kathmandu"); // professional base always shown on the full map
  const points = [...used].map((id) => {
    const l = locations[id];
    return {
      id,
      name: l.name,
      lat: l.lat,
      lon: l.lon,
      base: !onlySlugs && Boolean(l.base),
      precisionNote: PRECISION_NOTE[l.precision],
      projects: entries.filter((e) => e.locationIds.includes(id)).map((e) => e.slug),
    };
  });

  const presentCats = new Set(entries.map((e) => e.category));
  return {
    points,
    projects: entries.map((e) => ({ ...e, color: categoryByLabel[e.category]?.color || "#334155" })),
    categories: categories.filter((c) => presentCats.has(c.label)),
    base: BASE_STYLE,
  };
}
