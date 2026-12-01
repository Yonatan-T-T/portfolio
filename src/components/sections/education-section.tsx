import React from "react";
import { Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { CERTIFICATES, EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education &amp; Certificates"
          title="Academic foundation &amp; specialized training."
          description="Dual undergraduate degrees in Software Engineering and Accounting, complemented by data science and AI certifications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Degrees */}
          <div className="lg:col-span-7 space-y-4">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.degree} delay={idx * 0.08}>
                <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-emerald-500/35">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground">
                          {edu.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground shrink-0 rounded-md border border-border bg-background/60 px-2.5 py-1 self-start">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-3 pl-[54px] text-sm text-muted-foreground leading-relaxed">
                    {edu.focus}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Certificates */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5 border-b border-border pb-4 mb-4">
                  <Award className="h-5 w-5 text-emerald-500" />
                  <h3 className="text-base font-bold text-foreground">
                    Verified Certificates
                  </h3>
                </div>

                <div className="space-y-4">
                  {CERTIFICATES.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl border border-border/80 bg-background/60 p-4 transition-colors hover:border-emerald-500/30"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <Badge variant="emerald" className="text-[11px]">
                          {cert.category}
                        </Badge>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {cert.issuer}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-foreground leading-snug">
                        {cert.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
