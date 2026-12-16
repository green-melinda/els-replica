import * as React from "react";

import { cn } from "@/lib/utils";

export interface PageMessageProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** What happened, as a full sentence. */
  title: string;
  /** What someone can do about it. */
  description: string;
  /** Details for a support request, like an error code. */
  details?: { label: string; value: string }[];
  /** A way forward, like a link to the dashboard. */
  action?: React.ReactNode;
}

/**
 * Fills the page when there's nothing else to show, like a missing page or a
 * system error. Always give people somewhere to go next.
 */
export function PageMessage({
  className,
  title,
  description,
  details,
  action,
  ...props
}: PageMessageProps) {
  return (
    <section className={cn("max-w-200 py-12", className)} {...props}>
      <h1 className="text-3xl">{title}</h1>
      <p className="mt-6 text-xl text-muted-foreground">{description}</p>
      {details && (
        <dl className="mt-8 border-l-(length:--line-width-strong) border-rule pl-4">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-wrap gap-x-2">
              <dt className="font-bold">{detail.label}</dt>
              <dd className="break-all">{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {action && <div className="mt-8">{action}</div>}
    </section>
  );
}
