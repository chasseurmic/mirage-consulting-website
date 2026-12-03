// Global site facts. Change contact details here and they update everywhere.

export const site = {
  name: "Mirage Consulting",
  url: "https://mirage.consulting",
  tagline: "We make the mirage real.",
  description:
    "Mirage Consulting designs, builds and runs software, applied AI, 3D and gamified experiences, from first sketch to production. A brand of Mirage Capital Ventures FZE.",
  // TODO: switch to a mirage.consulting mailbox once it exists.
  email: "info@miragecapitalventures.com",
  parent: {
    name: "Mirage Capital Ventures FZE",
    url: "https://miragecapitalventures.com",
  },
  address: {
    line1: "SPC Free Zone",
    city: "Sharjah",
    country: "United Arab Emirates",
  },
  hours: "Sun–Thu · 9:00–18:00 GST",
};

export const hubs = [
  {
    name: "United Arab Emirates",
    role: "Headquarters · client leadership",
    tz: "Asia/Dubai",
    tzLabel: "GST",
  },
  {
    name: "Europe",
    role: "Architecture · delivery management",
    tz: "Europe/Zurich",
    tzLabel: "CET",
  },
  {
    name: "Nepal",
    role: "Engineering · QA · operations",
    tz: "Asia/Kathmandu",
    tzLabel: "NPT",
  },
];

export const process = [
  {
    step: "01",
    name: "Discovery",
    time: "1–3 weeks",
    body: "We map the problem, the people, the data and the constraints. We agree what success looks like in numbers, and choose the engagement model that fits the risk.",
    output: "Scope, baseline metrics, plan and price",
  },
  {
    step: "02",
    name: "Prototype",
    time: "1–4 weeks",
    body: "A working slice on real data: a clickable prototype, a proof of concept or a technical spike. Decisions get made on evidence instead of slides.",
    output: "Working prototype and a go / no-go",
  },
  {
    step: "03",
    name: "Delivery",
    time: "Sprints of 2 weeks",
    body: "Small increments you can verify every sprint. Code, tests, pipelines and documentation are delivered with each increment, not at the end.",
    output: "Production software you own",
  },
  {
    step: "04",
    name: "Operation",
    time: "Ongoing",
    body: "Monitoring, maintenance, support and evolution under clear service levels, with a monthly report that shows what changed and why.",
    output: "SLAs, reports, an evolution backlog",
  },
];

export const engagementModels = [
  {
    name: "Fixed price",
    fit: "Defined scope",
    body: "Assessments, proofs of concept, prototypes and migrations with a clear perimeter. You know the price before we start.",
  },
  {
    name: "Time & materials, capped",
    fit: "Evolving products",
    body: "Flexibility for products that learn as they go, with a spending ceiling you control and transparent weekly reporting.",
  },
  {
    name: "Managed service",
    fit: "Things we run for you",
    body: "A monthly retainer with SLAs for applications, infrastructure and automations, covering monitoring, incidents, maintenance and evolution.",
  },
  {
    name: "Dedicated team",
    fit: "Capacity on demand",
    body: "Engineers, QA and tech leads embedded in your team and tools, managed by us, scaled up or down as the roadmap changes.",
  },
];

export const principles = [
  {
    title: "Prototype before you commit",
    body: "Every engagement starts with something that runs. Real data, real users, real constraints. Then we decide together.",
  },
  {
    title: "Measured, not asserted",
    body: "We agree a baseline and acceptance criteria up front, and report against them. If it doesn't move the number, we say so.",
  },
  {
    title: "AI drafts, humans sign off",
    body: "We use AI to move faster in code, tests and documents. A senior engineer reviews and owns everything that ships.",
  },
  {
    title: "You own everything",
    body: "Code, data models, pipelines, documentation and IP are yours, in your repositories, from the first commit.",
  },
  {
    title: "Secure and private by design",
    body: "GDPR, UAE data-protection rules and least-privilege access are designed in from the first diagram, not bolted on.",
  },
  {
    title: "Vendor-neutral",
    body: "We recommend the tool that fits, not the one with the best commission. Any partnership is declared up front.",
  },
];

