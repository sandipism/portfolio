// Scroll story for the About page, in date order. Every statement comes from
// data/experience.js, data/education.js, data/projects.js or the biography in
// app/about/page.jsx; update those first. Places are general, never exact sites.
// at: places the trail visits in this step (keys of data/locations.js, or
// "valley" for the Kathmandu Valley). The last one is where the step rests.
export const careerSteps = [
  {
    kicker: "2017, Kathmandu", at: ["valley"], title: "Starting after the earthquake",
    text: "Two years after the Gorkha earthquake, I join MRB and Associates as a civil engineer. I assess how schools and health posts would hold up in an earthquake and design their retrofits, under a USAID reconstruction project.",
    href: "/portfolio/seismic-vulnerability-schools-health-posts",
  },
  {
    kicker: "2019, Surkhet", at: ["surkhet"], title: "A safer office in the west",
    text: "Also with MRB and Associates, I carry out the seismic assessment and retrofit design for a UNDP field office.",
    href: "/portfolio/seismic-assessment-undp-field-office-surkhet",
  },
  {
    kicker: "Since July 2019, Kathmandu", at: ["valley"], title: "Independent practice",
    text: "I begin consulting on my own: risk-informed building design, and technical input to municipal disaster and climate resilience plans. It continues today.",
    href: "/portfolio/independent-engineering-drr-consulting",
  },
  {
    kicker: "2020, Nuwakot", at: ["nuwakot"], title: "From the design office to the field",
    text: "With Rolling Plans under UNOPS, I guide households and builders through earthquake-resistant rebuilding, train construction workers on the job and help families through the reconstruction grant process.",
    href: "/portfolio/post-earthquake-housing-reconstruction",
  },
  {
    kicker: "2021 to 2023, Kathmandu Valley", at: ["valley"], title: "Getting buildings built",
    text: "As project engineer at Lattice Design and Developers, I manage delivery of a mental health facility for Koshish in Pharping, and residential and other projects around Chandragiri, Balambu, Dakshindhoka, Kapan and Sokhel.",
    href: "/portfolio/institutional-infrastructure-delivery",
  },
  {
    kicker: "2022 to 2024, Kathmandu Valley", at: ["valley"], title: "Which schools are most at risk?",
    text: "For my MSc in Disaster Risk Management at Pulchowk Campus, I assess six public schools in Dakchinkali and develop a way to rank their seismic vulnerability. The work is published in 2023.",
    href: "/portfolio/seismic-vulnerability-public-schools-dakchinkali",
  },
  {
    kicker: "From November 2023, Kathmandu Valley and Pokhara", at: ["valley", "pokhara"], title: "Waste in four cities",
    text: "I join Yachiyo Engineering on a solid waste management project covering Kathmandu, Bhaktapur, Lalitpur and Pokhara.",
    href: "/portfolio/solid-waste-management-yachiyo",
  },
  {
    kicker: "Ongoing, Biratnagar", at: ["biratnagar"], title: "Planning for floods",
    text: "On a JICA-funded flood control project, still with Yachiyo, I model rainfall, runoff and flood frequency, and prepare flood maps reviewed with national agencies.",
    href: "/portfolio/river-basin-flood-control-master-plan",
  },
  {
    kicker: "May to July 2026, Pokhara to Kawasoti", at: ["pokhara", "kawasoti"], title: "Did the projects work?",
    text: "For the Social Welfare Council, I lead an independent evaluation of DRR projects, with field visits and interviews in Pokhara, Kawasoti, Madhyabindu, Bungdikali and Bulingtar.",
    href: "/portfolio/independent-evaluation-donor-funded-projects",
  },
  {
    kicker: "August 2026, Rasuwa", at: ["rasuwagadhi"], title: "Reconstructing a flood",
    text: "After the 26 August flood on the Bhote Koshi and Trishuli, I publish an independent reconstruction of what happened and what is still uncertain.",
    href: "/blog/reconstructing-rasuwa-bhote-koshi-trishuli-flood-2026", link: "Read the article",
  },
  {
    kicker: "Today", at: [], title: "One practice, across Nepal",
    text: "Designing, building, rebuilding, planning and evaluating, all with one aim: infrastructure that withstands hazards, protects lives and recovers faster.",
  },
];
