export const PROJECTS = [
  {
    id: "polb",
    categories: ["Full-Stack", "Backend & Cloud"],
    title: "Personal Online Banking Enrollment Platform",
    org: "Valley Bank",
    wip: true,
    summary:
      "A new enrollment platform for Personal Online Banking, built to reduce account takeover fraud. Customers enroll through a guided UI that validates them against IBS core banking, runs Alloy fraud verification with Prove step-up when needed, and only then creates their Q2 online banking login. Applications that need a human decision go to an internal Review Queue for Customer Care. Nine AKS microservices across UI, Experience, Process, and System layers, with Salesforce planned for phase 2.",
    href: null,
    code: null,
    tags: [
      "C#",
      "ASP.NET Core",
      "Clean Architecture",
      "Microservices",
      "AKS",
      "MySQL",
      "Flyway",
      "Entra ID",
      "REST API",
      "Grafana",
      "Fraud Prevention",
      "Agile/Scrum"
    ],
    impact: [
      "Leading the project with one intern: stack, repo structure, and work breakdown",
      "Nine AKS microservices across UI, EXP, PRC, and SYS layers",
      "Process layer owns eligibility and routing; System services own every outbound call",
      "Built ibs-customer-search-sys, the first IBS service on AKS, for SSN search and passcode checks",
      "Dedicated System services for Alloy, Q2, and the MySQL enrollment database",
      "Fraud verification with Alloy and Prove step-up before any login is created",
      "Online banking login creation through Q2",
      "Internal Review Queue with Entra ID SSO for Customer Care",
      "Authored the Technical Solution Design for architecture review board approval",
      "Built a Grafana dashboard monitoring all of the platform's services",
      "Mentoring the intern across every layer, from user stories to sprint planning"
    ],
  },
  {
    id: "dossier",
    categories: ["Full-Stack", "Frontend", "Backend & Cloud"],
    title: "Dossier Studio Management & CRM",
    org: "Caitee Smith Photography",
    wip: true,
    summary:
      "Built by a software engineer who is also a wedding photographer and business owner, Dossier is a full-stack studio management app born from firsthand frustration with fragmented tools like Dubsado, HoneyBook, and Táve. It handles the full studio lifecycle: leads kanban, bookings, contracts, invoices, client portal, questionnaires, shot lists, timelines, and day-of exports. Designed around how wedding days actually work, not how generic CRMs think they do.",
    href: "https://dossierstudiomanagement.netlify.app/",
    code: "https://github.com/caiteesmith/dossier",
    tags: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "ASP.NET Core",
      ".NET 10",
      "C#",
      "EF Core",
      "PostgreSQL",
      "Supabase",
      "Netlify",
      "Railway",
      "REST API",
      "Anthropic",
      "dnd-kit",
      "Drag and Drop",
    ],
    img: "images/projects/dossier-ss.png",
    impact: [
      "Built a full-stack studio management app to replace apps that simply don't do it all",
      "Leads kanban with drag-and-drop status management and booking pipeline tracking",
      "Booking detail view with workflow pipeline, from Lead to Complete",
      "Contract editor with rich text, inline variable tokens, and signature capture",
      "Client portal with questionnaire, checklist, timeline, vendor contacts, and documents",
      "AI blog post generator powered by Anthropic, scoped to each wedding booking",
      "Location-aware sunset/golden hour calculator using an NOAA solar algorithm",
      "CODB calculator, workflow estimator, and mileage calculator in a Tools section",
      "Supabase PostgreSQL + Auth with JWT validated by ASP.NET Core",
    ],
  },
  {
    id: "mire",
    categories: ["Full-Stack", "Backend & Cloud"],
    title: "MIRE Report Viewer",
    org: "Valley Bank",
    summary:
      "A production report viewer that replaced a legacy desktop application and the third-party vendor contract that came with it. Bank teams browse, search, and preview mainframe TXT and PDF reports, some of them multiple gigabytes, from Azure Blob Storage. Built across five services: a Vue 3 SPA, an EXP/PRC/SYS ASP.NET Core microservice chain, and a Python/FastAPI blob adapter, with SQL Server indexing report metadata and everything deployed to AKS.",
    href: null,
    code: null,
    tags: [
      "Vue 3",
      "ASP.NET Core",
      ".NET 10",
      "C#",
      "Azure Blob Storage",
      "SQL Server",
      "AKS",
      "Docker",
      "Entra ID Auth",
      "Python",
      "FastAPI",
      "pdf.js",
      "Grafana",
      "Microservices",
      "REST API",
      "Azure DevOps",
      "CI/CD",
    ],
    impact: [
      "Replaced a legacy desktop app and eliminated a $60K/year vendor contract",
      "Client-side error logging from Vue into the shared logging DB, viewed in Grafana",
      "Architected five-service system: UI, EXP, PRC, SYS, and Python/FastAPI blob adapter",
      "In-browser PDF viewer with pdf.js and client-side text extraction",
      "Server-side pagination with concurrent blob window fetching",
      "In-file search across TXT and PDF reports",
      "Chunked file streaming, SAS URLs, and AD group-based access control",
      "EXP > PRC > SYS microservice chain with Azure Blob Storage and SQL Server",
      "Deployed to AKS vwith Entra ID SSO",
      "Wrote the architecture docs, diagrams, and an Application Support triage runbook"
    ],
  },
  {
    id: "jobspawn",
    categories: ["Frontend", "Full-Stack"],
    title: "JobSpawn",
    org: "Personal Project",
    summary:
      "A focused job application tracker, rebuilt from the ground up in Angular after outgrowing its original Python/Streamlit version. Log applications in seconds, drag them across a status board, and get a plain-language read on how the search is going: reply rates, wait times, what needs a follow-up, and a year of activity. Signed-out visitors get a read-only demo; signing in gives a private, persistent tracker.",
    href: "https://jobspawn.netlify.app/",
    code: "https://github.com/caiteesmith/application-tracker-ng",
    tags: [
      "Angular",
      "TypeScript",
      "Signals",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Vitest",
      "Netlify",
      "UX/UI",
      "Product Design",
      "Career Tools"
    ],
    img: "images/projects/jobspawn.webp",
    impact: [
      "Rewrote a Python/Streamlit app in Angular 22 with standalone components, signals, and zoneless change detection",
      "Kanban board with drag-and-drop across Wishlist, Applied, Screening, Interviewing, Offer, and Closed",
      "Overview with a reply funnel, reply/interview/offer rates, and a 52-week activity calendar",
      "Paste a job link and the company fills in for Greenhouse, Lever, Ashby, Workday, and more",
      "Needs-attention queue for overdue follow-ups, stale interviews, and soon-to-ghost applications",
      "Reply rate by location type, role category, and salary band, plus commute tracking",
      "Charts hand-built in HTML and CSS with no charting library",
      "Supabase Auth, Row-Level Security, and private Storage for posting screenshots"
    ]
  },
  {
    id: "sparechange",
    categories: ["Frontend", "Full-Stack"],
    title: "SpareChange",
    org: "Personal Project",
    summary:
      "A friendly everyday budget that answers one question: what's left over? I rebuilt it in Angular from my original Python/Streamlit app, The Financial Breakdown. Enter income, bills, spending, saving, and debt, and an animated change jar fills by category to show your spare change, with a dashboard, debt payoff estimates, net worth, and a mortgage payoff calculator. It saves automatically, in the browser for guests or to your account once you log in.",
    href: "https://sparechangeapp.netlify.app/",
    code: "https://github.com/caiteesmith/spare-change",
    tags: [
      "Angular",
      "TypeScript",
      "Signals",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "SVG",
      "Vitest",
      "Netlify",
      "UX/UI",
      "Product Design",
      "Personal Finance"
    ],
    img: "images/projects/sparechange.webp",
    impact: [
      "Rewrote a Python/Streamlit app in Angular 22 with standalone components, signals, and zoneless change detection",
      "Ported the finance and amortization math and verified it against the Python version, matching to the cent",
      "Animated change jar, donut, gauge, and bar charts hand-built in SVG with no charting library",
      "Autosave with a debounced save, retry on failure, and guest data that moves into a new account on login",
      "Encouraging microinteractions as each part of the budget is filled in",
      "Debt payoff estimates, a 50/30/20 check, an emergency minimum, and net worth in one overview",
      "Mortgage payoff calculator with amortization, PMI drop-off, and extra payment scenarios",
      "Supabase Auth with Row-Level Security; reads the same saved data as the original app, so no migration"
    ]
  },
  {
    id: "hit",
    categories: ["Backend & Cloud"],
    title: "VITALDash & HIT Microservices",
    org: "Valley Bank",
    summary:
      "A .NET 8 Azure Functions ecosystem behind VITALDash, the NOC's product health and notification dashboard, tracking 157 products with real-time status and automated notifications. The platform integrates Cosmos DB, Azure Service Bus, and structured observability patterns to support regulated, multi-environment operations across the bank.",
    href: null,
    code: null,
    tags: [
      ".NET 8",
      "C#",
      "Azure Functions",
      "Cosmos DB",
      "NoSQL",
      "Terraform",
      "Azure Pipelines",
      "CI/CD",
      "OpenAPI/Swagger",
      "NUnit",
      "Moq",
      "Logging",
      "Vue.js",
      "Agile/Scrum"
    ],
    impact: [
      "Delivered 6+ production Azure Functions across EXP/PRC/SYS layers",
      "Lets the NOC broadcast outage alerts to ~2,500 employees across 157 products",
      "Built product-health APIs, nightly sync jobs, and real-time notification microservices",
      "Integrated Cosmos DB for storing product-health data and powering real-time dashboard queries",
      "Created structured logging patterns for cross-service traceability via App Insights",
      "Established IaC using Terraform and deployments through Azure Pipelines",
      "Produced clean API definitions with OpenAPI/Swagger",
      "Maintained unit test coverage with NUnit/Moq across validators and services",
      "Enhanced the internal Vue.js dashboard with real-time product status rendering",
      "Mentored an intern on the project and ran its sprint ceremonies"
    ]
  },
  {
    id: "portfolio",
    categories: ["Frontend"],
    title: "Personal Portfolio",
    org: "Personal",
    summary:
      "A fully custom React portfolio that highlights engineering and photography work with a modern component architecture, styling, accessibility-first UI, dark mode, and smooth animations. Designed for performance, maintainability, and a polished end-to-end user experience.",
    href: "https://caiteesmith.com/",
    code: "https://github.com/caiteesmith/portfolio",
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
      "Responsive Design",
      "Design Systems",
      "Accessibility",
      "Dark Mode",
      "SEO",
      "SPA",
      "Performance Optimization",
      "Netlify",
      "CI/CD"
    ],
    img: "/images/projects/portfolio.webp",
    impact: [
      "Rebuilt a static Bootstrap site into a React SPA with modular components",
      "Implemented a design using Tailwind CSS and shared UI primitives for consistency",
      "Developed dark/light theme support with Tailwind and CSS variables",
      "Configured Netlify CI/CD for automatic deployments from GitHub on every commit",
      "Built reusable components for project cards, skill tags, and case studies"
    ]
  },
  {
    id: "hotlist",
    categories: ["Backend & Cloud"],
    title: "Hotlist Verification Services",
    org: "Valley Bank",
    summary:
      "Two C# microservices for the bank's Defi integration that screen customers against tens of thousands of regulated fraud records spanning decades. Built on .NET 8 Azure Functions with Clean Architecture (SYS/EXP layers), they validate, process, and execute hotlist searches in a regulated financial environment. The service performs multi-criteria searches across SQL Server datasets, derives customer type, and returns standardized, audit-friendly match responses for front-office teams.",
    href: null,
    code: null,
    tags: [
      ".NET 8",
      "C#",
      "Clean Architecture",
      "Azure Functions",
      "SQL Server",
      "Repository Pattern",
      "OpenAPI",
      "NUnit",
      "Azure Key Vault",
      "Application Insights",
      "Azure DevOps"
    ],
    impact: [
      "Built the SYS-layer service enabling regulated high-risk customer searches",
      "Implemented conditional validation across five search criteria",
      "Integrated SQL Server using repository patterns for multi-table queries",
      "Authored implementation pattern docs for SQL Server access in Azure Functions",
      "Defined clean DTO and contract boundaries across EXP → SYS → repository layers",
      "Added customer-type derivation logic based on tax identifier rules",
      "Standardized response modeling with field-level null suppression",
      "Documented endpoints with OpenAPI/Swagger for partner alignment",
      "Created NUnit tests for validation, business logic, mapping, and no-match cases",
      "Supported teammate in building and deploying the EXP-layer microservice"
    ]
  },
  // {
  //   id: "chatbots",
  //   categories: ["Backend & Cloud", "Python & Data"],
  //   title: "AI/ML Chatbot Containerization",
  //   org: "Valley Bank",
  //   summary:
  //     "Modernizing internal DataRobot AI chatbots by containerizing services with Docker Compose and preparing them for Kubernetes deployment.",
  //   href: null,
  //   code: null,
  //   tags: [
  //     "Docker",
  //     "Docker Compose",
  //     "DataRobot",
  //     "Streamlit",
  //     "Python",
  //     "AI/ML",
  //     "Containerization",
  //     "Kubernetes"
  //   ],
  //   impact: [
  //     "Containerized multiple Streamlit applications for reproducible environments",
  //     "Designed Docker Compose architecture to streamline local deployment",
  //     "Improved reliability and portability across engineering teams",
  //     "Laid groundwork for internal Kubernetes hosting and orchestration",
  //     "Collaborated cross-team to align services with existing CI/CD and infrastructure"
  //   ]
  // },
  // {
  //   id: "tiptap-editor",
  //   title: "Rich Text Editor Integration",
  //   org: "Valley Bank",
  //   summary:
  //     "Integrated a TipTap-powered rich text editor into the internal Vue.js product health dashboard, enabling teams to compose formatted notifications and improve communication clarity.",
  //   href: null,
  //   code: null,
  //   tags: [
  //     "Vue.js",
  //     "TipTap",
  //     "JavaScript",
  //     "API Integration",
  //     "UX Enhancements"
  //   ],
  //   impact: [
  //     "Implemented a TipTap rich text editor within an existing Vue.js dashboard, replacing plain text inputs for product-health notifications",
  //     "Configured toolbar options, formatting rules, and content schema to align with internal communication standards",
  //     "Ensured compatibility with existing backend APIs and notification payloads",
  //     "Improved usability by enabling bold/italic text, hyperlinks, and structured formatting",
  //     "Contributed UI/UX enhancements that improved clarity, readability, and consistency of internal product-status updates"
  //   ]
  // },
    {
    id: "thorlabs",
    categories: ["Mobile"],
    title: "Thorlabs Toolkit",
    org: "Thorlabs",
    summary:
      "A commercially released optical calculator app for iOS and Android, used by Thorlabs customers worldwide. I led an end-to-end redesign: modernizing a legacy codebase, rebuilding the UI for clarity and speed, and adding new optical computation features, working with Thorlabs' optics engineers to make sure every result was scientifically accurate.",
    href: "https://apps.apple.com/us/app/thorlabs-toolkit/id6475776756",
    // code: "https://github.com/caiteesmith/ThorlabsToolkit-iOS",
    tags: [
      "Swift",
      "Java",
      "Xcode",
      "Android Studio",
      "iOS",
      "Android",
      "Mobile",
      "UI/UX",
      "Accessibility",
      "App Store",
      "Google Play Store",
      "Release Management"
    ],
    img: "/images/projects/thorlabs-toolkit.webp",
    impact: [
      "Led the end-to-end redesign of a commercially released app on iOS and Android",
      "Modernized a legacy codebase and refactored calculator modules",
      "Added new optical computation features",
      "Validated scientific accuracy with optics engineers, product, and QA",
      "Owned the full App Store and Google Play release lifecycle",
      "Shipped 3 production releases to a global customer base",
      "Improved UX consistency and accessibility across every calculator",
      "Built a companion in-app feedback form for user reports"
    ]
  },
  {
    id: "pet",
    categories: ["Python & Data"],
    title: "Pet Adoption Prediction Dashboard",
    org: "Western Governors University",
    summary:
      "Streamlit dashboard with ML predictions for shelter adoption likelihood.",
    href: "https://huggingface.co/spaces/caiteesmith/pet-adoption-prediction-dash",
    code: "https://github.com/caiteesmith/c964-pet-adoption-prediction-dash",
    tags: [
      "Python",
      "Machine Learning",
      "Streamlit",
      "Altair",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Google Colab",
      "Jupyter Notebooks",
      "Hugging Face Spaces"
    ],
    img: "/images/projects/pet-adoption.webp",
    impact: [
      "Built interactive Streamlit dashboard for exploring shelter data",
      "Implemented ML pipeline (feature engineering and model evaluation)",
      "Clear visualizations with Altair; reproducible notebooks and code",
      "Prototyped and trained models in Google Colab",
      "Deployed interactive app via Hugging Face Spaces with GitHub CI/CD"
    ]
  },
  // {
  //   id: "photo-ops-suite",
  //   categories: ["Python & Data"],
  //   title: "Photo Ops Suite",
  //   org: "Caitee Smith Photography",
  //   summary:
  //     "A suite of wedding photographer-focused planning tools built with Python & Streamlit to help users create realistic timelines, plan around sunset and golden hour, and estimate post-processing workload.",
  //   href: "https://photo-ops-suite.streamlit.app/",
  //   code: "https://github.com/caiteesmith/photo-ops-suite",
  //   tags: [
  //     "Python",
  //     "Streamlit",
  //     "Product Design",
  //     "UX/UI",
  //     "Time-based calculations",
  //     "API Integration",
  //     "Geocoding",
  //     "Pandas",
  //     "Financial Modeling"
  //   ],
  //   img: "images/projects/photo-ops-suite.webp",
  //   impact: [
  //     "Designed a planning tool suite for real-world wedding photography workflows",
  //     "Built a timeline engine that accounts for coverage limits, travel, buffers, and more",
  //     "Implemented a location-aware sunset planner using geocoding and external APIs",
  //     "Added a post-processing workload estimator to support delivery timelines",
  //     "Built a CODB calculator to model costs, time, profit margin, and take-home pricing"
  //   ]
  // },
  // {
  //   id: "feedback",
  //   title: "Mobile Feedback Form",
  //   org: "Thorlabs",
  //   summary:
  //     "Mobile-friendly product feedback form with validation, to be embedded within the Thorlabs Toolkit mobile app.",
  //   href: "https://thorlabs-toolkit-feedback.netlify.app/",
  //   code: "https://github.com/caiteesmith/Mobile-Feedback-Form",
  //   tags: [
  //     "HTML",
  //     "CSS",
  //     "JavaScript",
  //     "Netlify",
  //     "Form Validation",
  //     "Mobile-first",
  //     "UX/UI"
  //   ],
  //   img: "/images/projects/feedback.webp",
  //   impact: [
  //     "Lightweight, mobile-first form embedded via WKWebView",
  //     "Client-side validation and clean error states",
  //     "Zero-ops hosting/deploy previews with Netlify"
  //   ]
  // }
];