export const stackGroups = [
  {
    name: "Software & mobile",
    items: ["TypeScript", "React", "Next.js", "Node.js", "Python", "Java", ".NET", "Swift", "Kotlin", "Flutter"],
  },
  {
    name: "AI & data",
    items: ["Claude", "OpenAI", "Llama", "Mistral", "LangChain", "vLLM", "PyTorch", "Qdrant", "dbt", "Power BI"],
  },
  {
    name: "3D & games",
    items: ["three.js", "WebGL", "WebGPU", "WebXR", "Unity", "Unreal Engine", "Blender", "glTF", "Babylon.js", "Phaser"],
  },
  {
    name: "Cloud & security",
    items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Terraform", "Docker", "Cloudflare", "Grafana", "Entra ID", "Vault"],
  },
];

export const industries = [
  {
    slug: "trade",
    name: "Trade, logistics & supply chain",
    image: "/media/world.webp",
    body: "We are part of a commodity trading group, so we know trade operations from the inside: documents, letters of credit, shipping, inspections and counterparties. We build the platforms and automations that remove friction from them.",
    solutions: [
      "Trade-document automation and e-BL workflows",
      "Shipment tracking portals and customer dashboards",
      "Margin and position reporting across desks",
    ],
  },
  {
    slug: "finance",
    name: "Financial services & insurance",
    image: "/media/finance.webp",
    body: "Regulated, document-heavy and full of legacy systems. That makes it the right place for careful modernisation and applied AI with humans in the loop.",
    solutions: [
      "Claims and onboarding automation with AI",
      "Customer portals on top of core systems",
      "Compliance training that people finish",
    ],
  },
  {
    slug: "retail",
    name: "Retail, e-commerce & consumer brands",
    image: "/media/retail.webp",
    body: "Where experience is the product. We build commerce platforms, loyalty programmes and 3D product experiences that turn browsing into buying.",
    solutions: [
      "3D configurators and virtual showrooms",
      "Gamified loyalty apps",
      "Recommendation and pricing analytics",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & industry",
    image: "/media/automation.webp",
    body: "Machines, ERP and people that rarely talk to each other. We connect them: data from the shop floor, digital twins, and robots that know when to ask.",
    solutions: [
      "Digital twins of plants and lines",
      "Vision-based quality control",
      "Maintenance and field-service apps",
    ],
  },
  {
    slug: "real-estate",
    name: "Real estate, construction & hospitality",
    image: "/media/dubai.webp",
    body: "Selling and operating spaces that people need to see before they believe. Real-time 3D, digital twins and guest apps built for the Gulf and beyond.",
    solutions: [
      "Off-plan 3D walkthroughs and sales galleries",
      "BIM-based digital twins for operations",
      "Guest and tenant apps",
    ],
  },
  {
    slug: "health",
    name: "Healthcare & pharma",
    image: "/media/health.webp",
    body: "Sensitive data and strict rules. We modernise clinical and commercial systems with privacy designed in, and build training people actually complete.",
    solutions: [
      "Legacy system modernisation with GDPR checks",
      "Market and price monitoring",
      "VR and gamified training",
    ],
  },
  {
    slug: "energy",
    name: "Energy & utilities",
    image: "/media/energy.webp",
    body: "Assets spread across vast areas and decades. We bring them into one view with data platforms, twins and mobile tools for the field.",
    solutions: [
      "Asset data platforms and dashboards",
      "Field-force mobile apps",
      "Infrastructure security and resilience",
    ],
  },
  {
    slug: "public",
    name: "Public sector & education",
    image: "/media/education.webp",
    body: "Services people depend on. We help institutions digitise with procurement-ready specifications, accessible design and solid data governance.",
    solutions: [
      "Digital service design and portals",
      "Data governance and reporting",
      "Serious games for learning",
    ],
  },
];
