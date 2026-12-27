# Sohail Nawaz — Agentic AI Developer Portfolio

[![CI](https://github.com/Sohail-AI-Architect/my-Portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Sohail-AI-Architect/my-Portfolio/actions/workflows/ci.yml)

**Live site:** https://potfolio-ten-smoky.vercel.app/
**GitHub:** https://github.com/Sohail-AI-Architect
**LinkedIn:** https://www.linkedin.com/in/sohail-nawaz-96986a2aa
**Email:** sohailmahum8@gmail.com

A production-ready, responsive portfolio for an Agentic AI Developer,
showcasing real deployed AI agents built on governed SKILL.md files,
deterministic policy checkers, and evaluation-tested Workers — not just
static project cards. Built with Next.js, TypeScript, Tailwind CSS, and
Framer Motion.

[![MIT](https://img.shields.io/badge/license-MIT-166534)](LICENSE) ![Next.js](https://img.shields.io/badge/Next.js-155e75) ![TypeScript](https://img.shields.io/badge/TypeScript-155e75)

## Try the demo

Open a featured project and compare the live experience with the source code. The assistant configuration is documented separately from the public portfolio content.

[Open the demo](https://potfolio-ten-smoky.vercel.app) · [Inspect CI runs](https://github.com/Sohail-AI-Architect/my-Portfolio/actions)

## Featured Work

- **Stockroom MCP Apps (`learn-mcp`)** — a 21-step multi-tenant remote MCP
  server and MCP Apps build on Cloudflare Workers (MCP SDK v2, Better Auth,
  Neon Postgres with RLS and pgvector, React MCP Apps widgets, Durable
  Objects, Queues, Workflows, Stripe). The capstone has 47 passing tests
  across 9 files and an OAuth-protected live MCP endpoint.
- **TaskFlow (`hackathon-2-todo-app`)** — an AI-powered todo workspace with
  tasks, analytics, and a chat assistant, built with Next.js and FastAPI.
- **ChaiCraft — AI Tea Sommelier** — a Next.js 14 chat interface
  (`my-tea-app-frontend`) paired with a FastAPI + Groq backend
  (`fastapi-groq-backend`).
- **Claude Code Loop Engineering** — a monorepo of 12 progressive Loop
  Engineering projects covering watch loops, test-first loops, daily
  routines, gates, and rehearsals.
- **E-Commerce Support Agent** — a governed support agent using a
  deterministic policy engine for refund decisions, with a live Merchant
  Governance dashboard (audit trail, HITL escalation, policy violations
  prevented).
- **Meeting Action Extractor** — a Digital FTE that extracts action items
  from meeting notes, built on a governed SKILL.md and validated against a
  5-case eval set.

See the Projects section on the live site for the full list of 14 projects.

## Methodology

The AI projects follow the same build pattern: a governed **SKILL.md** that
encodes domain judgment, a **Worker** that acts on it, and an **eval set**
(or deterministic checker) that proves the behavior — the same trio used to
build production-grade AI Workers, sometimes called "Digital FTEs." This is
a deliberate choice, not incidental: judgment lives in a reviewable file,
not buried in a prompt or hardcoded in logic.

## Features

- **Dark developer aesthetic** — terminal-inspired design with neon green accents
- **Fully responsive** — optimized for 320px to 1920px+
- **Accessible** — semantic HTML, keyboard navigation, reduced motion support
- **SEO optimized** — Open Graph, Twitter cards, canonical URL, structured metadata
- **AI portfolio assistant** — floating chat UI backed by a server-side Groq route
- **Client-side CV generation** — "Download CV" builds a PDF in the browser with jsPDF; no static `/cv.pdf` is required
- **Security headers** — CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP
- **Performance** — static generation, optimized fonts, minimal JS
- **Data-driven** — edit `src/data/*.ts` to update content without touching components
- **Vercel-ready** — zero-config deployment

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React icons
- jsPDF (client-side CV generation)
- Groq API (`openai/gpt-oss-120b`, server-side only)

## Sections

1. **Navigation** — sticky navbar with mobile hamburger menu and Download CV button
2. **Hero** — headline, terminal animation, tech badges, CTAs
3. **About** — bio + stat cards
4. **Expertise** — 13 AI capability cards
5. **Services** — 6 service cards with technology tags
6. **Tech Stack** — categorized technology grid
7. **Projects** — 14 project cards with GitHub and live demo links
8. **Process** — 5-step development workflow
9. **Why Work With Me** — 4 value proposition cards
10. **Contact CTA** — strong final call-to-action
11. **Footer** — brand, navigation, social links, copyright
12. **AI Assistant** — floating Groq-powered chat widget (`/api/chat`)

<details>
<summary>Blank configuration checklist</summary>

Copy only the settings you need into local environment files. Keep credentials outside Git.

| Template | Variable | Local value |
| --- | --- | --- |
| [.env.example](.env.example) | `GROQ_API_KEY` | |
| [.env.example](.env.example) | `NEXT_PUBLIC_SITE_URL` | |

</details>

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The base portfolio works without any environment variables. To enable the
AI assistant locally, add `GROQ_API_KEY` to `.env.local` (leave it empty in
`.env.example`; never commit `.env.local`).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GROQ_API_KEY` | Server-side only; required for the AI assistant | Groq API key used by `src/app/api/chat/route.ts`. If missing, the route returns a graceful 503 message and the rest of the site still works. Never prefix it with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public canonical site URL used for metadata, `robots.txt`, and `sitemap.xml`. Defaults to `https://potfolio-ten-smoky.vercel.app`. |

Copy `.env.example` to `.env.local` for local development. Add the same
variables in the Vercel project settings for production.

## Production Build

```bash
npm run build
npm start
```

## Linting, Typechecking & CI Checks

```bash
npm run lint
npm run typecheck
npm run build
```

The root GitHub Actions workflow (`.github/workflows/ci.yml`) runs on pushes
and pull requests to `main`:

1. **Repository hygiene** (Python 3.12): required files, no tracked `.env*`
   except `.env.example`, UTF-8 without BOM, no NUL or `U+FFFD`, LF line
   endings, and a secret-pattern scan with placeholders and lockfile
   integrity hashes allowlisted.
2. **Build** (Node 22): `npm ci`, `npm run lint`, `npm run typecheck`,
   `npm run build`.

Run the hygiene check locally after staging changes:

```bash
python scripts/ci_hygiene.py
```

## Deployment to Vercel

1. Push your repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel auto-detects Next.js — no configuration needed
5. Add `GROQ_API_KEY` (and optionally `NEXT_PUBLIC_SITE_URL`) in the Vercel project's environment variables
6. Click **Deploy**
7. (Optional) Add your custom domain in Vercel settings and update `NEXT_PUBLIC_SITE_URL`

### Environment Variables

The base portfolio needs no environment variables. The AI chat assistant
requires `GROQ_API_KEY` on the server — see `.env.example` for reference.

## Customization

### Update Content

Edit the data files in `src/data/`:

| File | Controls |
|------|----------|
| `site.ts` | Site name, title, description, hero text, about, stats, process, contact, footer |
| `projects.ts` | Project list and project cards |
| `services.ts` | Service cards |
| `skills.ts` | Expertise items + tech stack categories |

### Add a New Project

1. Open `src/data/projects.ts`
2. Add a project object to the `projects` array
3. The project card appears automatically in the portfolio

### Update Social Links

Edit `social` in `src/data/site.ts`:

```ts
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  email: "you@example.com",
},
```

The CV is generated in the browser by `src/lib/generate-cv.ts` using data
from `site.ts`, `projects.ts`, and `skills.ts`; there is no `public/cv.pdf`
to maintain.

### Update Brand Name

Change `name`, `domain`, and `canonicalUrl` in `src/data/site.ts`.

## Project Structure

```
.github/
  workflows/ci.yml    — Root CI: hygiene + lint/typecheck/build
public/
  og.png              — Open Graph image (1200x630)
scripts/
  ci_hygiene.py       — Required files, encoding, LF and secret scan
src/
  app/
    api/chat/route.ts — Groq-powered AI assistant endpoint (server-side)
    favicon.ico
    globals.css       — Global styles + theme
    layout.tsx        — Root layout with fonts + metadata from siteConfig
    page.tsx          — Home page (assembles all sections)
    robots.ts         — robots.txt
    sitemap.ts        — sitemap.xml
  components/
    Navbar.tsx        — Navigation bar + Download CV button
    Hero.tsx          — Hero section
    Terminal.tsx      — Terminal animation card
    About.tsx         — About section with stats
    Expertise.tsx     — AI capabilities grid
    Services.tsx      — Service cards
    TechStack.tsx     — Technology categories
    Projects.tsx      — Project cards + GitHub/demo links
    Process.tsx       — Development process timeline
    WhyWorkWithMe.tsx — Value propositions
    ContactCTA.tsx    — Contact call-to-action
    Footer.tsx        — Footer
    AIChat.tsx        — Floating AI assistant chat widget
    SectionHeading.tsx — Reusable section header
    FadeIn.tsx        — Scroll-triggered animation wrapper
    SocialIcons.tsx   — GitHub & LinkedIn SVG icons
  data/
    site.ts           — Site-wide configuration
    projects.ts       — Project data
    services.ts       — Service data
    skills.ts         — Expertise + tech stack data
  lib/
    generate-cv.ts    — Client-side PDF CV generator
    portfolio-context.ts — Portfolio context + system prompt for the AI assistant
    site-url.ts       — Canonical site URL helper
```

## License

[MIT](LICENSE) © 2026 Sohail Nawaz
