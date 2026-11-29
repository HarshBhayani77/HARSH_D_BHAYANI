export type ProjectCategory = "All" | "Client Production" | "Full-Stack Demo" | "Systems & AI";

export interface ArchitectureLayer {
  layer: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  category: Exclude<ProjectCategory, "All">;
  isFlagship?: boolean;
  isPrivateRepo?: boolean;
  summary: string;
  role: string;
  liveUrl: string;
  githubUrl?: string;
  stack: string[];
  highlights: string[];
  architecture?: ArchitectureLayer[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  deliverables: string[];
  inquirySubject: string;
}

export interface SkillGroup {
  tier: string;
  label: string;
  note: string;
  items: string[];
}

export const PROFILE = {
  name: "Harsh Bhayani",
  monogram: "HB",
  headline: "Software Developer & Product Builder",
  subHeadline: "Computer Engineering (2024–2028) · Independent Freelance Practice at DATJ Infotech",
  location: "Surat, Gujarat, India",
  availability: "CS Student · Available for Freelance & Roles",
  bio: "3rd-year Computer Engineering student building practical digital products since my second year. I take ideas from planning and UI architecture to backend APIs, payment gateways, Linux servers, and live production deployment.",
  vision:
    "Focused on sharpening full-stack engineering fundamentals while building toward scalable SaaS products and a technology-driven product company.",
  email: "harshb1004@gmail.com",
  github: "https://github.com/HarshBhayani77",
  linkedin: "https://www.linkedin.com/in/harshbhayani1610/",
  brandName: "DATJ Infotech",
  brandNote:
    "Independent freelance practice for client websites, e-commerce platforms, and custom business systems.",
  education: {
    degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
    institute: "Shree Swami Atmanand Saraswati Institute of Technology (SSASIT), Surat",
    university: "Gujarat Technological University (GTU)",
    timeline: "2024 – 2028 (3rd Year)",
  },
  leadership: [
    {
      role: "Tech Lead",
      organization: "Google Developer Groups (GDG) Club — SSASIT",
      period: "Oct 2026 – Present",
      summary:
        "Volunteering to lead technical initiatives, peer developer sessions, and community engineering activities.",
    },
    {
      role: "Tech Lead",
      organization: "Infosys Springboard Club — SSASIT",
      period: "Oct 2026 – Present",
      summary:
        "Supporting student technical workshops, learning initiatives, and hands-on development engagement.",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "dygon-alley",
    title: "Dygon Alley",
    subtitle: "Contemporary Perfume House — Live Client E-Commerce & API Platform",
    badge: "Client Production • Live",
    category: "Client Production",
    isFlagship: true,
    isPrivateRepo: true,
    summary:
      "End-to-end production e-commerce platform built for a real client. Engineered as a decoupled storefront and hardened API backend with Razorpay payments, media moderation, and self-managed VPS infrastructure.",
    role: "Solo Full-Stack Developer & Infrastructure Engineer (Client Build)",
    liveUrl: "https://thedygonalley.com",
    stack: [
      "Next.js",
      "Vinext / React 19",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Razorpay",
      "Cloudinary",
      "Linux VPS",
      "Reverse Proxy & SSL",
      "Netlify",
      "DNS Management",
    ],
    highlights: [
      "Server-side pricing and order validation during checkout.",
      "Role-based JWT authentication separating admin workflows from customer sessions.",
      "Managed cloud media upload and moderation pipeline for product assets and customer media.",
      "Verified-purchaser gating for product reviews and shoppable customer reels.",
      "Decoupled storefront and backend API deployed on managed Linux VPS infrastructure with SSL.",
    ],
    architecture: [
      {
        layer: "Storefront Edge",
        details: "Decoupled Next.js / Vinext + React 19 + TypeScript storefront deployed on edge CDN.",
      },
      {
        layer: "API & Auth Core",
        details: "REST API layer with schema validation, role-based JWT auth, and request throttling.",
      },
      {
        layer: "Database & Commerce",
        details: "PostgreSQL + Prisma ORM powering catalog, Razorpay checkout, and guest order tracking.",
      },
      {
        layer: "Media & Server Ops",
        details: "Cloudinary media pipeline alongside self-managed Linux VPS, SSL certificates, and DNS.",
      },
    ],
  },
  {
    id: "exora",
    title: "Exora",
    subtitle: "Full-Stack E-Commerce & Admin Monorepo",
    badge: "Full-Stack Demo",
    category: "Full-Stack Demo",
    summary:
      "Modular full-stack e-commerce architecture featuring a customer storefront for handmade crochet blooms, a separate admin portal, REST API services, and containerized database workflows.",
    role: "Full-Stack Architecture & Storefront/Backend Build",
    liveUrl: "https://exora-ruby.vercel.app",
    githubUrl: "https://github.com/HarshBhayani77/Exora",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma 6",
      "PostgreSQL 16",
      "Zustand",
      "SWR",
      "Cloudflare R2",
      "Docker",
    ],
    highlights: [
      "Separated customer storefront and administrative back-office portal inside a unified monorepo.",
      "Implemented persistent cart state with Zustand, SWR caching, and AWS S3 SDK integration for Cloudflare R2 media.",
      "Containerized PostgreSQL 16 and pgAdmin services with Docker Compose for reproducible environments.",
    ],
  },
  {
    id: "kitty",
    title: "Kitty AI",
    subtitle: "Desktop Companion & Real-Time Hardware Telemetry",
    badge: "Open-Source Python & AI",
    category: "Systems & AI",
    summary:
      "Lightweight, borderless desktop companion and system monitor built in Python with procedural vector graphics, non-blocking CPU/RAM/GPU metrics, and a pluggable multi-LLM engine.",
    role: "Creator & Systems Developer",
    liveUrl: "https://kitty-docs.vercel.app",
    githubUrl: "https://github.com/HarshBhayani77/kitty",
    stack: ["Python", "PyQt6", "QPainter Vectors", "GPUtil", "Gemini / OpenAI / Local LLMs"],
    highlights: [
      "Zero raster textures — rendered via procedural QPainter vector math with cursor eye-tracking and idle breathing.",
      "Non-blocking real-time hardware telemetry displaying CPU, RAM, and GPU utilization.",
      "Supports Gemini, OpenAI, Claude, and local LLMs alongside an interactive browser preview.",
    ],
  },
  {
    id: "datj-gold",
    title: "DATJ Gold",
    subtitle: "High-Jewelry Atelier & Bullion Calculator UI",
    badge: "E-Commerce UI Demo",
    category: "Full-Stack Demo",
    summary:
      "Domain-specific jewelry e-commerce showcase engineered with transparent bullion pricing formulas, hallmark verification views, and multi-angle product inspection.",
    role: "Frontend Developer & UI Engineer",
    liveUrl: "https://datj-gold.vercel.app",
    githubUrl: "https://github.com/HarshBhayani77/datj-gold",
    stack: ["React 19", "TypeScript", "Vite 7", "Tailwind CSS v4", "React Router v7", "Lucide"],
    highlights: [
      "Transparent precious metal pricing breakdown (weight × live bullion rate + making charges + 3% GST).",
      "BIS 916 / 925 hallmark and 6-digit HUID verification display with live MCX rate ticker UI.",
      "Multi-angle studio product inspection and responsive mobile drawer navigation.",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    title: "Business & Brand Websites",
    tagline: "Fast, responsive storefronts, landing pages, and brand sites built for clarity and conversion.",
    deliverables: ["Custom UI/UX implementation", "Mobile-first responsive layout", "SEO metadata & clean performance"],
    inquirySubject: "Business Website Inquiry",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Applications",
    tagline: "End-to-end applications connecting polished interfaces to secure APIs and relational databases.",
    deliverables: ["Next.js / React + TypeScript", "REST APIs & JWT authentication", "PostgreSQL / Prisma data modeling"],
    inquirySubject: "Full-Stack Web App Inquiry",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platforms",
    tagline: "Custom online stores with catalog management, order tracking, and Indian payment gateways.",
    deliverables: ["Storefront & cart checkout flow", "Razorpay / GoKwik integration", "Admin inventory & order portal"],
    inquirySubject: "E-Commerce Platform Inquiry",
  },
  {
    id: "business-systems",
    title: "Business Management Systems",
    tagline: "Tailored internal tools, dashboards, and workflow portals replacing manual spreadsheets.",
    deliverables: ["Role-based admin dashboards", "Data & media management", "Automated reporting workflows"],
    inquirySubject: "Business Management System Inquiry",
  },
  {
    id: "infrastructure",
    title: "Deployment, VPS & DNS",
    tagline: "Taking software safely to production with domains, SSL, reverse proxies, and server setup.",
    deliverables: ["Contabo / Ubuntu VPS setup", "Nginx, PM2 & Docker containers", "Cloudflare DNS & SSL hardening"],
    inquirySubject: "Deployment & VPS Setup Inquiry",
  },
  {
    id: "integrations-ai",
    title: "API & AI Integrations",
    tagline: "Connecting external services, messaging, cloud media, and practical LLM workflows.",
    deliverables: ["Gemini API & AI assistant flows", "Cloudinary & R2 media pipelines", "MSG91 SMS & webhook automation"],
    inquirySubject: "API / AI Integration Inquiry",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    tier: "01",
    label: "Production & Client-Tested",
    note: "Shipped in live client work and full-stack deployments.",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "JWT Auth",
      "Razorpay",
      "Cloudinary",
      "Docker",
      "Contabo VPS",
      "Linux / Ubuntu",
      "Nginx & PM2",
      "Vercel & Netlify",
      "Cloudflare & DNS",
      "Git & GitHub",
    ],
  },
  {
    tier: "02",
    label: "Built in Projects & Prototypes",
    note: "Used across open-source tools, APIs, and internal builds.",
    items: [
      "Python",
      "PyQt6",
      "Express.js",
      "NestJS",
      "FastAPI",
      "Django",
      "Supabase",
      "Vite",
      "Framer Motion",
      "Google Gemini API",
      "GoKwik",
      "MSG91",
      "Figma",
    ],
  },
  {
    tier: "03",
    label: "Exploring & Learning",
    note: "Active R&D areas outside core production work.",
    items: [
      "Ollama (Local LLMs)",
      "NVIDIA NIM",
      "n8n Automation",
      "AI-Powered Workflows",
      "Blockchain",
      "Machine Learning",
    ],
  },
];
