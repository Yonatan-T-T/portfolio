import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
          variant === "primary" &&
            "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-sm shadow-emerald-500/20 active:scale-[0.99]",
          variant === "secondary" &&
            "bg-muted text-foreground hover:bg-muted/80 border border-border",
          variant === "outline" &&
            "border border-border bg-transparent text-foreground hover:border-emerald-500/50 hover:bg-emerald-500/5",
          variant === "ghost" &&
            "bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/60",
          size === "sm" && "h-9 px-3.5 text-xs",
          size === "md" && "h-10 px-5 text-sm",
          size === "lg" && "h-12 px-6 text-sm",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
