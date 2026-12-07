// GeoLab registry. Add an entry here to list a new application; pages read
// from this file, so no layout changes are needed.
// status: "live" | "beta" | "experimental" | "archive"
// validation: "experimental" (not validated for engineering use) | "reference"
export const geolabApps = [
  {
    slug: "terrascope",
    name: "TerraScope",
    tagline: "What is this land suitable for, and why? Map-based land suitability for Nepal.",
    description:
      "Pick a site on satellite imagery and get residential, commercial, industrial and agricultural suitability scores with the main reasons, hazard warnings and a confidence level, from public data.",
    audience: "Prospective land buyers, architects, engineers and planners doing early due diligence.",
    status: "beta",
    validation: "experimental",
    href: "/terrascope",
    launchHref: "/terrascope/index.html",
    image: "/images/geolab/terrascope-preview.jpg",
    imageSmall: "/images/geolab/terrascope-preview-960.jpg",
    imageAlt: "TerraScope map with a site on satellite imagery and a dashboard of residential, commercial and agricultural suitability scores",
    tags: ["Land suitability", "Multi-criteria", "Hazards", "OpenStreetMap"],
    dataSources: [
      "Terrain Tiles (AWS Open Data, SRTM-derived, ~30 m)",
      "OpenStreetMap",
      "BIPAD portal incident records",
      "ISRIC SoilGrids 2.0 (250 m)",
      "METEOR landslide susceptibility (2020)",
    ],
  },
  {
    slug: "rasuwa-2026-event-map",
    // Hidden (Dec 2026): the qgis2web export at /event_layout/ does not open
    // reliably. It will be rebuilt as an independent app and added as a git
    // submodule (like TerraScope). Files and data are kept in public/event_layout.
    public: false,
    name: "Rasuwa 2026 Event Map",
    tagline: "Interactive map of the 26 August 2026 Rasuwa–Bhote Koshi–Trishuli flood.",
    description:
      "Reference map for the event reconstruction: collapse source, damming point, river corridor and monitoring stations from the Nepal–China border to Devghat.",
    audience: "Researchers, journalists and practitioners following the Rasuwa event.",
    status: "planned",
    validation: "reference",
    href: "/event_layout/",
    launchHref: "/event_layout/",
    image: null, // previewed with the generated corridor figure (HeroContours)
    tags: ["Event reconstruction", "Leaflet", "Cascading hazards"],
    dataSources: ["Author's compilation for the Rasuwa reconstruction", "Natural Earth"],
  },
];
