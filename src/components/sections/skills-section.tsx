import React from "react";
import { Cloud, Code, Compass, Layout } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { SKILL_GROUPS } from "@/data/portfolio";

const GROUP_ICONS = [Code, Layout, Cloud, Compass];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-border/70 bg-card/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical toolkit & engineering practices."
          description="Core languages, frontend frameworks, cloud tooling, and delivery standards I rely on in production."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <Reveal key={group.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-emerald-500/35">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        {group.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-background/70 px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-500"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
