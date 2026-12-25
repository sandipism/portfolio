// Gazetteer of project locations. Coordinates are representative town,
// municipality or district-headquarters points — GENERAL project locations,
// not project sites. Do not add exact site coordinates without verification.
// precision: "city" | "area" | "municipality" | "district-hq" | "landmark"
export const locations = {
  kathmandu: { name: "Kathmandu", lat: 27.7172, lon: 85.324, precision: "city", base: true },
  lalitpur: { name: "Lalitpur", lat: 27.6588, lon: 85.3247, precision: "city" },
  bhaktapur: { name: "Bhaktapur", lat: 27.671, lon: 85.4298, precision: "city" },
  pharping: { name: "Pharping", lat: 27.614, lon: 85.264, precision: "city" },
  chandragiri: { name: "Chandragiri", lat: 27.677, lon: 85.218, precision: "municipality" },
  dakshindhoka: { name: "Dakshindhoka", lat: 27.722, lon: 85.387, precision: "area" },
  kapan: { name: "Kapan", lat: 27.734, lon: 85.357, precision: "area" },
  dakchinkali: { name: "Dakchinkali", lat: 27.62, lon: 85.265, precision: "municipality" },
  nuwakot: { name: "Nuwakot", lat: 27.9, lon: 85.16, precision: "district-hq" },
  pokhara: { name: "Pokhara", lat: 28.2096, lon: 83.9856, precision: "city" },
  kawasoti: { name: "Kawasoti", lat: 27.6383, lon: 84.124, precision: "municipality" },
  madhyabindu: { name: "Madhyabindu", lat: 27.635, lon: 83.987, precision: "municipality" },
  bungdikali: { name: "Bungdikali", lat: 27.817, lon: 84.06, precision: "municipality" },
  bulingtar: { name: "Bulingtar", lat: 27.807, lon: 84.204, precision: "municipality" },
  biratnagar: { name: "Biratnagar", lat: 26.4525, lon: 87.2718, precision: "city" },
  surkhet: { name: "Surkhet (Birendranagar)", lat: 28.6019, lon: 81.6339, precision: "city" },
  rasuwagadhi: { name: "Rasuwagadhi", lat: 28.2794, lon: 85.3777, precision: "landmark" },
};

export const PRECISION_NOTE = {
  city: "General location (city centre)",
  area: "General location (neighbourhood)",
  municipality: "General location (municipality centre)",
  "district-hq": "General location (district headquarters)",
  landmark: "Reference point",
};
