"use client";

import { ExternalLink, Folder } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";

function ProjectCard({ project }: { project: Project }) {
  const statusColors: Record<string, string> = {
    completed: "text-[#00FF88] bg-[#00FF88]/10",
    "in-progress": "text-yellow-400 bg-yellow-400/10",
    planned: "text-gray-400 bg-white/10",
  };

  return (
    <div className="group flex flex-col h-full p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:border-[#00FF88]/30 hover:bg-[#00FF88]/[0.03] transition-all duration-300 hover:shadow-lg hover:shadow-[#00FF88]/5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Folder className="w-5 h-5 text-[#00FF88]" />
          <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">
            {project.category}
          </span>
        </div>
        {project.featured && (
          <span className="px-2 py-0.5 text-[10px] font-mono text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/20 rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Title & Description */}
      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00FF88] transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Features */}
      {project.features.length > 0 && (
        <ul className="mb-4 space-y-1.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-1 h-1 rounded-full bg-[#00FF88]/50" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-[10px] font-mono text-gray-400 bg-white/5 border border-white/10 rounded"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <span
          className={`px-2 py-0.5 text-[10px] font-mono rounded ${
            statusColors[project.status] || statusColors.planned
          }`}
        >
          {project.status.replace("-", " ")}
        </span>
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-gray-500 hover:text-[#00FF88] transition-colors"
              aria-label={`GitHub - ${project.title}`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-gray-500 hover:text-[#00FF88] transition-colors"
              aria-label={`Live demo - ${project.title}`}
              title={project.demoNote ?? `Live demo - ${project.title}`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
      {project.demoNote && (
        <p className="mt-2 text-[10px] font-mono text-gray-500">
          {project.demoNote}
        </p>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            badge="Projects"
            title="Featured Work"
            description="AI agents, SaaS applications, and automation systems I'm building."
          />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.05}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
