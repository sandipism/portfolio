// Four strategic pillars consolidating the former competency list.
// `related` links point only to existing work and writing on the site.
export const expertise = [
  {
    id: "flood-climate-risk",
    title: "Flood & Climate Risk",
    summary:
      "Hydrological analysis, flood frequency and rainfall-runoff modelling, and inundation mapping that turn river-basin data into planning-ready evidence.",
    capabilities: ["HEC-HMS", "HEC-RAS", "Flood frequency analysis", "Inundation mapping"],
    related: [
      { label: "River basin flood control masterplan", href: "/portfolio/river-basin-flood-control-master-plan" },
      { label: "Lessons from the 2024 Kathmandu flood", href: "/blog/lesson-from-2024-flood-in-kathmandu" },
    ],
  },
  {
    id: "geospatial-intelligence",
    title: "Geospatial Intelligence",
    summary:
      "GIS, remote sensing and open geodata for hazard mapping, event reconstruction and site screening — built into tools other people can use.",
    capabilities: ["QGIS / ArcGIS", "Google Earth Engine", "SAR processing (SNAP)", "Python"],
    related: [
      { label: "TerraScope land suitability", href: "/terrascope" },
      { label: "Interactive project map of Nepal", href: "/portfolio#project-map" },
    ],
  },
  {
    id: "resilient-infrastructure",
    title: "Resilient Infrastructure",
    summary:
      "Structural analysis, seismic vulnerability assessment and retrofit design for public buildings, grounded in Nepal's building codes.",
    capabilities: ["ETABS", "SAP2000", "SAFE", "Multi-criteria vulnerability (AHP)"],
    related: [
      { label: "Seismic vulnerability of schools & health posts", href: "/portfolio/seismic-vulnerability-schools-health-posts" },
      { label: "Conference paper on school seismic vulnerability", href: "/research#publications" },
    ],
  },
  {
    id: "disaster-preparedness-recovery",
    title: "Disaster Preparedness & Recovery",
    summary:
      "Post-earthquake reconstruction, local disaster and climate resilience planning, and independent evaluation of recovery and response programmes.",
    capabilities: ["Reconstruction support", "LDCRP / DPRP inputs", "Programme evaluation", "Capacity building"],
    related: [
      { label: "Post-earthquake housing reconstruction", href: "/portfolio/post-earthquake-housing-reconstruction" },
      { label: "Rethinking mountain hazards after Rasuwa", href: "/blog/misnamed-and-unmonitored-rethinking-mountain-hazards-after-rasuwa" },
    ],
  },
];
