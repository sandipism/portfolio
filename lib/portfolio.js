import { projects } from "@/data/projects";

// Numbered map entries: projects with a published location, plus the Rasuwa
// research corridor (independent article, not a client assignment).
export function mapEntries() {
  const entries = [];
  projects.forEach((p) =>
    (p.locations || []).forEach((loc) =>
      entries.push({ name: loc.name, lon: loc.lon, lat: loc.lat, href: `/portfolio/${p.slug}`, title: p.title, slug: p.slug })
    )
  );
  entries.push({
    name: "Rasuwagadhi",
    lon: 85.3777,
    lat: 28.2794,
    href: "/blog/reconstructing-rasuwa-bhote-koshi-trishuli-flood-2026",
    title: "Reconstructing the 2026 Rasuwa flood (research)",
    anchor: "end",
  });
  return entries.map((e, i) => ({ ...e, number: String(i + 1) }));
}

export function orderedProjects() {
  return [...projects].sort((a, b) => (a.featured || 99) - (b.featured || 99));
}
