// Site configuration - Edit this file to update portfolio content
export const siteConfig = {
  name: "Sohail Nawaz",
  // Canonical site URL. Override with NEXT_PUBLIC_SITE_URL once a custom domain is live.
  domain: "potfolio-ten-smoky.vercel.app",
  title: "Agentic AI Developer | AI Agents · SaaS · Cloud-Native Systems",
  description:
    "Agentic AI Developer building AI agents, Digital FTEs, SaaS applications, automation systems, and cloud-native software for real-world business problems.",
  ogImage: "/og.png",
  canonicalUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://potfolio-ten-smoky.vercel.app",

  // Professional positioning
  hero: {
    headline: "Agentic AI Developer",
    subtitle:
      "Next.js 16 · FastAPI · MCP · Cloudflare Workers",
    description:
      "I’m Sohail Nawaz. I build AI assistants, storefronts and business tools that connect to your data and fit the way your team works.",
    availability: "Open to freelance and full-time work",
    location: "Pakistan · Remote",
  },

  // Navigation
  nav: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  // Social links — replace these with your real URLs
  social: {
    github: "https://github.com/Sohail-AI-Architect",
    linkedin: "https://www.linkedin.com/in/sohail-nawaz-96986a2aa",
    email: "sohailmahum8@gmail.com",
  },

  // About section
  about: {
    title: "About Me",
    headline: "Building AI-Native Software Systems",
    paragraphs: [
      "I build AI-native software systems that combine intelligent agents, modern web applications, APIs, databases, and cloud infrastructure.",
      "My focus isn't simply writing code — it's understanding the problem, defining the desired outcome, and architecting a system that delivers real value.",
      "From designing AI agents that reason and use tools, to deploying production SaaS applications on the cloud, I work across the full stack to ship intelligent systems.",
      "I've also trained hands-on in the Agent Factory methodology — authoring SKILL.md files, building MCP tool integrations, and designing Systems of Record that let agents reason over real business data.",
    ],
  },

  // Stats
  stats: [
    { value: "10", label: "Flagship Projects" },
    { value: "7", label: "Live Demos" },
    { value: "22", label: "MCP Learning Steps" },
    { value: "Remote", label: "Worldwide" },
  ],

  // Process steps
  process: [
    {
      step: "01",
      title: "Understand",
      description:
        "Understand the business problem and desired outcome.",
    },
    {
      step: "02",
      title: "Specify",
      description:
        "Define requirements, behavior, tools, constraints, and success criteria.",
    },
    {
      step: "03",
      title: "Build",
      description:
        "Build the AI agent, application, APIs, tools, and workflows.",
    },
    {
      step: "04",
      title: "Evaluate",
      description:
        "Test behavior, edge cases, reliability, and expected outcomes.",
    },
    {
      step: "05",
      title: "Deploy",
      description:
        "Deploy the system and prepare it for real users.",
    },
  ],

  // Why work with me
  whyWorkWithMe: [
    {
      title: "Outcome Focused",
      description:
        "I focus on solving the business problem, not just writing code.",
    },
    {
      title: "AI-Native",
      description:
        "I build systems around AI agents, automation, tools, and intelligent workflows.",
    },
    {
      title: "Full-Stack",
      description:
        "Frontend, backend, APIs, databases, AI integration, and deployment.",
    },
    {
      title: "Production Mindset",
      description:
        "Systems should be testable, maintainable, secure, and deployable.",
    },
  ],

  // AI Assistant
  assistant: {
    name: "AI Portfolio Assistant",
    greeting: "What are you looking to build? I can point you to a relevant project, explain Sohail’s stack or help you get in touch.",
  },

  // Contact CTA
  contact: {
    headline: "Let's Build Something Intelligent Together",
    description:
      "Have an AI product, automation idea, or business workflow that could be improved with intelligent software?",
    buttons: {
      primary: {
        label: "Let's Work Together",
        href: "mailto:sohailmahum8@gmail.com?subject=Project%20Inquiry",
      },
      secondary: { label: "View GitHub", href: "https://github.com/Sohail-AI-Architect" },
      tertiary: { label: "Email Me", href: "mailto:sohailmahum8@gmail.com" },
    },
  },

  // Footer
  footer: {
    tagline: "Building intelligent software for real-world problems.",
    copyright: "© 2026 Sohail Nawaz. All rights reserved.",
    builtWith: "Built with Next.js",
  },
};
