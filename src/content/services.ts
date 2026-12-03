// Every capability page is generated from this file.

export type Pillar = "build" | "transform" | "run";

export interface Service {
  slug: string;
  pillar: Pillar;
  index: string;
  name: string;
  short: string;
  kicker: string;
  summary: string;
  media: { image: string; video?: string; alt: string };
  outcomes: string[];
  capabilities: { title: string; body: string }[];
  deliverables: string[];
  useCases: { sector: string; title: string; body: string }[];
  stackLabel?: string;
  stack: string[];
  journey: { name: string; body: string }[];
  faqs: { q: string; a: string }[];
  demo?: "city" | "quest" | "agent";
  related: string[];
}

export const pillars: Record<Pillar, { name: string; line: string }> = {
  build: { name: "Build", line: "Products and experiences" },
  transform: { name: "Transform", line: "Processes and decisions" },
  run: { name: "Run", line: "Platforms and teams" },
};

export const services: Service[] = [
  // ───────────────────────────── BUILD ─────────────────────────────
  {
    slug: "software",
    pillar: "build",
    index: "01",
    name: "Custom Software & Platforms",
    short: "Software & Mobile",
    kicker: "Web platforms, SaaS products and mobile apps, engineered to last.",
    summary:
      "We design and build the software your business runs on: customer-facing platforms, internal tools, SaaS products and native mobile apps. Small, verifiable increments, clean architecture, and documented code you own from day one.",
    media: { image: "/media/code.webp", video: "/media/code.mp4", alt: "Code reflected in a developer's glasses" },
    outcomes: [
      "Working software every two weeks, not a big-bang launch",
      "Architecture that scales with users, data and teams",
      "Code, pipelines and documentation that you own",
    ],
    capabilities: [
      {
        title: "Product discovery & UX",
        body: "Workshops, user journeys, clickable prototypes and design systems that turn an idea into a backlog engineers can estimate and users can test before a line of production code exists.",
      },
      {
        title: "Web platforms & portals",
        body: "Customer portals, marketplaces, booking engines and e-commerce, built on fast, accessible front ends and back ends designed for the load you will have next year, not just this one.",
      },
      {
        title: "SaaS & multi-tenant products",
        body: "Subscription billing, roles and permissions, tenant isolation, audit trails, and the admin consoles that make a product operable by the people who run it every day.",
      },
      {
        title: "Native & cross-platform mobile",
        body: "iOS in Swift and Android in Kotlin, or React Native and Flutter when one codebase is the smarter bet. Offline mode, push notifications, analytics and store releases are handled too.",
      },
      {
        title: "APIs & integrations",
        body: "REST, GraphQL and event-driven APIs, documented with OpenAPI, plus integrations with ERP, CRM, payment gateways, logistics providers and identity systems.",
      },
      {
        title: "AI-accelerated prototyping",
        body: "AI coding tools take an idea to a clickable, testable prototype in days. Senior engineers then review, harden and own every line before anything reaches production.",
      },
      {
        title: "Quality engineering",
        body: "Unit, integration and end-to-end tests, code review on every change, and CI/CD from the first sprint, so releasing is routine instead of an event.",
      },
    ],
    deliverables: [
      "Product backlog and architecture decision records",
      "Design system and UI kit",
      "Source code in your repository",
      "CI/CD pipelines and infrastructure as code",
      "Automated test suites",
      "Technical and user documentation",
      "Release, support and evolution plan",
    ],
    useCases: [
      {
        sector: "Insurance & finance",
        title: "Self-service customer portal",
        body: "Policies, claims tracking and document upload in one place, integrated with the core systems so nobody re-types anything.",
      },
      {
        sector: "Trade & distribution",
        title: "B2B ordering platform",
        body: "Customer-specific catalogues and price lists, order tracking and two-way ERP synchronisation.",
      },
      {
        sector: "Industry & utilities",
        title: "Field-service mobile app",
        body: "Work orders, checklists, photos and signatures captured offline in the field and synced when the connection returns.",
      },
      {
        sector: "Start-ups & corporate ventures",
        title: "MVP for a new venture",
        body: "A focused first version, built in weeks to validate demand with real users and designed to grow instead of being thrown away.",
      },
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "Java", ".NET", "Swift", "Kotlin", "React Native", "Flutter", "PostgreSQL", "GraphQL"],
    journey: [
      { name: "Discovery & prototype", body: "Fixed price. Scope, architecture and a clickable or working prototype." },
      { name: "Build in increments", body: "Two-week sprints you verify, on a capped time-and-materials or fixed scope." },
      { name: "Launch & evolve", body: "Release, monitoring and a budgeted evolution backlog under a monthly retainer." },
    ],
    faqs: [
      {
        q: "Who owns the code?",
        a: "You do. Ownership and IP transfer are written into the contract, and the code lives in your repository from the first commit.",
      },
      {
        q: "How do you use AI in development?",
        a: "AI tools write first drafts, tests and boilerplate so we move faster. Every change is reviewed, tested and signed off by a senior engineer before it ships, and we can report which parts were AI-assisted.",
      },
      {
        q: "Can you take over an existing codebase?",
        a: "Yes. We start with a technical assessment of architecture, code quality, security and dependencies, then propose a plan to stabilise and evolve it. See Legacy modernisation.",
      },
      {
        q: "Web app or native app?",
        a: "It depends on device features, offline needs, distribution and budget. We recommend one during Discovery, with the trade-offs written down.",
      },
    ],
    related: ["ai", "cloud-security", "teams"],
  },
  {
    slug: "ai",
    pillar: "build",
    index: "02",
    name: "Applied AI & Agents",
    short: "Applied AI",
    kicker: "AI that runs inside real processes, with people in control.",
    summary:
      "We design, build and operate AI systems that do measurable work: agents that read documents and act in your ERP, assistants grounded on your own knowledge, and private models that never send data outside your infrastructure. We start with one real use case and a baseline, not a slide deck.",
    media: { image: "/media/network.webp", video: "/media/network.mp4", alt: "A constellation of connected data points" },
    outcomes: [
      "A fixed-price proof of concept on your real data",
      "Accuracy and time saved measured against a baseline",
      "Human review built in wherever decisions matter",
    ],
    capabilities: [
      {
        title: "Document intelligence",
        body: "Contracts, invoices, claims, orders and technical dossiers are classified, extracted and validated, with every field traceable back to the page it came from.",
      },
      {
        title: "Agentic workflows",
        body: "Agents that open a case, match an order or draft a reply inside your ERP, CRM or ticketing system, with approval gates for anything critical.",
      },
      {
        title: "Knowledge assistants",
        body: "Retrieval-augmented assistants that answer from verified internal sources (policies, manuals, past projects) and cite the document and page behind every answer.",
      },
      {
        title: "Private & on-premise AI",
        body: "Open-weight language models running on your own hardware or a sovereign cloud, for teams whose data cannot go to public AI services.",
      },
      {
        title: "Conversational interfaces",
        body: "Customer and employee assistants on the web, WhatsApp, Teams or voice, connected to the systems that actually hold the answers.",
      },
      {
        title: "Computer vision & physical AI",
        body: "Inspection, counting and quality control from cameras, and decision software for robotic arms that acts when confident and asks an operator when it isn't.",
      },
      {
        title: "AI readiness & governance",
        body: "Use-case discovery, data readiness, risk assessment and policies aligned with GDPR, the EU AI Act and UAE data-protection rules.",
      },
    ],
    deliverables: [
      "Use-case assessment with baseline metrics",
      "Proof of concept on real documents and data",
      "Production integration with your systems",
      "Evaluation suite and monitoring dashboard",
      "Human-in-the-loop review interface",
      "Model, prompt and data documentation",
      "Operating runbook",
    ],
    useCases: [
      {
        sector: "Insurance",
        title: "Claims intake",
        body: "Notifications classified, the policy checked, the case opened with fields pre-filled, and edge cases routed to a handler.",
      },
      {
        sector: "Trade & distribution",
        title: "Order matching",
        body: "Purchase orders read from email, matched against ERP data, and discrepancies flagged before anyone confirms.",
      },
      {
        sector: "Manufacturing",
        title: "Technical knowledge base",
        body: "Engineers query manuals and dossiers in plain language and get answers that cite the exact page.",
      },
      {
        sector: "Legal & procurement",
        title: "Contract register",
        body: "Parties, dates, amounts and renewal terms extracted into a register, with alerts before every deadline.",
      },
    ],
    stack: ["Claude", "OpenAI", "Llama", "Mistral", "Nemotron", "LangChain", "vLLM", "Ollama", "PyTorch", "Qdrant", "pgvector", "Python"],
    journey: [
      { name: "Use-case scan", body: "Fixed price. We rank candidate use cases by value, feasibility and data readiness." },
      { name: "Proof of concept", body: "Fixed price, on real documents, integrated with your systems from the first increment." },
      { name: "Rollout & operation", body: "Production deployment, monitoring and continuous evaluation under a retainer." },
    ],
    faqs: [
      {
        q: "Will our data be used to train public models?",
        a: "No. We use enterprise API terms that exclude training, or run open-weight models entirely on your infrastructure when data must not leave it.",
      },
      {
        q: "How do you measure whether it works?",
        a: "Before we build, we agree a baseline and acceptance criteria (accuracy per field, time per case, manual interventions) and measure the proof of concept against them.",
      },
      {
        q: "What happens when the AI is unsure?",
        a: "It says so. Confidence thresholds route uncertain cases to a person, and every decision is logged for audit.",
      },
      {
        q: "Do we need a data lake first?",
        a: "Usually not. Most document and workflow use cases start from the systems and archives you already have.",
      },
    ],
    demo: "agent",
    related: ["automation", "data", "software"],
  },
  {
    slug: "3d-xr",
    pillar: "build",
    index: "03",
    name: "3D, XR & Real-time Experiences",
    short: "3D & XR",
    kicker: "Interactive 3D on the web, in the headset and on the factory floor.",
    summary:
      "We build real-time 3D experiences that explain, sell and simulate: product configurators that run in the browser, digital twins of buildings and plants, virtual showrooms, and AR and VR training people actually finish. Engineered for everyday devices, not just demo rigs.",
    media: { image: "/media/xr.webp", video: "/media/xr.mp4", alt: "A woman wearing luminous mixed-reality glasses" },
    outcomes: [
      "3D that loads fast in an ordinary browser",
      "Experiences wired to live data and your catalogue",
      "One pipeline from CAD and scans to web, mobile and headset",
    ],
    capabilities: [
      {
        title: "Product configurators",
        body: "Real-time 3D configurators with materials, options and pricing rules, connected to your catalogue, CPQ and checkout, so what the customer builds is exactly what gets ordered.",
      },
      {
        title: "Digital twins",
        body: "Interactive 3D models of buildings, plants and infrastructure fed with IoT and operational data. Monitor, simulate and plan in one shared view.",
      },
      {
        title: "Virtual showrooms & events",
        body: "Explorable spaces for launches, real estate and retail, opened from a link, with analytics on what visitors look at and for how long.",
      },
      {
        title: "AR & mixed reality",
        body: "Place products in a room, overlay instructions on equipment and guide technicians step by step on phones, tablets and headsets.",
      },
      {
        title: "VR training & simulation",
        body: "Safety drills, procedures and soft-skills scenarios in immersive VR, with scoring and reporting for trainers and safety managers.",
      },
      {
        title: "3D content pipeline",
        body: "From CAD, BIM, photogrammetry and scans to optimised real-time assets: retopology, texturing, compression (glTF, Draco, KTX2) and levels of detail.",
      },
      {
        title: "Visualisation & animation",
        body: "Photoreal stills, animations and interactive walkthroughs for products and projects that don't exist yet.",
      },
    ],
    deliverables: [
      "Interactive prototype in the browser",
      "Optimised 3D asset library (glTF / USD)",
      "Web, mobile or headset application",
      "Data and API integration",
      "Performance budget and device test report",
      "Content tools for non-technical editors",
    ],
    useCases: [
      {
        sector: "Retail & manufacturing",
        title: "Product configurator",
        body: "Customers build their product in 3D, see the price update live and send a precise, valid order.",
      },
      {
        sector: "Real estate & hospitality",
        title: "Off-plan walkthrough",
        body: "Buyers walk through units and amenities before construction, from a phone or a sales-gallery screen.",
      },
      {
        sector: "Energy & industry",
        title: "Plant digital twin",
        body: "Operators see live sensor data on a 3D model of the site and rehearse maintenance before going on the floor.",
      },
      {
        sector: "Logistics & construction",
        title: "VR safety training",
        body: "Trainees practise high-risk procedures safely, with completion and error data for HR and safety teams.",
      },
    ],
    stack: ["three.js", "WebGL", "WebGPU", "React Three Fiber", "Babylon.js", "Unity", "Unreal Engine", "WebXR", "glTF", "USD", "Blender", "Draco", "KTX2"],
    journey: [
      { name: "Concept & look-dev", body: "Fixed price. Art direction, interaction design and a performance budget, proven in a prototype." },
      { name: "Production sprints", body: "Assets, application and integrations built and tested on real devices." },
      { name: "Launch & live content", body: "Hosting, analytics and content updates, so the experience keeps evolving." },
    ],
    faqs: [
      {
        q: "Will it work on mobile?",
        a: "Yes. We set a performance budget per device class at the start and test on real mid-range phones, not only on workstations.",
      },
      {
        q: "We already have CAD files. Can you use them?",
        a: "Usually. CAD and BIM data are converted and optimised for real time, and we keep the pipeline so updates to the source flow through.",
      },
      {
        q: "Do we need headsets for XR?",
        a: "No. Many experiences run in the browser or as AR on phones. Headsets make sense for immersive training and simulation.",
      },
      {
        q: "Web or game engine?",
        a: "Web (three.js, WebGL, WebGPU) for reach and instant access; Unity or Unreal for heavyweight simulation and headset apps. We often combine them.",
      },
    ],
    demo: "city",
    related: ["gamification", "software", "data"],
  },
  {
    slug: "gamification",
    pillar: "build",
    index: "04",
    name: "Gamification & Serious Games",
    short: "Gamification",
    kicker: "Mechanics from games, applied to the behaviours that matter to your business.",
    summary:
      "We design and build gamified products and serious games that change behaviour: loyalty programmes customers enjoy, onboarding and training people finish, and engagement loops that keep teams and communities active. Grounded in behavioural design, measured with real analytics.",
    media: { image: "/media/controller.webp", video: "/media/controller.mp4", alt: "Hands holding a game controller in red and blue light" },
    outcomes: [
      "A game design tied to measurable KPIs",
      "Mechanics that reward the right behaviour, not just clicks",
      "Live-ops tools that keep the experience fresh",
    ],
    capabilities: [
      {
        title: "Engagement & game design",
        body: "We map the behaviours you want, design the loop of goals, feedback, progression and rewards, and playtest it on paper before writing a line of code.",
      },
      {
        title: "Loyalty & customer engagement",
        body: "Challenges, streaks, tiers, collectibles and rewards inside your app or website, connected to your CRM and loyalty data.",
      },
      {
        title: "Learning & onboarding",
        body: "Gamified learning paths, quizzes and simulations that turn compliance and product training into something people actually finish.",
      },
      {
        title: "Workforce & sales motivation",
        body: "Missions, leaderboards and team challenges for sales, operations and contact centres, designed to build momentum without toxic competition.",
      },
      {
        title: "Serious games & advergames",
        body: "Browser and mobile games that teach, recruit or launch a product, from short campaign games to full simulations.",
      },
      {
        title: "Live-ops & analytics",
        body: "Admin consoles to launch seasons and challenges, plus dashboards on retention, completion and real behaviour change.",
      },
      {
        title: "Fairness & reward economics",
        body: "Server-side validation, fraud detection and reward budgets that stay sustainable as the community grows.",
      },
    ],
    deliverables: [
      "Behaviour map and game design document",
      "Paper and clickable prototypes",
      "Gamification engine and admin console",
      "Integrations with your app, CRM and loyalty",
      "Analytics dashboards",
      "Live-ops playbook",
    ],
    useCases: [
      {
        sector: "Retail & hospitality",
        title: "Loyalty that feels like play",
        body: "Missions and collectible rewards that drive repeat visits and app usage.",
      },
      {
        sector: "Financial services",
        title: "Compliance training",
        body: "Short, scored scenarios replace slide decks; managers see completion and knowledge gaps per team.",
      },
      {
        sector: "Any sector",
        title: "Quest-based onboarding",
        body: "A new hire's first month as a quest line: tools, people and processes unlocked step by step.",
      },
      {
        sector: "Engineering & tech",
        title: "Recruitment game",
        body: "A browser challenge that shows off your culture and pre-qualifies candidates.",
      },
    ],
    stack: ["Unity", "three.js", "Phaser", "PixiJS", "React", "Node.js", "Redis", "PostgreSQL", "Firebase", "Amplitude", "Mixpanel"],
    journey: [
      { name: "Behaviour & game design", body: "Fixed price. Target behaviours, the core loop and a playable paper or digital prototype." },
      { name: "Build & integrate", body: "Engine, content and integrations, playtested with real users along the way." },
      { name: "Live-ops", body: "Seasons, new challenges and tuning guided by analytics, under a retainer." },
    ],
    faqs: [
      {
        q: "Isn't gamification just points and badges?",
        a: "Points and badges are the visible part. The real work is choosing which behaviour to reward, designing a progression that stays meaningful, and measuring whether the behaviour actually changed.",
      },
      {
        q: "Can it plug into our existing app?",
        a: "Yes. We usually build a gamification layer with APIs and SDKs that your existing web and mobile apps call.",
      },
      {
        q: "How do you keep people engaged after launch?",
        a: "With live-ops: seasons, new challenges and reward rotations managed from an admin console and guided by analytics.",
      },
      {
        q: "What about privacy?",
        a: "Leaderboards and social features are opt-in where appropriate, and data handling follows GDPR and UAE data-protection rules.",
      },
    ],
    demo: "quest",
    related: ["3d-xr", "software", "strategy"],
  },

  // ─────────────────────────── TRANSFORM ───────────────────────────
  {
    slug: "strategy",
    pillar: "transform",
    index: "05",
    name: "Digital Transformation Strategy",
    short: "Strategy",
    kicker: "A roadmap you can execute, written by people who build.",
    summary:
      "We help leadership teams decide what to digitise, in which order and with which partners. Assessments, roadmaps and business cases grounded in how your operations really work, delivered by a team that can also execute them.",
    media: { image: "/media/team-wall.webp", alt: "A team arranging sticky notes on a glass wall" },
    outcomes: [
      "A prioritised roadmap with costs, owners and milestones",
      "Business cases finance can sign off",
      "Quick wins delivered while the long-term plan starts",
    ],
    capabilities: [
      {
        title: "Digital maturity assessment",
        body: "Interviews, process walk-throughs and a systems inventory that show where time, money and data are being lost, and what is already working.",
      },
      {
        title: "Roadmap & business case",
        body: "Initiatives prioritised by value and effort, with budgets, dependencies, risks and the KPIs that will prove progress quarter by quarter.",
      },
      {
        title: "AI opportunity scan",
        body: "A structured search for AI use cases across the business, ranked by value, feasibility and data readiness, with the first proof of concept scoped.",
      },
      {
        title: "Architecture & vendor selection",
        body: "Target architecture, build-versus-buy decisions and vendor-neutral selection of ERP, CRM and platforms, including RFP preparation and scoring.",
      },
      {
        title: "IT governance & operating model",
        body: "Roles, processes, budgets and policies for running technology, including security, data and AI governance.",
      },
      {
        title: "Change & adoption",
        body: "Training, communication and champion networks, so new tools are used the way they were designed to be.",
      },
      {
        title: "AI day for leadership teams",
        body: "A hands-on day where your team connects AI to its own tools and real tasks, and leaves with working examples and a prioritised shortlist.",
      },
    ],
    deliverables: [
      "Current-state assessment",
      "Target architecture",
      "Prioritised roadmap",
      "Business cases and budget",
      "Governance and operating model",
      "Vendor shortlist and RFP pack",
    ],
    useCases: [
      {
        sector: "Trade & distribution",
        title: "From spreadsheets to systems",
        body: "A family-owned group moves from email and spreadsheets to integrated ERP, CRM and reporting, in phased steps.",
      },
      {
        sector: "Financial services",
        title: "Claims digitisation roadmap",
        body: "A plan for claims automation and AI that respects regulatory constraints and existing core systems.",
      },
      {
        sector: "Manufacturing",
        title: "Connected operations plan",
        body: "Shop-floor data, maintenance and quality brought into one programme with clear owners.",
      },
      {
        sector: "Public sector & education",
        title: "Service digitisation",
        body: "A digitisation and data-governance plan with procurement-ready specifications.",
      },
    ],
    stackLabel: "Methods we draw on",
    stack: ["Value-stream mapping", "Jobs to be done", "Wardley maps", "OKRs", "TOGAF-style architecture", "ITIL", "ISO 27001", "EU AI Act"],
    journey: [
      { name: "Assessment", body: "Fixed price and fixed scope, typically a few weeks." },
      { name: "Roadmap & cases", body: "Prioritised initiatives, budgets and governance, reviewed with leadership." },
      { name: "First wins", body: "One or two quick wins delivered while the programme is set up." },
    ],
    faqs: [
      {
        q: "Do you only advise, or also implement?",
        a: "Both. Strategy is often where we start, but our teams can build and run what the roadmap describes, or support the vendors you choose.",
      },
      {
        q: "Are you tied to specific vendors?",
        a: "No. We are vendor-neutral and declare any partnership up front.",
      },
      {
        q: "How long does an assessment take?",
        a: "Typically a few weeks, depending on scope and on how many sites and teams are involved. Scope and price are fixed before we start.",
      },
      {
        q: "What exactly is an AI day?",
        a: "A practical one-day session: we bring the tools, your team brings real tasks, and together we build working examples and a shortlist of use cases worth pursuing.",
      },
    ],
    related: ["ai", "data", "automation"],
  },
  {
    slug: "automation",
    pillar: "transform",
    index: "06",
    name: "Process & Digital Automation",
    short: "Automation",
    kicker: "Less copy-paste, fewer errors, faster cycles.",
    summary:
      "We automate the work between your systems: approvals, documents, data entry and notifications. From CRM and office automation to integrations, RPA and robotics, we connect the tools you already own so people spend their time on decisions, not data entry.",
    media: { image: "/media/automation.webp", video: "/media/automation.mp4", alt: "An automated pick-and-place machine at work" },
    outcomes: [
      "Hours of manual work removed from recurring processes",
      "Systems that exchange data without re-typing",
      "Automations that are monitored, documented and owned",
    ],
    capabilities: [
      {
        title: "Workflow & approvals",
        body: "Requests, approvals, purchase orders and onboarding flows in Microsoft 365, Google Workspace or a dedicated workflow platform.",
      },
      {
        title: "CRM implementation & automation",
        body: "Pipedrive, HubSpot, Salesforce or Dynamics configured around your sales process, with email, calendar, quotes and ERP connected.",
      },
      {
        title: "Integration & iPaaS",
        body: "APIs, webhooks and integration platforms (Make, n8n, Power Automate or custom middleware) that keep data in sync across systems.",
      },
      {
        title: "Documents & e-signature",
        body: "Quotes, contracts and reports generated from templates and data, sent for e-signature and archived automatically.",
      },
      {
        title: "RPA for legacy systems",
        body: "Software robots for systems without APIs, used with care, monitored, and retired when a proper integration becomes possible.",
      },
      {
        title: "Industrial & robotic automation",
        body: "Decision software for robotic arms, vision-guided picking, and the integration of robots with production and warehouse systems.",
      },
      {
        title: "Monitoring & run",
        body: "Every automation gets an owner, logs, alerts and documentation, so it keeps working when people and systems change.",
      },
    ],
    deliverables: [
      "Process map with ranked automation candidates",
      "Automated workflows and integrations",
      "Error handling and alerting",
      "Run documentation",
      "Training for process owners",
      "Monthly automation report",
    ],
    useCases: [
      {
        sector: "Trade & distribution",
        title: "Quote-to-cash",
        body: "From CRM opportunity to quote, e-signature, ERP order and invoice, without re-typing a single field.",
      },
      {
        sector: "Procurement",
        title: "Supplier onboarding",
        body: "Forms, document checks and approvals routed automatically, with a complete audit trail.",
      },
      {
        sector: "Finance",
        title: "Reconciliation",
        body: "Statements, invoices and payments matched automatically, with exceptions sent to a person.",
      },
      {
        sector: "Manufacturing & logistics",
        title: "Vision-guided picking",
        body: "A robotic cell decides how to handle each item, logs every decision and asks an operator when unsure.",
      },
    ],
    stack: ["Power Automate", "Make", "n8n", "Zapier", "Pipedrive", "HubSpot", "Salesforce", "Dynamics 365", "SAP", "UiPath", "Python", "Node.js", "ROS"],
    journey: [
      { name: "Process scan", body: "We list repetitive tasks, estimate time spent and pick the first automations with the best return." },
      { name: "Automate in waves", body: "Two or three automations at a time, each with an owner, tests and monitoring." },
      { name: "Run & extend", body: "Monitoring, fixes and new automations under a monthly retainer." },
    ],
    faqs: [
      {
        q: "Where do we start?",
        a: "With a short process scan: we list repetitive tasks, estimate the time they take and pick the first two or three automations with the best return.",
      },
      {
        q: "No-code or custom code?",
        a: "Whichever is simpler to run long-term. No-code platforms are excellent for many workflows; custom integrations make sense for volume, complexity or security.",
      },
      {
        q: "What happens when an automation fails?",
        a: "It alerts its owner, logs the reason and, where safe, retries. We design for failure from day one.",
      },
      {
        q: "Which CRM do you recommend?",
        a: "The one that fits your sales process and team. We work with Pipedrive, HubSpot, Salesforce and Dynamics and will recommend one with the trade-offs written down.",
      },
    ],
    related: ["ai", "strategy", "modernisation"],
  },
  {
    slug: "data",
    pillar: "transform",
    index: "07",
    name: "Data & Analytics",
    short: "Data",
    kicker: "One trusted version of the numbers, ready for reporting and AI.",
    summary:
      "We consolidate data from ERP, CRM, spreadsheets, legacy databases and documents into a governed platform, then build the reports and models your teams actually use. Quality checks at every load, numbers reconciled with the old reports, and a data model you own.",
    media: { image: "/media/data.webp", video: "/media/data.mp4", alt: "A sphere of glowing data points on a grid" },
    outcomes: [
      "Reports that reconcile with finance",
      "Data quality monitored automatically",
      "A platform ready for AI use cases",
    ],
    capabilities: [
      {
        title: "Data assessment",
        body: "A source inventory, quality findings and the priority reports, turned into a fixed-price plan for the first increment.",
      },
      {
        title: "Data platforms",
        body: "Warehouses and lakehouses on BigQuery, Snowflake, Azure, Databricks or PostgreSQL, or sovereign and on-premise when that's required.",
      },
      {
        title: "Pipelines & integration",
        body: "Batch and streaming pipelines from ERP, CRM, accounting, files and APIs, with lineage and automated quality checks at every load.",
      },
      {
        title: "BI & dashboards",
        body: "Power BI, Looker and custom dashboards designed around decisions, with priority reports rebuilt and reconciled against the old ones.",
      },
      {
        title: "Forecasting & advanced analytics",
        body: "Demand, pricing, churn and risk models built with your teams and monitored in production.",
      },
      {
        title: "Unstructured data",
        body: "PDFs, scans and email attachments turned into structured, searchable data: the foundation for AI assistants.",
      },
      {
        title: "Data governance",
        body: "Ownership, definitions, access control and retention policies aligned with GDPR and UAE data-protection law.",
      },
    ],
    deliverables: [
      "Data assessment and target architecture",
      "Governed data platform",
      "Pipelines with quality checks",
      "Semantic model and KPI definitions",
      "Dashboards and reports",
      "Data catalogue and documentation",
    ],
    useCases: [
      {
        sector: "Holding & multi-entity",
        title: "Group reporting",
        body: "Consolidated P&L and KPIs across companies and currencies, refreshed daily.",
      },
      {
        sector: "Trade & distribution",
        title: "Commercial intelligence",
        body: "Margins by customer, product and route, with price and volume trends at a glance.",
      },
      {
        sector: "Manufacturing & logistics",
        title: "Operations cockpit",
        body: "Throughput, downtime and quality from machine and ERP data in one view.",
      },
      {
        sector: "Retail & pharma",
        title: "Market monitoring",
        body: "Prices, promotions and availability tracked across online channels.",
      },
    ],
    stack: ["PostgreSQL", "SQL Server", "BigQuery", "Snowflake", "Databricks", "dbt", "Airflow", "Kafka", "Power BI", "Looker", "Python", "Qdrant"],
    journey: [
      { name: "Data assessment", body: "Fixed price: sources, quality, priority reports and architecture." },
      { name: "First increment", body: "Platform, pipelines and the first reports, reconciled against legacy." },
      { name: "Grow & govern", body: "New sources, models and dashboards, with quality monitored continuously." },
    ],
    faqs: [
      {
        q: "Our data is a mess. Is that a problem?",
        a: "It's the normal starting point. The assessment shows where the quality issues are and which ones matter for the reports you need first.",
      },
      {
        q: "Do we have to move everything to the cloud?",
        a: "No. We design for your constraints: public cloud, sovereign cloud or on-premise.",
      },
      {
        q: "How do we know the new numbers are right?",
        a: "Every priority report is rebuilt and reconciled against the legacy version before it replaces it.",
      },
      {
        q: "Who owns the data model?",
        a: "You do. It's documented and lives in your repository.",
      },
    ],
    related: ["ai", "strategy", "cloud-security"],
  },

  // ────────────────────────────── RUN ──────────────────────────────
  {
    slug: "cloud-security",
    pillar: "run",
    index: "08",
    name: "Cloud, DevOps & Cybersecurity",
    short: "Cloud & Security",
    kicker: "Infrastructure that is fast to change and hard to break.",
    summary:
      "We migrate, build and operate cloud and hybrid infrastructure with security designed in: landing zones, Kubernetes platforms, CI/CD and observability. We also handle the hardening, identity and compliance work that satisfies auditors and frustrates attackers.",
    media: { image: "/media/fiber.webp", video: "/media/fiber.mp4", alt: "Fibre-optic cables glowing in a server rack" },
    outcomes: [
      "Migrations planned to minimise downtime",
      "Environments reproducible from code",
      "Security and compliance documented, not assumed",
    ],
    capabilities: [
      {
        title: "Cloud strategy & migration",
        body: "Assessment, landing zones and wave-by-wave migration to AWS, Azure, Google Cloud or in-country regions in the UAE and Europe.",
      },
      {
        title: "Platform engineering",
        body: "Kubernetes, containers and internal developer platforms that let teams ship safely without waiting on tickets.",
      },
      {
        title: "DevOps & CI/CD",
        body: "Pipelines, infrastructure as code, environment automation and release strategies such as blue-green and canary.",
      },
      {
        title: "Observability & SRE",
        body: "Metrics, logs and traces, service-level objectives and on-call runbooks, so you hear about problems before your customers do.",
      },
      {
        title: "Security assessment & hardening",
        body: "Vulnerability assessments, configuration hardening, secure development lifecycle and OWASP-based application reviews.",
      },
      {
        title: "Identity & access",
        body: "Single sign-on, MFA, least-privilege access and secrets management with Entra ID, Okta, Keycloak and Vault.",
      },
      {
        title: "Compliance & resilience",
        body: "Policies and evidence for ISO 27001, GDPR and UAE data-protection law; backup, disaster recovery and incident-response plans that have actually been tested.",
      },
      {
        title: "FinOps",
        body: "Cost visibility, rightsizing and commitments, so the cloud bill follows usage instead of habit.",
      },
    ],
    deliverables: [
      "Cloud assessment and target architecture",
      "Landing zone as code",
      "Migration runbooks",
      "CI/CD and observability stack",
      "Security assessment and remediation plan",
      "Tested backup and DR plan",
      "Compliance documentation",
    ],
    useCases: [
      {
        sector: "Any sector",
        title: "Data-centre exit",
        body: "Workloads moved to the cloud in waves, with rollback plans and no big-bang weekend.",
      },
      {
        sector: "Financial services & health",
        title: "Regulated hosting",
        body: "Data residency, encryption and audit trails designed for regulators from the start.",
      },
      {
        sector: "SMEs",
        title: "Security uplift",
        body: "MFA everywhere, hardened endpoints, tested backups and an incident playbook, in weeks rather than quarters.",
      },
      {
        sector: "Software companies",
        title: "Developer platform",
        body: "Self-service environments and pipelines so product teams can ship every day.",
      },
    ],
    stack: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "Helm", "Ansible", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "OpenTelemetry", "Cloudflare", "Entra ID", "Okta", "Vault"],
    journey: [
      { name: "Assessment", body: "Fixed price: architecture, security posture, costs and a migration or remediation plan." },
      { name: "Build & migrate", body: "Landing zone, pipelines and migration waves with rehearsed rollbacks." },
      { name: "Operate", body: "Monitoring, incident response and continuous hardening under SLAs." },
    ],
    faqs: [
      {
        q: "Can you guarantee zero downtime?",
        a: "We plan migrations to minimise it, with parallel runs, gradual cut-overs and rehearsed rollbacks, and agree acceptable windows with you in advance.",
      },
      {
        q: "Do you work with in-country cloud regions?",
        a: "Yes. Where data residency matters we design for UAE or EU regions of the major providers, or for sovereign and regional clouds.",
      },
      {
        q: "Is security a separate project?",
        a: "It shouldn't be. We build it into every engagement, and we also run standalone assessments and remediation programmes.",
      },
      {
        q: "Can you operate the infrastructure for us?",
        a: "Yes, with monitoring, incident response and agreed SLAs. See Legacy modernisation & managed applications.",
      },
    ],
    related: ["modernisation", "data", "software"],
  },
  {
    slug: "modernisation",
    pillar: "run",
    index: "09",
    name: "Legacy Modernisation & Managed Applications",
    short: "Modernisation",
    kicker: "Keep critical systems running while you renew them.",
    summary:
      "We take over business-critical applications with clear service levels, stabilise them, and modernise them step by step, without a risky big-bang rewrite. Monitoring, maintenance and an evolution backlog, all under one accountable team.",
    media: { image: "/media/circuit.webp", video: "/media/circuit.mp4", alt: "Close-up of a circuit board with glowing components" },
    outcomes: [
      "One accountable team with clear SLAs",
      "Technical debt reduced in planned, measured steps",
      "Modernisation without stopping the business",
    ],
    capabilities: [
      {
        title: "Application take-over",
        body: "Assessment, knowledge transfer and stabilisation of applications built by others, including the ones nobody wants to touch.",
      },
      {
        title: "Application management",
        body: "Monitoring, incident management by severity, preventive maintenance, security patches and a monthly service report.",
      },
      {
        title: "Step-by-step revamping",
        body: "Monoliths split into services, old front ends rebuilt and databases migrated using the strangler pattern, so value ships every month.",
      },
      {
        title: "AI-assisted refactoring",
        body: "AI tools handle mechanical refactoring and test generation; engineers own the business logic, the review and the sign-off.",
      },
      {
        title: "Technical-debt programmes",
        body: "A measured backlog of debt, prioritised by risk and cost, with progress you can see every month.",
      },
      {
        title: "Interim technical leadership",
        body: "Temporary project or delivery management for innovation programmes while your own team is being built.",
      },
    ],
    deliverables: [
      "Technical assessment",
      "Take-over and knowledge-transfer plan",
      "SLA and support model",
      "Monitoring and incident reporting",
      "Modernisation roadmap",
      "Monthly service report",
    ],
    useCases: [
      {
        sector: "Retail",
        title: "E-commerce monolith",
        body: "A decade-old platform rebuilt piece by piece into services with a modern front end, while it keeps selling.",
      },
      {
        sector: "Healthcare",
        title: "Records system refactoring",
        body: "A legacy application moved to a modern stack, with data-protection checks at every step.",
      },
      {
        sector: "Any sector",
        title: "Orphaned application",
        body: "A system whose original vendor left, now documented, stabilised and brought under SLA.",
      },
      {
        sector: "Manufacturing",
        title: "Desktop to web",
        body: "Desktop tools moved to the browser, with the same data and a far better experience.",
      },
    ],
    stack: ["Java", "Spring", ".NET", "PHP", "Node.js", "React", "Angular", "Oracle", "SQL Server", "PostgreSQL", "Docker", "Kubernetes"],
    journey: [
      { name: "Assessment & take-over", body: "Fixed-price technical assessment, then knowledge transfer and stabilisation." },
      { name: "Run under SLA", body: "Monitoring, incidents and preventive maintenance under a monthly retainer." },
      { name: "Modernise in steps", body: "Debt reduction and revamping from a budgeted evolution backlog." },
    ],
    faqs: [
      {
        q: "Why not rewrite from scratch?",
        a: "Big-bang rewrites are where modernisation budgets go to die. We replace the system piece by piece, so the business keeps running and value ships continuously.",
      },
      {
        q: "Can you support technologies nobody uses any more?",
        a: "Often, yes. The assessment tells us what's there; we then propose whether to maintain, wrap or replace each part.",
      },
      {
        q: "What do the SLAs cover?",
        a: "Response and resolution times by severity, monitoring, preventive maintenance, reporting and a budgeted evolution backlog.",
      },
      {
        q: "How does a take-over work?",
        a: "Assessment, knowledge transfer, stabilisation, debt reduction, then modernisation, with a clear handover point at each step.",
      },
    ],
    related: ["cloud-security", "software", "teams"],
  },
  {
    slug: "teams",
    pillar: "run",
    index: "10",
    name: "Dedicated Teams & Fractional CTO",
    short: "Teams",
    kicker: "Senior engineers who join your team, not just your ticket queue.",
    summary:
      "Vetted developers, QA engineers and tech leads who work as an extension of your team, with a project manager as single point of contact and architecture oversight included. Scale up or down as your roadmap changes.",
    media: { image: "/media/team.webp", alt: "Three engineers discussing a project around a laptop" },
    outcomes: [
      "Profiles matched to your stack and working hours",
      "A trial period before you commit",
      "Management, code review and QA included",
    ],
    capabilities: [
      {
        title: "Dedicated developers",
        body: "Front-end, back-end, full-stack, mobile and Web3 engineers working on your backlog, in your tools, at your cadence.",
      },
      {
        title: "Full product squads",
        body: "Cross-functional teams with a tech lead, engineers, QA and a designer, delivering against outcomes rather than hours.",
      },
      {
        title: "QA & test automation",
        body: "Manual and automated testing with Playwright, Cypress and Selenium, embedded in your delivery pipeline.",
      },
      {
        title: "Fractional CTO & architecture",
        body: "Senior technology leadership, part-time: architecture reviews, hiring, vendor management and board-level reporting.",
      },
      {
        title: "Hybrid AI + human delivery",
        body: "AI-accelerated prototyping for the first version, then a dedicated team takes over to scale, harden and own it. One project manager runs both.",
      },
      {
        title: "Follow-the-sun coverage",
        body: "People in the UAE, Europe and Nepal give overlapping hours with clients from Western Europe to South-East Asia.",
      },
    ],
    deliverables: [
      "Matched profiles and interviews",
      "Onboarding plan",
      "Sprint cadence and reporting",
      "Code review and QA",
      "Replacement if someone isn't the right fit",
      "Monthly performance review",
    ],
    useCases: [
      {
        sector: "Software companies",
        title: "Roadmap acceleration",
        body: "Two to six engineers added to an in-house team to deliver a roadmap faster.",
      },
      {
        sector: "Start-ups",
        title: "From MVP to scale",
        body: "An AI-accelerated MVP, then a dedicated team to harden and grow it once demand is proven.",
      },
      {
        sector: "SMEs & new ventures",
        title: "Fractional CTO",
        body: "Architecture, hiring and vendor oversight without a full-time executive hire.",
      },
      {
        sector: "Any sector",
        title: "QA uplift",
        body: "Automated regression suites that let teams release with confidence.",
      },
    ],
    stack: [".NET", "Java", "Node.js", "Python", "React", "Angular", "Vue", "Next.js", "iOS", "Android", "Flutter", "Solidity", "Playwright", "Cypress", "AWS", "Azure"],
    journey: [
      { name: "Intake & matching", body: "A short call, then two or three matched profiles for you to interview." },
      { name: "Trial period", body: "The team starts on real work; you confirm before committing further." },
      { name: "Sprints & reviews", body: "Daily stand-ups, sprint reviews, code review and a monthly performance review." },
    ],
    faqs: [
      {
        q: "How fast can someone start?",
        a: "For common profiles, typically within days of the intake call, after a short matching and interview process.",
      },
      {
        q: "Do they work in our tools and hours?",
        a: "Yes. Your repositories, your tracker, your rituals, with agreed overlap hours.",
      },
      {
        q: "Who manages them?",
        a: "You direct the work. We provide a project manager, code review, QA and HR, so you don't have to.",
      },
      {
        q: "What about IP and confidentiality?",
        a: "NDAs and IP assignment are part of every contract, and you own everything that is built.",
      },
    ],
    related: ["software", "modernisation", "ai"],
  },
];

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<string, Service>;

export function servicesInPillar(p: Pillar) {
  return services.filter((s) => s.pillar === p);
}
