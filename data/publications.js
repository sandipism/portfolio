// Peer-reviewed / conference publications. Only facts from the published
// record and the author's own summary — see REDESIGN_PLAN.md §14 before
// adding abstracts or findings.
export const publications = [
  {
    slug: "multi-criteria-seismic-vulnerability-public-schools",
    type: "Conference paper",
    caseStudy: "seismic-vulnerability-public-schools-dakchinkali",
    title:
      "Multi-Criteria Assessment of Seismic Vulnerability of Public School Buildings",
    authors: [
      "Sandip Acharya",
      "Gokarna Bahadur Motra",
      "Kshitij Charana Shrestha",
    ],
    venue: "Proceedings of the 14th IOE Graduate Conference",
    year: "2023",
    pages: "820–826",
    url: "https://conference.ioe.edu.np/publications/ioegc14/IOEGC-14-123-G3-6-510.pdf",
    description:
      "This study presents a multi-criteria framework for assessing the seismic vulnerability of public school buildings in Dakchinkali Municipality, Nepal. The assessment integrates structural, geotechnical, social, and systemic factors using the Analytic Hierarchy Process (AHP) and Weighted Sum Model (WSM). Six public schools comprising 12 building blocks were assessed using field observations, interviews, surveys, and GIS-based network analysis.",
    tags: [
      "Seismic vulnerability",
      "Critical infrastructure",
      "AHP",
      "Weighted Sum Model",
      "GIS",
      "School safety",
      "Disaster risk reduction",
    ],
  },
];

export function getPublication(slug) {
  return publications.find((p) => p.slug === slug) || null;
}
