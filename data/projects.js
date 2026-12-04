// Professional assignments and research, written up as case studies.
//
// SOURCE RULE: every statement here is drawn from data/experience.js,
// data/education.js or data/publications.js. Do not add outcomes, figures,
// client names or locations that are not verified (see REDESIGN_PLAN.md §14).
// Leave a field out rather than guessing — the template hides empty sections.
//
// featured: homepage order (1–4). locations: only published, verifiable places;
// `approx: true` marks a district or municipality centroid.

export const projects = [
  {
    slug: "river-basin-flood-control-master-plan",
    title: "River Basin Flood Control Masterplan",
    role: "Hydrological Analysis, Flood Inundation Mapping and Flood Risk Assessment",
    shortRole: "Assistant Project Engineer – Flood Control and DRR",
    client: "YEC / JICA",
    partner: "Yachiyo Engineering Co., Ltd. · JICA-funded",
    year: "2023–Present",
    period: "Nov 2023 – present",
    status: "Ongoing",
    location: "Nepal",
    category: "Flood & Climate Risk",
    featured: 1,
    description:
      "Hydrological analyses, rainfall-runoff modelling, flood frequency analysis, and flood inundation mapping using hydrodynamic models and GIS tools to inform flood risk assessment and control planning for a major river basin.",
    significance:
      "Hydrological analysis, rainfall-runoff modelling and hydrodynamic flood inundation mapping that turn basin data into planning-ready hazard maps for government and donor stakeholders — reviewed with DWRI, NDRRMA and DHM.",
    problem:
      "Flood control planning for a major river basin needs defensible answers to two questions: how large are the floods the basin should plan for, and which areas do they reach? Those answers have to be reviewed and adopted by the government agencies responsible for water resources, disaster risk and hydrometeorology.",
    contribution: [
      "Hydrological analyses — rainfall-runoff modelling and flood frequency analysis — to inform flood risk assessment and control planning.",
      "Preparation and quality review of flood inundation maps produced with hydrodynamic models and GIS tools.",
      "Collection and management of GIS datasets on river basins, flood-prone areas and catchments.",
      "Coordination with DWRI, NDRRMA and DHM on review, validation and dissemination of hazard and flood risk outputs.",
      "Support for procurement and sub-contracted surveys in line with JICA compliance requirements.",
    ],
    methods: ["Rainfall-runoff modelling", "Flood frequency analysis", "Hydrodynamic modelling", "GIS"],
    deliverables: [
      "Flood inundation maps (preparation and quality review)",
      "GIS datasets for river basins, flood-prone areas and catchments",
      "Hydrological inputs to flood risk assessment and control planning",
    ],
    stakeholders: [
      "Department of Water Resources and Irrigation (DWRI)",
      "National Disaster Risk Reduction and Management Authority (NDRRMA)",
      "Department of Hydrology and Meteorology (DHM)",
    ],
    confidentialityNote:
      "The basin and project name are not published here. Outputs belong to the client and are not reproduced.",
    locations: [],
    related: ["seismic-vulnerability-public-schools-dakchinkali", "independent-engineering-drr-consulting"],
  },
  {
    slug: "independent-evaluation-donor-funded-projects",
    title: "Independent Evaluation of Six Donor-Funded Projects",
    role: "Team Leader – Independent Project Evaluation",
    shortRole: "Team Leader",
    client: "Social Welfare Council",
    partner: "Social Welfare Council (SWC)",
    year: "2026",
    period: "May – Jul 2026",
    status: "Completed",
    location: "Multiple districts, Nepal",
    category: "Disaster Preparedness & Recovery",
    featured: 4,
    scope: "Disaster recovery, agricultural livelihood, disability inclusion and flood response projects",
    description:
      "Led the evaluation of six donor-funded projects across disaster recovery, agricultural livelihood, disability inclusion, and flood response, covering evaluation design, field assessments, stakeholder consultations, and performance review.",
    significance:
      "Led a team assessing six donor-funded projects — disaster recovery, livelihoods, disability inclusion and flood response — for relevance, effectiveness, efficiency, sustainability and impact.",
    problem:
      "Donor-funded projects in disaster recovery, livelihoods, disability inclusion and flood response need independent evidence on whether they were relevant, effective, efficient and sustainable — assessed against the Social Welfare Council's guidelines and each evaluation's Terms of Reference.",
    contribution: [
      "Led evaluation design, field assessments, stakeholder consultations, beneficiary interviews and project performance reviews across multiple districts.",
      "Assessed relevance, effectiveness, efficiency, sustainability, participation and impact through document review, field verification and evidence-based analysis.",
      "Managed the evaluation team, coordinated activities and the reporting process, and developed findings and recommendations.",
    ],
    methods: ["Evaluation design", "Document review", "Field verification", "Beneficiary interviews", "Stakeholder consultation"],
    deliverables: ["Evaluation findings and recommendations per SWC guidelines and Terms of Reference"],
    confidentialityNote:
      "The evaluated projects, implementing organisations and findings are not published here.",
    locations: [],
    related: ["post-earthquake-housing-reconstruction", "river-basin-flood-control-master-plan"],
  },
  {
    slug: "post-earthquake-housing-reconstruction",
    title: "Post-Earthquake Housing Recovery and Reconstruction Support",
    role: "Technical Support and Coordination (TSC) Agent",
    shortRole: "TSC Agent",
    client: "UNOPS / Government of India",
    partner: "Rolling Plans Pvt. Ltd – UNOPS · Government of India-funded reconstruction",
    programme: "Socio-Technical Facilitation Consultation (STFC) Project",
    year: "2020",
    period: "Feb 2020 – Jan 2021",
    status: "Completed",
    location: "Nuwakot, Nepal",
    category: "Disaster Preparedness & Recovery",
    featured: 2,
    description:
      "Field-level technical guidance on earthquake-resistant construction under a government-funded post-disaster recovery programme, including on-the-job training, NRA tranche support, and community awareness-raising on seismic risk.",
    significance:
      "Field technical guidance on earthquake-resistant construction, on-the-job training and skills assessment for builders, and support for households through National Reconstruction Authority processes.",
    problem:
      "Owner-driven housing reconstruction after the 2015 Gorkha earthquake depended on households rebuilding to earthquake-resistant standards and completing National Reconstruction Authority documentation to receive grant tranches. That needed technical guidance on site, trained builders and support with paperwork.",
    contribution: [
      "Field-level technical guidance on earthquake-resistant construction.",
      "Designed and delivered on-the-job training and skills assessments for skilled and unskilled construction labour.",
      "Supported households with National Reconstruction Authority (NRA) tranche disbursement, documentation and building-permit processes.",
      "Led community awareness-raising on seismic risk and resilient construction techniques across municipalities.",
    ],
    methods: ["Earthquake-resistant construction guidance", "On-the-job training", "Skills assessment", "Community awareness"],
    deliverables: [
      "On-the-job training and skills assessments for construction labour",
      "Household support for NRA tranche, documentation and permit processes",
    ],
    locations: [{ name: "Nuwakot", lon: 85.16, lat: 27.9, approx: true }],
    related: ["seismic-vulnerability-schools-health-posts", "independent-evaluation-donor-funded-projects"],
  },
  {
    slug: "seismic-vulnerability-schools-health-posts",
    title: "Seismic Vulnerability Assessment and Design of Schools and Health Posts",
    role: "Civil Engineer",
    shortRole: "Civil Engineer",
    client: "USAID",
    partner: "MRB & Associates · USAID NRSEP",
    programme: "Nepal Reconstruction Engineering Services Project (NRSEP)",
    year: "2017–2019",
    period: "Oct 2017 – Oct 2019",
    status: "Completed",
    location: "Nepal",
    category: "Resilient Infrastructure",
    featured: 3,
    description:
      "Seismic vulnerability assessments and retrofit designs for public institutions including a UNDP field office and multiple schools and health posts under USAID's Nepal Reconstruction Engineering Services Project (NRSEP).",
    significance:
      "Seismic vulnerability assessment and retrofit design for schools, health posts and a UNDP field office, alongside structural peer review of the Dharahara tower reconstruction.",
    problem:
      "After the 2015 earthquake, public buildings that communities depend on in emergencies — schools, health posts, government offices — needed to be assessed for seismic vulnerability and, where required, retrofitted.",
    contribution: [
      "Seismic vulnerability assessments and retrofit designs for public institutions including a UNDP field office and multiple schools and health posts under USAID's NRSEP.",
      "Structural peer review of the historic Dharahara tower reconstruction.",
      "Structural analysis and design of RC and steel buildings to Nepali and international codes, including the Supreme Court of Nepal, Holiday Inn Kathmandu and Kalika Tower.",
    ],
    methods: ["Seismic vulnerability assessment", "Retrofit design", "Structural analysis and design (RC and steel)", "Structural peer review"],
    deliverables: ["Seismic vulnerability assessments", "Retrofit designs", "Structural peer review input (Dharahara)"],
    locations: [],
    related: ["seismic-vulnerability-public-schools-dakchinkali", "post-earthquake-housing-reconstruction"],
  },
  {
    slug: "seismic-vulnerability-public-schools-dakchinkali",
    title: "Multi-Criteria Seismic Vulnerability of Public Schools, Dakchinkali",
    role: "MSc research (Disaster Risk Management)",
    shortRole: "Researcher",
    client: "Institute of Engineering, Pulchowk Campus",
    partner: "MSc thesis · IOE, Tribhuvan University",
    year: "2022–2024",
    period: "MSc 2022–2024 · published 2023",
    status: "Published",
    location: "Dakchinkali Municipality, Kathmandu",
    category: "Resilient Infrastructure",
    description:
      "A multi-criteria framework for assessing the seismic vulnerability of public school buildings in Dakchinkali Municipality, integrating structural, geotechnical, social and systemic factors.",
    significance:
      "A multi-criteria framework that ranks school buildings by seismic vulnerability using structural, geotechnical, social and systemic factors.",
    problem:
      "Structural checks alone do not capture why some schools are more at risk than others. Municipal disaster risk reduction planning needs a ranking that also reflects site conditions, social factors and access.",
    contribution: [
      "Designed the assessment framework and carried out the field study as MSc thesis research.",
      "Assessed six public schools comprising 12 building blocks using field observations, interviews and surveys.",
      "Used GIS-based network analysis for the systemic (access) dimension.",
    ],
    methods: ["Analytic Hierarchy Process (AHP)", "Weighted Sum Model (WSM)", "Field survey", "GIS network analysis"],
    deliverables: ["MSc thesis", "Conference paper, 14th IOE Graduate Conference (2023)"],
    outcomes: [
      "Combined quantitative vulnerability indicators with field survey data to produce risk rankings for evidence-based municipal disaster risk reduction planning.",
    ],
    publication: true,
    locations: [{ name: "Dakchinkali", lon: 85.265, lat: 27.62, approx: true }],
    related: ["seismic-vulnerability-schools-health-posts"],
  },
  {
    slug: "institutional-infrastructure-delivery",
    title: "Institutional Infrastructure Delivery",
    role: "Project Engineer",
    shortRole: "Project Engineer",
    client: "Lattice Design and Developers",
    partner: "Lattice Design and Developers",
    year: "2021–2023",
    period: "Aug 2021 – Sep 2023",
    status: "Completed",
    location: "Kathmandu, Nepal",
    category: "Resilient Infrastructure",
    description:
      "Planning, design coordination, procurement and construction supervision of institutional infrastructure, including facilities for Koshish – National Mental Health Self-Help Organization.",
    significance:
      "Delivery of institutional buildings from design to construction, with technical and construction risks managed alongside a civil-society client serving a vulnerable population.",
    problem:
      "Institutional buildings must be delivered safely, on time and within budget, while coordinating architects, engineers, contractors, clients and local authorities — and, for facilities serving vulnerable people, the client organisation itself.",
    contribution: [
      "Coordinated planning, design, procurement and construction supervision with architects, engineers, contractors, clients and local authorities.",
      "Managed schedules, budgets and contractor performance for timely, cost-effective, quality-compliant delivery.",
      "Identified and mitigated technical, operational and construction risks, including on facilities for Koshish – National Mental Health Self-Help Organization.",
    ],
    methods: ["Project planning and scheduling", "Construction supervision", "Risk management", "Stakeholder coordination"],
    locations: [{ name: "Kathmandu", lon: 85.324, lat: 27.7172 }],
    related: ["independent-engineering-drr-consulting"],
  },
  {
    slug: "independent-engineering-drr-consulting",
    title: "Independent Engineering and DRR Consulting",
    role: "Independent DRR & Engineering Consultant",
    shortRole: "Independent Consultant",
    client: "Private and municipal clients",
    partner: "Self-employed",
    year: "2019–Present",
    period: "Jul 2019 – present",
    status: "Ongoing",
    location: "Kathmandu, Nepal",
    category: "Disaster Preparedness & Recovery",
    description:
      "Technical consulting for residential, institutional and industrial projects, and technical inputs to municipal Local Disaster and Climate Resilience Plans and Disaster Preparedness and Response Plans.",
    significance:
      "Risk-informed design for residential, institutional and industrial projects, and technical input to municipal disaster and climate resilience planning.",
    problem:
      "Building projects and municipal plans both need hazard-aware engineering input: structural safety, flood protection and geotechnical risk at site level, and technical grounding for local disaster and climate resilience plans.",
    contribution: [
      "Technical consulting for planning, design and implementation of residential, institutional and industrial projects, in line with the Nepal Building Code.",
      "Integrated structural safety, flood protection, geotechnical risk assessment and site-specific planning into designs.",
      "Technical inputs to municipal Local Disaster and Climate Resilience Plans (LDCRP) and Disaster Preparedness and Response Plans (DPRP).",
    ],
    methods: ["Risk-informed design", "Nepal Building Code compliance", "Geotechnical risk assessment", "LDCRP / DPRP inputs"],
    locations: [],
    related: ["institutional-infrastructure-delivery", "river-basin-flood-control-master-plan"],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null;
}
