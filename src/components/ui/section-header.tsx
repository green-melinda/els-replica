import * as React from "react";

import { cn } from "@/lib/utils";

export interface SectionHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** The section's name. */
  title: string;
  /** Matches the signal icon for this section. */
  icon?: React.ReactNode;
  /** Badges for problems found in this section. */
  badges?: React.ReactNode;
}

/**
 * Starts a section of the submission page. Badges on the right say what to
 * check there, so people can find the problem by scanning.
 */
export function SectionHeader({ className, title, icon, badges, ...props }: SectionHeaderProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-2", className)}
      {...props}
    >
      <h2 className="flex items-center gap-2 text-2xl [&_svg]:size-8 [&_svg]:shrink-0">
        {icon}
        {title}
      </h2>
      {badges && <div className="flex flex-wrap gap-4">{badges}</div>}
    </div>
  );
}
