export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Enterprise"
    | "Full-Stack .NET"
    | "Next.js / AI"
    | "FinTech & Auctions";
  status: string;
  timeframe: string;
  featured?: boolean;
  confidential?: boolean;
  shortDescription: string;
  overview: string;
  architectureSummary: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentLabel: string;
  /** Visual nodes shown in the custom architectural preview card */
  diagramNodes: {
    label: string;
    detail: string;
  }[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  category: string;
}

export const PROFILE = {
  name: "Yonatan Teshome Tilahun",
  shortName: "Yonatan T.",
  monogram: "YTT.",
  title: "Software Engineer",
  email: "yonatan12tilahun@gmail.com",
  phone: "+251-933-68-20-59",
  github: "https://github.com/Yonatan-T-T",
  location: "Addis Ababa, Ethiopia",
  summary:
    "Highly skilled Software Engineer uniquely combining a dual academic background in Software Engineering and Accounting. Adept at bridging the gap between complex financial workflows and technical execution to deliver high-performance, scalable software solutions. Proven track record of partnering with technical teams to architect innovative enterprise systems—from court case management to financial tracking—with an emphasis on precise quality standards, optimized UI, and seamless API integration.",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "perago",
    role: "Software Developer",
    company: "Perago Systems",
    period: "Apr 2025 – Present",
    current: true,
    summary:
      "Developing the Integrated Court Case Management System (ICCMS) and Electronic Records Management System (ERMS) for Ethiopian judicial workflows.",
    highlights: [
      "Developed ICCMS and ERMS user interfaces using React and TypeScript.",
      "Integrated cross-agency APIs to connect distributed judicial and administrative services.",
      "Optimized complex UI workflows with Tailwind CSS for clarity and speed.",
      "Led comprehensive testing and secure deployment of public-facing court portals.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cross-Agency APIs",
      "Testing",
    ],
  },
  {
    id: "systems-edge",
    role: "Software Developer",
    company: "Systems Edge Solutions",
    period: "Oct 2025 – May 2026",
    summary:
      "Solely architected and built the frontend for the Fund and Finance Management Module System (FFMS) under POESSA.",
    highlights: [
      "Solely architected and built the FFMS frontend using React, TypeScript, and Tailwind CSS.",
      "Delivered responsive data dashboards, robust transaction tracking, and dynamic budgeting tools.",
      "Built structured financial reporting interfaces aligned with real accounting controls.",
      "Implemented secure, complex API integrations for high-integrity financial operations.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Financial Dashboards",
      "REST APIs",
    ],
  },
  {
    id: "eth-switch",
    role: "Intern Software Engineer",
    company: "ETH-Switch",
    period: "Oct 2024 – Dec 2024",
    summary:
      "Evaluated, configured, and customized enterprise ERP tooling within Ethiopia's national payment switch environment.",
    highlights: [
      "Researched and selected Odoo ERP as the core enterprise management system.",
      "Led system configuration, module customization, and trial-basis integration.",
      "Gained hands-on experience in enterprise software implementation and deployment lifecycles.",
    ],
    stack: ["Odoo ERP", "Module Customization", "Enterprise Integration"],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "iccms",
    slug: "iccms-ethiopia",
    title: "Integrated Court Case Management System (ICCMS)",
    subtitle: "iccms-apps & iccms-services · Ethiopian Judicial Platform",
    category: "Enterprise",
    status: "Active Production System",
    timeframe: "Started ~1.5 Years Ago · Ongoing",
    featured: true,
    confidential: true,
    accentLabel: "National Justice Infrastructure",
    shortDescription:
      "Multi-application court case management and electronic records platform (iccms-apps & iccms-services) built for Ethiopian courts, featuring a public-facing court portal and cross-agency API integrations.",
    overview:
      "An ongoing enterprise system powering Ethiopian court operations across modular frontend applications (iccms-apps) and backend services (iccms-services). Built to standardize case workflows, integrate with external government agencies, and expose a secure public-facing portal.",
    architectureSummary:
      "Split into dedicated application portals (iccms-apps) and service layers (iccms-services) with React + TypeScript + Tailwind CSS driving responsive, accessible workflows, cross-agency API orchestration, and hardened public portal deployments.",
    keyFeatures: [
      "Public-Facing Court Portal enabling citizens and stakeholders to interact with court services securely",
      "Integrated Court Case Management System (ICCMS) & Electronic Records Management System (ERMS) workflows",
      "Cross-agency API integrations connecting external institutional systems",
      "Optimized UI workflows with Tailwind CSS, comprehensive testing, and secure portal deployment",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "iccms-apps",
      "iccms-services",
      "Cross-Agency APIs",
      "E2E Testing",
    ],
    diagramNodes: [
      {
        label: "Public & Court Portal",
        detail: "Citizen & stakeholder access",
      },
      { label: "iccms-apps", detail: "React + TS + Tailwind UI" },
      { label: "iccms-services", detail: "Case & ERMS orchestration" },
      { label: "Cross-Agency APIs", detail: "Secure external integrations" },
    ],
  },
  {
    id: "sms-lms",
    slug: "school-management-system",
    title: "School Management System & Financial Ledger",
    subtitle:
      "Dual-Portal Monorepo (Staff & Student) + .NET 9 Clean Architecture",
    category: "Full-Stack .NET",
    status: "Full-Stack Monorepo",
    timeframe: "Personal Project",
    accentLabel: "ERP & Financial Ledger",
    shortDescription:
      "Enterprise-grade university/school management system and financial ledger built as a Turborepo monorepo with separate Staff and Student React portals backed by a .NET 9 CQRS API.",
    overview:
      "Designed to model real-world academic and financial administration in one cohesive system. Combines strict accounting workflows (cashier desk, finance director approvals, tuition billing) with academic operations (course registration, online exams, transcripts).",
    architectureSummary:
      "Turborepo + pnpm workspace monorepo housing two Vite/React 19 apps (staff-portal, student-portal) and four shared packages (@sms/ui, @sms/auth, @sms/api-client, @sms/validation), backed by a .NET 9 Clean Architecture solution (Domain, Application with MediatR CQRS, Infrastructure with EF Core + PostgreSQL, and API) plus Docker Compose and xUnit tests.",
    keyFeatures: [
      "Staff Portal: Cashier Desk, Finance Director, Dean Approvals, Registrar Desk, Secretary Desk, and Teacher Workspace",
      "Student Portal: Course Registration, Coursework, Online Exams, Grades & Transcripts, and Tuition Billing",
      "Shared Monorepo Packages: @sms/ui, @sms/auth, @sms/api-client, and @sms/validation",
      ".NET 9 Clean Architecture backend with MediatR CQRS, FluentValidation, JWT Bearer Auth, and PostgreSQL",
    ],
    techStack: [
      ".NET 9 (C#)",
      "PostgreSQL",
      "MediatR CQRS",
      "React 19",
      "TypeScript",
      "Turborepo",
      "TanStack Query",
      "Docker",
    ],
    diagramNodes: [
      { label: "Staff Portal", detail: "Finance, Dean, Registrar, Faculty" },
      { label: "Student Portal", detail: "Billing, Exams, Transcripts" },
      { label: "Shared Packages", detail: "@sms/ui · auth · api-client" },
      { label: ".NET 9 API", detail: "CQRS + EF Core + PostgreSQL" },
    ],
  },
  {
    id: "lumina-beauty",
    slug: "lumina-beauty-ecommerce",
    title: "Lumina Beauty — E-Commerce & Inventory Platform",
    subtitle:
      "Luxury Cosmetics Storefront, Supply Chain Audit & Profit Analytics",
    category: "Full-Stack .NET",
    status: "Full-Stack + Open Source",
    timeframe: "Personal Project",
    accentLabel: "Inventory & Unit Economics",
    shortDescription:
      "Full-stack luxury cosmetics e-commerce platform with real-time stock deduction, overselling prevention, immutable supply-chain audit logs, and per-item unit economics profit analytics.",
    overview:
      "Built to solve the operational realities of retail inventory and accounting—not just a storefront. Every order, cancellation, and restock updates stock atomically and writes an immutable audit trail while calculating real-time profit margins.",
    architectureSummary:
      "React 18 + Redux Toolkit + TanStack Query + Tailwind CSS frontend paired with a 4-layer .NET 8 Clean Architecture backend (Domain, Application, Infrastructure, API) using Entity Framework Core, SQLite, JWT Auth, and Swagger/OpenAPI.",
    keyFeatures: [
      "Automatic real-time stock deduction on checkout with overselling prevention and cancellation restoration",
      "Immutable InventoryTransaction audit trail recording before/after quantities, operator, and business reason",
      "Dynamic unit-economics profit analytics computed per order item and formulation",
      "Full Dark & Light mode across storefront, modals, and Admin Console with i18n support",
    ],
    techStack: [
      "React 18",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      ".NET 8 (C#)",
      "EF Core",
      "SQLite",
    ],
    githubUrl: "https://github.com/Yonatan-T-T/ModernEcommerce",
    diagramNodes: [
      { label: "Storefront & Admin", detail: "React 18 + Redux + i18n" },
      { label: "Order Engine", detail: "Stock lock & oversell guard" },
      { label: "Audit Ledger", detail: "Immutable InventoryTransaction" },
      { label: ".NET 8 Clean API", detail: "JWT + EF Core + Swagger" },
    ],
  },
  {
    id: "luminia-skin-ai",
    slug: "luminia-skin-ai",
    title: "Luminia Skin AI — Diagnostic & Routine Engine",
    subtitle: "Embeddable Next.js 15 Skincare & Haircare Recommendation App",
    category: "Next.js / AI",
    status: "Embeddable Web App",
    timeframe: "Personal Project",
    accentLabel: "Hybrid AI & Embeddable Widget",
    shortDescription:
      "Mobile-first, iframe-embeddable skincare and haircare diagnostic app built with Next.js 15, combining a deterministic scoring engine with optional OpenAI/Claude explanations and PDF routine export.",
    overview:
      "Designed as both a standalone diagnostic web app and a drop-in widget for the Luminia Beauty storefront. Guides users through an animated quiz or free-text mode to generate personalized AM/PM routines.",
    architectureSummary:
      "Next.js 15 App Router with Zustand session state, React Hook Form + Zod validation, Framer Motion transitions, a deterministic rule-based scoring engine enhanced by optional OpenAI/Anthropic Claude layers, and jsPDF client-side export.",
    keyFeatures: [
      "Multi-step animated diagnostic quiz with free-text skip mode and Zod validation",
      "Hybrid recommendation engine: deterministic rule-based scoring + optional OpenAI/Claude explanations",
      "Shareable AM/PM routine tabs, budget alternatives, and client-side PDF export (jsPDF)",
      "Iframe-ready /embed route with ResizeObserver postMessage sync and /admin catalog panel",
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "Zod",
      "jsPDF",
    ],
    diagramNodes: [
      { label: "Quiz & Free-Text", detail: "Framer Motion + Zod" },
      { label: "Hybrid Engine", detail: "Deterministic + OpenAI/Claude" },
      { label: "AM/PM & PDF", detail: "Routines + jsPDF export" },
      { label: "Iframe /embed", detail: "ResizeObserver postMessage" },
    ],
  },
  {
    id: "howlow",
    slug: "howlow-auction-platform",
    title: "HowLow — Lowest-Unique-Bid Auction Platform",
    subtitle: "Reverse-Auction Engine with Chapa Payments & Wallet Top-Ups",
    category: "FinTech & Auctions",
    status: "Full-Stack + Open Source",
    timeframe: "Personal Project",
    accentLabel: "Real-Time Auctions & Chapa",
    shortDescription:
      "Full-stack lowest-unique-bid auction platform featuring automated auction resolution, wallet top-ups via Chapa payment gateway, live countdowns, and an admin analytics dashboard.",
    overview:
      "A competitive reverse-auction marketplace where the lowest unique bid wins. Includes user wallet management, Ethiopian payment gateway integration via Chapa, user-submitted items, and unit-tested resolution logic.",
    architectureSummary:
      "React 19 + TypeScript + Vite + Tailwind CSS frontend with i18n and live countdowns, connected to a .NET 8 Web API with EF Core (SQLite/PostgreSQL), Chapa payment service, Docker support, and xUnit test suite.",
    keyFeatures: [
      "Lowest-unique-bid resolution engine with xUnit-tested auction and auth logic",
      "Wallet top-up workflow integrated with Chapa payment gateway and callback verification",
      "Live auction countdowns, user-submitted items, and multi-language switcher",
      "Admin Dashboard with auction creation, management, and bidding analytics",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      ".NET 8 (C#)",
      "EF Core",
      "PostgreSQL / SQLite",
      "Chapa API",
      "xUnit",
    ],
    githubUrl: "https://github.com/Yonatan-T-T/HowLow",
    diagramNodes: [
      { label: "Auction Catalog", detail: "Live countdowns + i18n" },
      { label: "Bid Engine", detail: "Lowest-unique resolution" },
      { label: "Chapa Wallet", detail: "Top-ups & callbacks" },
      { label: ".NET 8 + xUnit", detail: "Verified API & tests" },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming",
    description:
      "Strongly-typed application logic, enterprise backends, and relational querying.",
    items: ["TypeScript", "JavaScript", "C#", "SQL", "Java", "C++"],
  },
  {
    title: "Frontend",
    description:
      "Responsive, accessible interfaces and complex state-driven enterprise portals.",
    items: ["React", "HTML5 / CSS3", "Tailwind CSS", "Redux"],
  },
  {
    title: "DevOps & Cloud",
    description:
      "Version control, cloud hosting, and automated delivery workflows.",
    items: ["Git", "Azure", "CI/CD Pipelines"],
  },
  {
    title: "Practices",
    description:
      "Disciplined engineering standards from planning through production.",
    items: ["Agile / Scrum", "Unit / E2E Testing", "Code Optimization"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Science in Software Engineering (BSSE)",
    institution: "HiLCoE School of Computer Science and Technology",
    period: "Feb 2021 – Feb 2025",
    focus:
      "Software architecture, algorithms, databases, and full-stack systems engineering.",
  },
  {
    degree: "Bachelor of Arts in Accounting (BA)",
    institution: "St. Mary’s University",
    period: "Jan 2022 – Nov 2026",
    focus:
      "Financial accounting, auditing principles, budgeting, and regulatory controls.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Fundamentals of Data Analysis & Visualization using Python",
    issuer: "Addis Ababa University (AAU)",
    category: "Data Analysis",
  },
  {
    title: "Data Analysis & Visualization using Python and Machine Learning",
    issuer: "Addis Ababa University (AAU)",
    category: "Machine Learning",
  },
  {
    title: "AiCE – AI Career Essentials",
    issuer: "ALX",
    category: "Applied AI",
  },
];
