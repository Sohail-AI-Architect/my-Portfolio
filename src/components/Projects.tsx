"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Boxes, Database, Fingerprint, Headphones, Landmark, Layers, MessagesSquare, Network, Radio, Search, ShieldCheck, Workflow } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { GithubIcon } from "./SocialIcons";

const filters = ["All projects", "Live demos", "AI", "Commerce", "Backend", "Interactive"] as const;
const diagrams = {
  bank: {
    color: "#7dd3fc", icon: Landmark,
    nodes: [[Fingerprint, "Identity"], [ShieldCheck, "Transfer"], [Database, "Ledger"]],
  },
  stockroom: {
    color: "#6ee7b7", icon: Boxes,
    nodes: [[Layers, "MCP tools"], [Network, "Workers"], [Database, "Neon"]],
  },
  support: {
    color: "#c4b5fd", icon: Headphones,
    nodes: [[MessagesSquare, "Channels"], [Search, "Search"], [Workflow, "Routing"]],
  },
  voxai: {
    color: "#fda4af", icon: Radio,
    nodes: [[Radio, "Voice"], [MessagesSquare, "Response"], [Headphones, "Playback"]],
  },
} as const;

function Preview({ project }: { project: Project }) {
  const diagram = diagrams[project.preview as keyof typeof diagrams];
  if (!diagram) {
    return (
      <Image
        src={`/projects/${project.preview}.webp`}
        width={960}
        height={600}
        alt={`${project.title} web interface`}
        unoptimized
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.025]"
      />
    );
  }
  const Icon = diagram.icon;
  return (
    <div aria-hidden="true" className="grid h-full place-content-center gap-5 px-2 sm:gap-7"
      style={{ color: diagram.color, background: `radial-gradient(ellipse at top, ${diagram.color}30, transparent 75%), radial-gradient(#ffffff13 1px, transparent 1px) 0 0 / 16px 16px, #080f18` }}>
      <div className="flex items-center justify-center gap-3">
        <Icon className="size-7 sm:size-9" />
        <span className="text-lg font-semibold tracking-tight text-white sm:text-2xl">{project.title}</span>
      </div>
      <div className="flex items-center">
        {diagram.nodes.map(([Node, label], index) => (
          <div key={label} className="flex items-center">
            {index > 0 && <span className="h-px w-3 bg-current opacity-50 md:w-5 xl:w-9" />}
            <div className="grid w-[4.6rem] place-items-center gap-2 rounded-xl border border-current/30 bg-black/25 py-3 sm:w-24 sm:py-4">
              <Node className="size-5 sm:size-6" />
              <span className="font-mono text-[11px] sm:text-xs">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#081510] transition-colors hover:border-[#00FF88]/55 focus-within:border-[#00FF88]">
      <div className="aspect-[8/5] overflow-hidden border-b border-white/10">
        <Preview project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#73e9b5]">{project.category}</p>
        <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
        <p className="mt-2 mb-5 flex-1 text-base leading-relaxed text-gray-300">{project.description}</p>
        <ul aria-label="Technology stack" className="mb-5 flex flex-wrap gap-2">
          {project.technologies.map(tech => (
            <li key={tech} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-200">{tech}</li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub for ${project.title}`}
            className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-gray-200 hover:text-[#00FF88]">
            <GithubIcon className="size-4" /> GitHub
          </a>
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#00FF88] px-4 text-sm font-semibold text-[#02110b] hover:bg-[#76ffbe]">
              Live Demo <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ) : (
            <span className="text-xs text-gray-400">{project.slug === "learn-mcp" ? "22 steps · CI verified" : "Source & setup"}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All projects");
  const filtered = projects.filter(p => active === "All projects" ||
    (active === "Live demos" ? Boolean(p.demo) : p.field === active));

  return (
    <section id="projects" aria-labelledby="work-title" className="relative border-y border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#00FF88]">Selected work</p>
        <h2 id="work-title" className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Projects you can explore</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          Try a live demo or explore the code behind a storefront, AI assistant or business API.
        </p>
        <div className="mt-7 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button key={filter} aria-pressed={active === filter} onClick={() => setActive(filter)}
                className="min-h-11 rounded-full border border-white/15 px-4 text-sm text-gray-300 transition-colors hover:border-white/50 aria-pressed:border-[#00FF88] aria-pressed:bg-[#00FF88]/10 aria-pressed:text-[#00FF88]">
                {filter === "AI" ? "AI & MCP" : filter}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="font-mono text-xs text-gray-400">{filtered.length} of {projects.length} projects</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
