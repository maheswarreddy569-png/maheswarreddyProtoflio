"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  X,
  ShoppingCart,
  Users,
  Layers,
  Truck,
  Terminal,
  BookOpen,
  Landmark,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolio";

const CATEGORIES: Array<"All" | Project["category"]> = [
  "All",
  "Full Stack",
  "QA Automation",
  "Java & Desktop",
];

function ProjectThumbnail({ project }: { project: Project }) {
  const icons: Record<Project["previewType"], React.ComponentType<{ className?: string }>> = {
    ecommerce: ShoppingCart,
    roommate: Users,
    sriramu: Layers,
    samba: Truck,
    automation: Terminal,
    library: BookOpen,
    atm: Landmark,
  };
  const Icon = icons[project.previewType];

  return (
    <div className="relative h-48 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#0b0b0e] p-4">
      {/* Subtle Grid & Red Glow */}
      <div className="absolute inset-0 bg-cyber-grid opacity-50" />
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#E50914]/20 blur-2xl" />

      {/* Mockup Window */}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121216]/90 p-3.5 shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E50914]" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="rounded bg-[#E50914]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E50914]">
            {project.category}
          </span>
        </div>

        <div className="my-auto flex items-center gap-3.5 py-2">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.25)]">
            <Icon className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="truncate text-xs font-bold text-white">
              {project.subtitle}
            </div>
            <div className="flex gap-1.5">
              <div className="h-1.5 w-16 rounded-full bg-[#E50914]/60" />
              <div className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>
            <div className="flex gap-1.5">
              <div className="h-1.5 w-12 rounded-full bg-white/15" />
              <div className="h-1.5 w-20 rounded-full bg-white/10" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span>{project.features.length} Core Modules</span>
          <span className="text-[#E50914]">{project.technologies[0]}</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<"All" | Project["category"]>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914]">
              Featured Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)]">
              Selected <span className="text-[#E50914]">Projects</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                  filter === cat
                    ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[#E50914]/50 hover:text-[var(--text-primary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <ProjectThumbnail project={project} />

                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E50914]">
                    {project.subtitle}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)] font-[family-name:var(--font-space-grotesk)] group-hover:text-[#E50914] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="rounded-md border border-[var(--border-subtle)] bg-white/5 px-2 py-1 font-mono text-[11px] text-[#E50914]">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E50914]/40 bg-[#E50914]/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] transition-all hover:bg-[#E50914] hover:text-white"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E50914]/40 bg-[#111111] text-white shadow-[0_0_60px_rgba(229,9,20,0.3)]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-[#E50914]"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectThumbnail project={activeProject} />

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                    {activeProject.subtitle} • {activeProject.category}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1.5 text-2xl font-extrabold font-[family-name:var(--font-space-grotesk)]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {activeProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
                    Key Features &amp; Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-zinc-200"
                      >
                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#E50914]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
