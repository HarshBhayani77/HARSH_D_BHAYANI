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
  subHeadline: "B.E. Computer Eng. · DATJ Infotech",
  location: "Surat, Gujarat, India",
  availability: "Available · Freelance & Roles",
  bio: "Full-stack developer shipping production web apps, commerce backends, and Linux VPS infrastructure.",
  vision:
    "Sharpening systems engineering while building scalable SaaS products.",
  email: "harshb1004@gmail.com",
  github: "https://github.com/HarshBhayani77",
  linkedin: "https://www.linkedin.com/in/harshbhayani1610/",
  brandName: "DATJ Infotech",
  brandNote:
    "Independent practice for client storefronts, web apps, and custom internal systems.",
  education: {
    degree: "B.E. Computer Engineering",
    institute: "SSASIT, Surat",
    university: "Gujarat Technological University",
    timeline: "2024–2028 (3rd Yr)",
  },
  leadership: [
    {
      role: "Tech Lead",
      organization: "Google Developer Groups (GDG) — SSASIT",
      period: "Oct 2026 – Present",
      summary:
        "Leading peer developer sessions and community engineering activities.",
    },
    {
      role: "Tech Lead",
      organization: "Infosys Springboard — SSASIT",
      period: "Oct 2026 – Present",
      summary:
        "Supporting technical workshops and hands-on development.",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "dygon-alley",
    title: "Dygon Alley",
    subtitle: "Perfume House · Live E-Commerce & API",
    badge: "Client Production • Live",
    category: "Client Production",
    isFlagship: true,
    isPrivateRepo: true,
    summary:
      "Decoupled Next.js storefront and hardened REST API with Razorpay checkout on a self-managed Linux VPS.",
    role: "Solo Full-Stack & DevOps",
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
      "Server-validated pricing & Razorpay order verification",
      "Role-based JWT auth & purchaser-gated reviews",
      "Cloudinary media moderation on Linux VPS with SSL",
    ],
    architecture: [
      {
        layer: "Storefront Edge",
        details: "Decoupled Next.js / Vinext + React 19 storefront on edge CDN.",
      },
      {
        layer: "API & Auth Core",
        details: "Validated REST API with role-based JWT auth and rate limits.",
      },
      {
        layer: "Database & Commerce",
        details: "PostgreSQL + Prisma ORM with Razorpay checkout and tracking.",
      },
      {
        layer: "Media & Server Ops",
        details: "Cloudinary media pipeline on Linux VPS with SSL and DNS.",
      },
    ],
  },
  {
    id: "exora",
    title: "Exora",
    subtitle: "E-Commerce & Admin Monorepo",
    badge: "Full-Stack Demo",
    category: "Full-Stack Demo",
    summary:
      "Customer storefront and separate admin portal backed by REST APIs, PostgreSQL, and Cloudflare R2 media.",
    role: "Full-Stack Architecture",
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
      "Unified monorepo splitting storefront & admin back-office",
      "Zustand cart state, SWR caching & Cloudflare R2 storage",
      "Containerized PostgreSQL 16 via Docker Compose",
    ],
  },
  {
    id: "kitty",
    title: "Kitty AI",
    subtitle: "Desktop Companion & Telemetry",
    badge: "Open-Source Python & AI",
    category: "Systems & AI",
    summary:
      "Borderless Python desktop app with procedural QPainter vectors, live CPU/RAM/GPU stats, and multi-LLM routing.",
    role: "Creator & Systems Dev",
    liveUrl: "https://kitty-docs.vercel.app",
    githubUrl: "https://github.com/HarshBhayani77/kitty",
    stack: ["Python", "PyQt6", "QPainter Vectors", "GPUtil", "Gemini / OpenAI / Local LLMs"],
    highlights: [
      "Procedural QPainter vector math with cursor eye-tracking",
      "Non-blocking live CPU, RAM & GPU telemetry",
      "Supports Gemini, OpenAI, Claude & local LLMs",
    ],
  },
  {
    id: "datj-gold",
    title: "DATJ Gold",
    subtitle: "Jewelry Atelier & Bullion UI",
    badge: "E-Commerce UI Demo",
    category: "Full-Stack Demo",
    summary:
      "High-jewelry showcase with live bullion rate breakdown, BIS 916 hallmarking, and multi-angle product view.",
    role: "Frontend & UI Engineer",
    liveUrl: "https://datj-gold.vercel.app",
    githubUrl: "https://github.com/HarshBhayani77/datj-gold",
    stack: ["React 19", "TypeScript", "Vite 7", "Tailwind CSS v4", "React Router v7", "Lucide"],
    highlights: [
      "Live bullion math (weight × rate + making + 3% GST)",
      "BIS 916 / 925 hallmark & 6-digit HUID display",
      "Multi-angle product inspect & mobile drawer nav",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    title: "Business & Brand Websites",
    tagline: "Fast, responsive storefronts and brand sites built for clarity.",
    deliverables: ["Custom UI/UX", "Mobile-first layout", "SEO & performance"],
    inquirySubject: "Business Website Inquiry",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Applications",
    tagline: "Polished interfaces connected to secure APIs and SQL databases.",
    deliverables: ["Next.js + TypeScript", "REST APIs & JWT auth", "PostgreSQL / Prisma"],
    inquirySubject: "Full-Stack Web App Inquiry",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platforms",
    tagline: "Online stores with catalog ops, order tracking, and Razorpay.",
    deliverables: ["Storefront & checkout", "Razorpay / GoKwik", "Admin inventory portal"],
    inquirySubject: "E-Commerce Platform Inquiry",
  },
  {
    id: "business-systems",
    title: "Business Management Systems",
    tagline: "Internal portals and dashboards replacing manual spreadsheets.",
    deliverables: ["Role-based dashboards", "Media & data ops", "Workflow automation"],
    inquirySubject: "Business Management System Inquiry",
  },
  {
    id: "infrastructure",
    title: "Deployment, VPS & DNS",
    tagline: "Production launches with Docker, SSL, reverse proxies, and DNS.",
    deliverables: ["Ubuntu VPS setup", "Nginx, PM2 & Docker", "Cloudflare DNS & SSL"],
    inquirySubject: "Deployment & VPS Setup Inquiry",
  },
  {
    id: "integrations-ai",
    title: "API & AI Integrations",
    tagline: "Practical LLM flows, messaging webhooks, and cloud media pipelines.",
    deliverables: ["Gemini & LLM flows", "Cloudinary & R2 media", "MSG91 & webhooks"],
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
