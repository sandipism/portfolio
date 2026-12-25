import { projects } from "@/data/projects";
import { locations } from "@/data/locations";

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

/** Projects by place, for the 3D map on the home page. */
function projectPlaces() {
  const entries = [...projects.map((p) => ({ ...p, href: `/portfolio/${p.slug}` })), ...extraEntries]
    .filter((e) => e.locationIds?.length);
  const used = new Set([...entries.flatMap((e) => e.locationIds), "kathmandu"]);
  const points = [...used].map((id) => ({
    id,
    name: locations[id].name,
    lat: locations[id].lat,
    lon: locations[id].lon,
    projects: entries.filter((e) => e.locationIds.includes(id)).map((e) => e.slug),
  }));
  return { points, entries };
}

// Places this close together would overlap on the national relief.
const VALLEY = ["kathmandu", "lalitpur", "bhaktapur", "pharping", "chandragiri", "dakshindhoka", "kapan", "dakchinkali"];

/** Project places for the homepage relief, west to east, valley towns merged. */
export function heroPlaces() {
  const { points, entries } = projectPlaces();
  const pick = (slugs) =>
    entries.filter((e) => slugs.includes(e.slug)).map(({ title, href, period }) => ({ title, href, period }));
  const valley = points.filter((p) => VALLEY.includes(p.id));
  return [
    // These lie beside Kawasoti and have the same project.
    ...points.filter((p) => ![...VALLEY, "madhyabindu", "bungdikali", "bulingtar"].includes(p.id)),
    { id: "valley", name: "Kathmandu Valley", lat: locations.kathmandu.lat, lon: locations.kathmandu.lon, projects: valley.flatMap((p) => p.projects) },
  ]
    .map((p) => ({ id: p.id, name: p.name, lat: p.lat, lon: p.lon, projects: pick(p.projects) }))
    .sort((a, b) => a.lon - b.lon);
}
