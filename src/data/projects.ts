// Project data - Edit this file to add or update projects
// New projects automatically appear in the portfolio grid

export interface Project {
  title: string;
  slug: string;
  category: string;
  description: string;
  longDescription?: string;
  status: "completed" | "in-progress" | "planned";
  featured: boolean;
  technologies: string[];
  features: string[];
  image?: string;
  github?: string;
  demo?: string;
  demoNote?: string;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Support Agent — System of Record",
    slug: "ecommerce-agent-sor",
    category: "AI Governance / Digital FTE",
    description:
      "A governed support agent for an e-commerce store, built on the 'Trusting the Checker' principle — a deterministic policy engine (not the LLM) makes every refund decision. Includes a customer chat interface and a live Merchant Governance dashboard showing real-time audit trail, automated refunds, human escalations, and policy violations prevented. Enforces a 30-day return window, a $300+ human-approval gate, and non-refundable digital items — with zero irreversible actions taken without explicit approval.",
    status: "completed",
    featured: true,
    technologies: ["Next.js 14", "TypeScript", "Deterministic Policy Engine", "HITL Governance"],
    features: [],
    github: "https://github.com/Sohail-AI-Architect/ecommerce-agent-sor",
    demo: "https://ecommerce-agent-sor.vercel.app/chat",
  },
  {
    title: "Meeting Action Extractor",
    slug: "meeting-action-extractor",
    category: "Digital FTE",
    description:
      "A Digital FTE that converts raw meeting notes into structured action items, decisions, and open questions — built on a governed SKILL.md and validated with a 5-case eval set. Never invents owners or deadlines that weren't actually stated.",
    status: "completed",
    featured: true,
    technologies: ["Next.js", "TypeScript", "Groq API", "SKILL.md"],
    features: [],
    github: "https://github.com/Sohail-AI-Architect/meeting-action-extractor",
    demo: "https://meeting-action-extractor-omega.vercel.app",
  },
  {
    title: "Stockroom MCP Apps — CCDV-F Bootcamp Part I",
    slug: "learn-mcp-stockroom-mcp-apps",
    category: "MCP / Multi-Tenant AI Apps",
    description:
      "A 21-step build of Stockroom's multi-tenant remote MCP server and MCP Apps on Cloudflare Workers. Covers MCP SDK v2 tools/resources, Better Auth organizations, Neon Postgres with row-level security and pgvector search, React MCP Apps widgets, Durable Objects, Queues, Workflows, Tasks, security hardening, and Stripe billing. The capstone has 47 passing tests across 9 test files.",
    status: "completed",
    featured: true,
    technologies: [
      "Cloudflare Workers",
      "MCP SDK v2",
      "TypeScript",
      "Better Auth",
      "Neon Postgres",
      "pgvector",
      "React MCP Apps",
      "Durable Objects",
      "Queues",
      "Workflows",
      "Stripe",
    ],
    features: [
      "21-step remote MCP server & MCP Apps implementation",
      "47 capstone tests across 9 files (unit + Workers runtime)",
      "Tenant isolation with RLS and dedicated database routing",
      "Live OAuth-protected MCP endpoint",
    ],
    github: "https://github.com/Sohail-AI-Architect/learn-mcp",
    demo: "https://learn-mcp-step-21.raziasohail1987.workers.dev/mcp",
    demoNote: "OAuth-protected MCP endpoint (connect with an MCP client)",
  },
  {
    title: "TaskFlow — AI-Powered Todo Workspace",
    slug: "hackathon-2-todo-app",
    category: "AI Productivity / Full-Stack",
    description:
      "An AI-powered todo workspace with tasks, analytics, and a chat assistant, built with Next.js and FastAPI and deployed live on Vercel.",
    status: "completed",
    featured: true,
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "Tailwind CSS", "Vercel"],
    features: [
      "Task management with an analytics workspace",
      "AI chat assistant for workspace actions",
      "Live full-stack deployment",
    ],
    github: "https://github.com/Sohail-AI-Architect/hackathon-2-todo-app",
    demo: "https://hackathon-2-todo-app-six.vercel.app",
  },
  {
    title: "ChaiCraft — AI Tea Sommelier",
    slug: "chaicraft-ai-tea-sommelier",
    category: "AI Agent / Conversational Commerce",
    description:
      "An AI tea sommelier that pairs a Next.js 14 chat interface (my-tea-app-frontend) with a FastAPI + Groq backend (fastapi-groq-backend) to recommend teas and guide conversations.",
    status: "completed",
    featured: false,
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Groq"],
    features: [
      "Conversational tea recommendations",
      "Next.js chat UI with a FastAPI + Groq backend",
      "Live deployment on Vercel",
    ],
    github: "https://github.com/Sohail-AI-Architect/my-tea-app-frontend",
    demo: "https://my-tea-app-psi.vercel.app",
  },
  {
    title: "Claude Code Loop Engineering",
    slug: "claude-code-loop-engineering",
    category: "Agent Engineering / Monorepo",
    description:
      "A hands-on monorepo of 12 Loop Engineering projects progressing from watch loops and test-first loops to daily routines, gates, and rehearsals.",
    status: "completed",
    featured: false,
    technologies: ["Claude Code", "TypeScript", "Node.js", "Shell", "Monorepo"],
    features: [
      "12 progressive Loop Engineering projects",
      "Watch, fix, codify, and rehearsal loops",
      "Hands-on agent workflow patterns",
    ],
    github: "https://github.com/Sohail-AI-Architect/claude-code-loop-engineering",
  },
  {
    title: "CLI Todo Manager",
    slug: "cli-todo-list",
    category: "TypeScript CLI / Developer Tools",
    description:
      "A clean interactive TypeScript CLI todo manager built with Inquirer, local JSON persistence, automated tests, and CI.",
    status: "completed",
    featured: false,
    technologies: ["TypeScript", "Node.js", "Inquirer", "JSON Persistence", "CI"],
    features: [
      "Interactive command-line workflow",
      "Local JSON persistence",
      "Automated tests and CI",
    ],
    github: "https://github.com/Sohail-AI-Architect/cli-todo-list",
  },
  {
    title: "Furniro E-Commerce",
    slug: "furniro-e-commerce",
    category: "Full-Stack E-Commerce",
    description:
      "Pixel-perfect, fully responsive Furniro E-Commerce application built with Next.js 15, TypeScript, Tailwind CSS, and React 19.",
    status: "completed",
    featured: false,
    technologies: ["TypeScript", "Next.js 15", "React 19", "Tailwind CSS"],
    features: [],
    github: "https://github.com/Sohail-AI-Architect/Furniro-e-commerce-project",
    demo: "https://furniro-e-commerce-project.vercel.app",
  },
  {
    title: "Invoice Control Demo",
    slug: "invoice-control-demo",
    category: "AI SaaS",
    description:
      "A maker/checker (four-eyes) verification demo for automated invoice control and tracking, built with Next.js and TypeScript.",
    status: "completed",
    featured: false,
    technologies: ["TypeScript", "Next.js", "Vercel"],
    features: [
      "Maker/checker (four-eyes) verification",
      "Automated invoice control and tracking",
      "Demo-ready deployment",
    ],
    github: "https://github.com/Sohail-AI-Architect/invoice-control-demo",
    demo: "https://invoice-control-demo.vercel.app",
  },
  {
    title: "AI Customer Support Worker",
    slug: "ai-customer-support-worker",
    category: "AI Agent",
    description:
      "A Digital FTE prototype that handles customer support conversations autonomously, built while learning the Agent Factory methodology.",
    status: "completed",
    featured: false,
    technologies: ["Python"],
    features: [
      "Autonomous customer support conversations",
      "Digital FTE prototype",
      "Agent Factory methodology",
    ],
    github:
      "https://github.com/Sohail-AI-Architect/ai-customer-support-worker",
    demo: "https://ai-fde-lab.vercel.app",
  },
  {
    title: "AI FAQ Reply Drafter",
    slug: "ai-faq-reply-drafter",
    category: "AI Agent",
    description:
      "An AI Workers demo built with Next.js 14 and Groq (Qwen) tools for AI code review and FAQ-grounded custom replies.",
    status: "completed",
    featured: false,
    technologies: ["Next.js 14", "TypeScript", "Groq", "Qwen", "AI Tools"],
    features: [
      "Automated FAQ reply drafting",
      "AI code review and FAQ-grounded tools",
      "Live demo deployment",
    ],
    github: "https://github.com/Sohail-AI-Architect/ai-faq-reply-drafter",
    demo: "https://ai-faq-reply-drafter.vercel.app",
  },
  {
    title: "LearnFlow Skills",
    slug: "learnflow-skills",
    category: "MCP / Agent Tooling",
    description:
      "Reusable MCP Code Execution Skills, built for Hackathon III.",
    status: "completed",
    featured: false,
    technologies: ["Python", "MCP"],
    features: [
      "Reusable MCP code execution skills",
      "Built for Hackathon III",
    ],
    github: "https://github.com/Sohail-AI-Architect/learnflow-skills",
  },
  {
    title: "Physical AI & Humanoid Robotics Textbook",
    slug: "physical-ai-humanoid-robotics-textbook",
    category: "AI-Native Content System",
    description:
      "An AI-native university textbook on Physical AI & Humanoid Robotics, built with Docusaurus v3 — a governed, agent-readable content system.",
    status: "completed",
    featured: false,
    technologies: ["TypeScript", "Docusaurus"],
    features: [
      "AI-native university textbook",
      "Agent-readable content system",
      "Docusaurus v3 governed publishing",
    ],
    github:
      "https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook",
    demo: "https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app",
  },
  {
    title: "MCP Server (Agent Connector)",
    slug: "mcp-server-agent-connector",
    category: "MCP / Agent Tooling",
    description:
      "A custom Model Context Protocol server built to connect agents to external tools and data.",
    status: "completed",
    featured: false,
    technologies: ["Python", "MCP"],
    features: [
      "Custom MCP server",
      "Connects agents to external tools and data",
    ],
    github:
      "https://github.com/Sohail-AI-Architect/connect_agent_mcp_server",
  },
];
