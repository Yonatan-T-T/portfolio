"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Landmark,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 bg-grid-pattern bg-[size:48px_48px]"
    >
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.14),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)}>
              <Badge variant="emerald" className="mb-6 px-3 py-1 text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  Software Engineer · Enterprise &amp; FinTech Systems
                </span>
              </Badge>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08]"
            >
              Engineering scalable software with{" "}
              <span className="text-emerald-500">financial-grade</span>{" "}
              precision.
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              I&apos;m{" "}
              <strong className="font-semibold text-foreground">
                {PROFILE.name}
              </strong>
              —a Software Engineer combining a{" "}
              <span className="text-foreground font-medium">
                B.Sc. in Software Engineering
              </span>{" "}
              and a{" "}
              <span className="text-foreground font-medium">
                B.A. in Accounting
              </span>{" "}
              to architect enterprise platforms, court case management portals,
              and high-integrity financial systems.
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-500/25 transition-all hover:bg-emerald-400 active:scale-[0.99]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-emerald-500/50 hover:bg-muted/70"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-emerald-500" />
                React · TypeScript · Next.js · .NET
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Landmark className="h-3.5 w-3.5 text-emerald-500" />
                BSSE + BA Accounting
              </span>
            </motion.div>
          </div>

          {/* Right Column: Architectural Profile Card */}
          <motion.div {...fadeUp(0.16)} className="lg:col-span-5">
            <div className="relative rounded-2xl border border-border bg-card/90 p-6 shadow-card-dark backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-emerald-500" />
                  <span className="font-mono text-xs font-medium text-muted-foreground">
                    engineer.profile.json
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-500">
                  <ShieldCheck className="h-3 w-3" />
                  Production Ready
                </span>
              </div>

              <div className="mt-5 space-y-4 font-mono text-xs">
                <div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    Current Focus
                  </div>
                  <div className="mt-1 text-sm font-sans font-semibold text-foreground">
                    ICCMS &amp; ERMS — Perago Systems
                  </div>
                  <div className="mt-0.5 text-muted-foreground">
                    iccms-apps &amp; iccms-services · Public & Court Portal
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      Engineering
                    </div>
                    <div className="mt-1 text-sm font-sans font-semibold text-foreground">
                      B.Sc. Software Eng.
                    </div>
                    <div className="mt-0.5 text-muted-foreground">HiLCoE</div>
                  </div>
                  <div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      Domain Edge
                    </div>
                    <div className="mt-1 text-sm font-sans font-semibold text-foreground">
                      B.A. Accounting
                    </div>
                    <div className="mt-0.5 text-muted-foreground">
                      St. Mary&apos;s Univ.
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    Primary Stack
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "TypeScript",
                      "React",
                      "Next.js",
                      "Tailwind CSS",
                      "C# / .NET",
                      "SQL",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-card px-2 py-0.5 text-[11px] text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
