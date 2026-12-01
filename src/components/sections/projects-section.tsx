"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  Github,
  Lock,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectModal } from "@/components/sections/project-modal";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Enterprise",
  "Full-Stack .NET",
  "Next.js / AI",
  "FinTech & Auctions",
] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected engineering case studies."
            description="Production judicial infrastructure and full-stack personal systems spanning .NET Clean Architecture, Next.js 15, and FinTech workflows."
            className="mb-0"
          />

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    active
                      ? "bg-emerald-500 text-slate-950 shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* #1 Featured Spotlight Card (ICCMS) */}
        {featured && (
          <Reveal className="mb-8">
            <article className="group relative overflow-hidden rounded-2xl border border-emerald-500/35 bg-card p-6 sm:p-8 shadow-card-dark transition-all duration-300 hover:border-emerald-500/60 hover:shadow-glow">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
              />

              <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="emerald">
                      <Sparkles className="h-3 w-3" />
                      Flagship Project
                    </Badge>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {featured.timeframe}
                    </Badge>
                    {featured.confidential && (
                      <Badge variant="subtle" className="font-mono text-[11px]">
                        <Lock className="h-3 w-3 text-emerald-500" />
                        Enterprise / Confidential
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    {featured.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {featured.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {featured.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featured.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="font-mono text-[11px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featured)}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-emerald-400"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Architectural Preview Diagram */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-border bg-background/80 p-4 sm:p-5">
                    <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-500">
                        {featured.accentLabel}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        Architecture
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {featured.diagramNodes.map((node, i) => (
                        <div
                          key={node.label}
                          className="rounded-lg border border-border bg-card p-3 transition-colors group-hover:border-emerald-500/25"
                        >
                          <div className="font-mono text-[10px] text-emerald-500">
                            0{i + 1}
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-foreground">
                            {node.label}
                          </div>
                          <div className="mt-0.5 text-[11px] text-muted-foreground">
                            {node.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 2-Column Grid for Remaining Case Studies */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-emerald-500/40 hover:shadow-glow">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                        <FolderGit2 className="h-4 w-4" />
                      </span>
                      <Badge
                        variant="outline"
                        className="font-mono text-[11px]"
                      >
                        {project.category}
                      </Badge>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground group-hover:text-emerald-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Mini Architecture Flow */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-border/80 bg-background/60 p-3">
                    {project.diagramNodes.map((node) => (
                      <div key={node.label} className="truncate">
                        <div className="text-[11px] font-semibold text-foreground truncate">
                          {node.label}
                        </div>
                        <div className="text-[10px] text-muted-foreground truncate">
                          {node.detail}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <Badge
                        key={tech}
                        variant="subtle"
                        className="font-mono text-[11px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 6 && (
                      <Badge variant="subtle" className="font-mono text-[11px]">
                        +{project.techStack.length - 6}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Local / Private Repo
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        allProjects={PROJECTS}
      />
    </section>
  );
}
