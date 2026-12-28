import { siteConfig } from "./site";

export interface Project {
  title: string;
  slug: string;
  category: string;
  description: string;
  technologies: string[];
  field: "AI" | "Backend" | "Commerce" | "Interactive";
  preview: string;
  github: string;
  demo?: string;
  detail?: string;
}

const catalog: Omit<Project, "github">[] = [
  {
    title: "AI Chat Starter",
    slug: "nextjs-fastapi-ai-starter",
    category: "Conversational AI",
    description: "Launch a chat product with a typed interface and a FastAPI service you can deploy independently.",
    technologies: ["Next.js 16", "FastAPI", "Groq", "openai/gpt-oss-120b"],
    field: "AI",
    preview: "starter",
    demo: "https://nextjs-fastapi-ai-starter.vercel.app",
  },
  {
    title: "Banking API",
    slug: "bank_app_fastapi",
    category: "Financial software",
    description: "Simulate authenticated transfers and track exact balances with a decimal ledger.",
    technologies: ["FastAPI", "JWT", "PBKDF2", "Decimal"],
    field: "Backend",
    preview: "bank",
  },
  {
    title: "Stockroom MCP",
    slug: "learn-mcp",
    category: "Multi-tenant systems",
    description: "Let teams query inventory and create purchase orders while keeping each company’s data separate.",
    technologies: ["MCP", "Cloudflare Workers", "Neon", "pgvector"],
    field: "AI",
    preview: "stockroom",
    detail: "22 steps (00–21) with verified GitHub Actions checks, role-based access and PostgreSQL row-level security.",
  },
  {
    title: "Customer Success Hub",
    slug: "hackathon-5",
    category: "Omnichannel support",
    description: "Route web, Gmail and WhatsApp requests through one support service with semantic search.",
    technologies: ["FastAPI", "pgvector", "Kafka", "Docker"],
    field: "Backend",
    preview: "support",
    detail: "Docker verified.",
  },
  {
    title: "Furniro",
    slug: "Furniro-e-commerce-project",
    category: "Furniture commerce",
    description: "Help shoppers compare furniture, explore product details and manage their cart across devices.",
    technologies: ["Next.js", "FastAPI", "TypeScript", "Tailwind CSS"],
    field: "Commerce",
    preview: "furniro",
    demo: "https://furniro-e-commerce-project.vercel.app",
  },
  {
    title: "PlantAI",
    slug: "PlantAI",
    category: "Computer vision",
    description: "Identify a plant from a photo and get practical guidance on watering, light and soil.",
    technologies: ["Next.js 16", "Supabase", "AI vision"],
    field: "AI",
    preview: "plantai",
    demo: "https://strong-mochi-e3869f.netlify.app",
  },
  {
    title: "GlowBound",
    slug: "GlowBound",
    category: "Interactive web",
    description: "Play a neon survival game with responsive controls on desktop and mobile.",
    technologies: ["Next.js 16", "Canvas", "TypeScript"],
    field: "Interactive",
    preview: "glowbound",
    demo: "https://glow-bound.vercel.app",
  },
  {
    title: "Zyentic",
    slug: "zentic-luxury-canvas",
    category: "Luxury retail",
    description: "Pair an editorial fashion catalog with authenticated checkout and server-calculated prices.",
    technologies: ["React", "Vite", "FastAPI", "SQLite"],
    field: "Commerce",
    preview: "zyentic",
    demo: "https://zentic-luxury-canvas.vercel.app",
  },
  {
    title: "VoxAI",
    slug: "build-ai-voice-agent",
    category: "Voice AI · Sign-in required",
    description: "Turn spoken questions into real-time conversations with transcription and synthesized replies.",
    technologies: ["Next.js 16", "FastAPI", "Speech AI"],
    field: "AI",
    preview: "voxai",
    demo: "https://frontend-two-flame-37.vercel.app",
  },
  {
    title: "AI Support Worker",
    slug: "ai-customer-support-worker",
    category: "Human review",
    description: "Automate routine replies and send sensitive requests to a person for approval.",
    technologies: ["Next.js 15", "FastAPI", "Human approval"],
    field: "AI",
    preview: "worker",
    demo: "https://ai-fde-lab.vercel.app/chat",
  },
];

export const projects: Project[] = catalog.map(project => ({
  ...project,
  github: siteConfig.social.github + "/" + project.slug,
}));
