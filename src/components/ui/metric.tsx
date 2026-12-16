import * as React from "react";
import { Triangle } from "lucide-react";

import { cn } from "@/lib/utils";

export interface MetricProps extends React.ComponentProps<"div"> {
  /** What the number counts. */
  label: string;
  /** A line above the label, like a person's role. */
  role?: string;
  /** The number, with a unit if it needs one. */
  value: string;
  /** Percent change since the last revision. Use a minus for a drop. */
  change?: number;
}

/**
 * One number worth knowing, and how much it changed. The reference list uses it
 * to show a jump in citations to a reviewer's work.
 */
export function Metric({ className, label, role, value, change, ...props }: MetricProps) {
  return (
    <div
      className={cn("border-l-(length:--line-width-strong) border-border-active pl-4", className)}
      {...props}
    >
      {role && <p className="text-base italic">{role}</p>}
      <p className="text-base">{label}</p>
      <p className="mt-1 flex items-center gap-2 text-xl">
        {value}
        {change !== undefined && (
          <span className="flex items-center gap-1 text-base">
            <Triangle
              aria-hidden
              fill="currentColor"
              className={cn("size-3", change < 0 && "rotate-180")}
            />
            <span className="sr-only">{change < 0 ? "down" : "up"} </span>
            {Math.abs(change)}%
          </span>
        )}
      </p>
    </div>
  );
}
