"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject?: (project: ProjectCaseStudy) => void;
  allProjects?: ProjectCaseStudy[];
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
  allProjects = [],
}: ProjectModalProps) {
  const currentIndex = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prevProject && onSelectProject) {
        onSelectProject(prevProject);
      }
      if (e.key === "ArrowRight" && nextProject && onSelectProject) {
        onSelectProject(nextProject);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, prevProject, nextProject, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="emerald">{project.category}</Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.timeframe}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-xl sm:text-2xl font-bold text-foreground"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="mt-6 rounded-xl border border-border bg-background/60 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-500 mb-3">
                System Architecture Flow
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                {project.diagramNodes.map((node, i) => (
                  <div
                    key={node.label}
                    className="relative rounded-lg border border-border bg-card p-3"
                  >
                    <div className="font-mono text-[10px] text-muted-foreground">
                      0{i + 1}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-foreground">
                      {node.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground leading-snug">
                      {node.detail}
                    </div>
                    {i < project.diagramNodes.length - 1 && (
                      <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-emerald-500 bg-background rounded-full" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Overview & Architecture */}
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Overview
                </h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Technical Architecture
                </h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {project.architectureSummary}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Key Features &amp; Deliverables
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="outline" className="font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links & Prev/Next Case Study Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.confidential && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                    <Lock className="h-3.5 w-3.5 text-emerald-500" />
                    Confidential Enterprise System (No Public Repo)
                  </span>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-emerald-500/50 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {onSelectProject && (prevProject || nextProject) && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevProject}
                    onClick={() => prevProject && onSelectProject(prevProject)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-emerald-500/40 disabled:pointer-events-none disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextProject}
                    onClick={() => nextProject && onSelectProject(nextProject)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-emerald-500/40 disabled:pointer-events-none disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
