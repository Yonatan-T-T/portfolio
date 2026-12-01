import React from "react";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-border/70 bg-card/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Enterprise systems shipped in production."
          description="Building mission-critical judicial portals, fund management platforms, and ERP integrations across Ethiopia's technology sector."
        />

        <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-border md:before:left-6">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <div className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border md:left-3.5 ${
                    exp.current
                      ? "border-emerald-500 bg-emerald-500/20"
                      : "border-border bg-card"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.current ? "bg-emerald-500" : "bg-muted-foreground/60"
                    }`}
                  />
                </span>

                <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 transition-colors hover:border-emerald-500/35">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-foreground">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <Badge variant="emerald">Current</Badge>
                        )}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-muted-foreground shrink-0 rounded-md border border-border bg-background/60 px-2.5 py-1">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-border/70">
                    {exp.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="font-mono text-[11px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
