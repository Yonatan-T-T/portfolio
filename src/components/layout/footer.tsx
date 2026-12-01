import React from "react";
import { Github, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-sm font-bold text-emerald-500">
              {PROFILE.monogram}
            </span>
            <span className="text-sm font-semibold text-foreground">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Software Engineer · Bridging Enterprise Architecture &amp; Financial
            Precision.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={`tel:${PROFILE.phone}`}
            className="inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{PROFILE.phone}</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          &copy; {year} {PROFILE.shortName} Built with Next.js &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}
