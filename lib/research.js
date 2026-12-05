// Research & Insights helpers: themes, heading ids, table of contents and
// figure captions for markdown articles.

// Themes group publications and articles by subject. An item belongs to a
// theme when one of its tags matches (case-insensitive). Tags come from the
// article front matter and data/publications.js; nothing here adds claims.
export const THEMES = [
  { id: "flood", label: "Flood risk & hydrology", tags: ["Flood Risk", "Watershed Management"] },
  { id: "mountain", label: "Mountain & cascading hazards", tags: ["Cascading Hazards", "Glacier Hazards", "Hazard Taxonomy"] },
  { id: "seismic", label: "Seismic vulnerability", tags: ["Seismic vulnerability", "School safety"] },
  { id: "warning", label: "Early warning & monitoring", tags: ["Early Warning"] },
  {
    id: "infrastructure",
    label: "Infrastructure & planning",
    tags: ["Critical infrastructure", "Hydropower Infrastructure", "Urban Planning", "Climate Adaptation", "Nature-Based Solutions"],
  },
  { id: "geospatial", label: "Geospatial methods", tags: ["GIS", "GIS & Remote Sensing", "Event Reconstruction"] },
];

export function themesFor(tags = []) {
  const lower = tags.map((t) => t.toLowerCase());
  return THEMES.filter((th) => th.tags.some((t) => lower.includes(t.toLowerCase()))).map((th) => th.id);
}

// Heading ids. One slugger per rendered article so duplicates get -2, -3…
// The same sequence is used to build the table of contents.
export function createSlugger() {
  const seen = new Map();
  return (text) => {
    const base =
      String(text)
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") || "section";
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };
}

function plainText(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

/** h2/h3 headings in document order, with the ids the renderer will assign. */
export function extractHeadings(content) {
  const slug = createSlugger();
  const out = [];
  let fenced = false;
  for (const line of content.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (fenced) continue;
    const m = /^(#{1,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = plainText(m[2]);
    out.push({ level: Math.max(2, m[1].length), text, id: slug(text) });
  }
  return out;
}

/**
 * Turns an image followed by an italic "Figure N: …" paragraph into an image
 * with a title, which the article renderer shows as the figure caption.
 */
export function attachFigureCaptions(content) {
  return content.replace(
    /!\[([^\]]*)\]\(([^)\s]+)\)[ \t]*\n[ \t]*\n[ \t]*[*_]((?:Figure|Fig\.)[^\n]+?)[*_][ \t]*(?=\n|$)/g,
    (_, alt, src, caption) => `![${alt}](${src} "${caption.replace(/"/g, "&quot;")}")`
  );
}

/** Words → whether a table of contents is worth showing. */
export function wantsToc(content, headings) {
  const words = content.trim().split(/\s+/).length;
  return words >= 1200 && headings.filter((h) => h.level === 2).length >= 4;
}
