import React from "react";
import { Calculator, Layers, Shield } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROFILE } from "@/data/portfolio";

const PILLARS = [
  {
    icon: Layers,
    title: "Enterprise & Judicial Systems",
    description:
      "Architecting multi-application portals and cross-agency API workflows for national-scale systems including ICCMS, ERMS, and POESSA's FFMS.",
  },
  {
    icon: Calculator,
    title: "Accounting & Financial Rigor",
    description:
      "Formal accounting training informs how I design ledgers, transaction tracking, budgeting interfaces, and immutable audit trails.",
  },
  {
    icon: Shield,
    title: "Quality, Testing & Deployment",
    description:
      "Focused on clean TypeScript/C# architecture, unit & E2E testing, UI workflow optimization, and secure public portal delivery.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Where software architecture meets financial discipline."
          description="A dual academic foundation in Software Engineering and Accounting allows me to translate complex institutional and financial rules directly into reliable software."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm dark:shadow-card-dark flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Professional Summary
                </h3>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div>
                  <div className="font-mono text-2xl font-bold text-emerald-500">
                    Dual
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    BSSE + BA Accounting Degrees
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-emerald-500">
                    3+
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Enterprise &amp; FinTech Orgs
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-emerald-500/40 hover:shadow-glow">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-foreground group-hover:text-emerald-500 transition-colors">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
