import * as React from "react";

import { interfaceIcons } from "@/components/ui/icons";
import { Link } from "@/components/ui/link";
import { cn } from "@/lib/utils";

export interface PageHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** The page's main heading. On a submission, it's the manuscript title. */
  title: string;
  /** Where the back link goes. */
  backHref?: string;
  /** Names the page it goes back to. */
  backLabel?: string;
  /** A StatusBadge with the screener's name or the decision. */
  status?: React.ReactNode;
  /** Buttons, with the main one on the right. */
  actions?: React.ReactNode;
  /** An Alert about the whole page. */
  alert?: React.ReactNode;
}

/**
 * The top of a submission page. The way back is on the left. Who has it and
 * what they can do are on the right.
 */
export function PageHeader({
  className,
  title,
  backHref,
  backLabel = "Back to dashboard",
  status,
  actions,
  alert,
  ...props
}: PageHeaderProps) {
  const Back = interfaceIcons.back;
  return (
    <div className={cn("grid gap-4", className)} {...props}>
      <div className="flex min-h-8 flex-wrap items-center gap-x-4 gap-y-2">
        {backHref && (
          <Link variant="subtle" href={backHref} icon={<Back aria-hidden />}>
            {backLabel}
          </Link>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-4">
          {status}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
      {alert}
      <h1 className="bg-panel p-4 text-2xl">{title}</h1>
    </div>
  );
}
