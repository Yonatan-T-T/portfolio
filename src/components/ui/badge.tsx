import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "emerald" | "outline" | "subtle";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        variant === "default" &&
          "bg-muted text-foreground border border-border",
        variant === "emerald" &&
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25",
        variant === "outline" &&
          "border border-border text-muted-foreground bg-transparent",
        variant === "subtle" &&
          "bg-foreground/5 text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}
