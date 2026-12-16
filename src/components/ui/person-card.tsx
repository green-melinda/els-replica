import * as React from "react";

import { cn } from "@/lib/utils";

import { Link } from "./link";

export interface PersonCardProps extends React.ComponentProps<"div"> {
  name: string;
  /** Their part in this submission, like "Handling editor". */
  role: string;
  /** A reviewer's recommendation, like "Accept with minor revision". */
  decision?: string;
  /** Puts the decision in italics while the review isn't finished. */
  inProgress?: boolean;
  affiliations?: string[];
  email?: string;
  /** A problem with this person's part in the submission. */
  badge?: React.ReactNode;
  /** A link or button for seeing more about this person. */
  action?: React.ReactNode;
}

/** An editor or reviewer, with a line down the left side to hold it together. */
export function PersonCard({
  className,
  name,
  role,
  decision,
  inProgress = false,
  affiliations = [],
  email,
  badge,
  action,
  ...props
}: PersonCardProps) {
  return (
    <div
      className={cn(
        "border-l-(length:--line-width-strong) border-rule pl-4 text-sm",
        className,
      )}
      {...props}
    >
      {badge && <div className="mb-1">{badge}</div>}
      <p className="text-role-foreground">{role}</p>
      {decision && <p className={cn("mb-2 text-lg", inProgress && "italic")}>{decision}</p>}
      <p className="text-base font-bold">{name}</p>
      {affiliations.map((affiliation) => (
        <p key={affiliation}>{affiliation}</p>
      ))}
      {email && (
        <Link variant="subtle" size="sm" href={`mailto:${email}`} className="break-all">
          {email}
        </Link>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
