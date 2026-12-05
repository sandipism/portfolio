// Portfolio categories used for filters, labels and map markers.
// Colours are tuned for contrast on both the ivory page and satellite imagery
// (markers carry a white outline). `label` is the value used in data/projects.js.
export const BASE_STYLE = { label: "Professional base", color: "#334155" }; // slate

export const categories = [
  { id: "flood", label: "Flood Risk & Hydrology", color: "#1D5FA8" }, // blue
  { id: "swm", label: "Solid Waste Management", color: "#2E7D32" }, // green
  { id: "recovery", label: "Disaster Recovery", color: "#C2571A" }, // orange
  { id: "infrastructure", label: "Infrastructure Engineering", color: "#6B3FA0" }, // purple
  { id: "risk", label: "Disaster Risk Assessment", color: "#0F7C78" }, // teal (incl. UNDP assignment)
  { id: "me", label: "Monitoring & Evaluation", color: "#B7791F" }, // amber
  { id: "research", label: "Research", color: "#8F5E26" }, // earth
];

export const categoryByLabel = Object.fromEntries(categories.map((c) => [c.label, c]));
