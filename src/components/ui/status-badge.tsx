import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-1 whitespace-nowrap [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "bg-status-neutral text-status-neutral-foreground",
        info: "bg-status-info text-status-info-foreground",
        success: "bg-status-success text-status-success-foreground",
        warning: "bg-status-warning text-status-warning-foreground",
        error: "bg-status-error text-status-error-foreground",
      },
      size: {
        sm: "gap-1 text-sm [&_svg]:size-4",
        md: "gap-2 text-base [&_svg]:size-5",
      },
    },
    defaultVariants: { tone: "neutral", size: "sm" },
  },
);

export interface StatusBadgeProps extends React.ComponentProps<"span"> {
  /** Sets the color. The text has to carry the meaning too. */
  tone?: "neutral" | "info" | "success" | "warning" | "error";
  /** sm on submission cards, md on a submission's own page. */
  size?: "sm" | "md";
  /** Shows which kind of signal the submission has. */
  icon?: React.ReactNode;
}

/**
 * Says where a submission stands or what's wrong with it. Keep it to a few
 * words, and never rely on the color alone.
 */
export function StatusBadge({
  className,
  tone = "neutral",
  size = "sm",
  icon,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ tone, size }), className)} {...props}>
      {icon}
      {children}
    </span>
  );
}
