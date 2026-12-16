import * as React from "react";

import { cn } from "@/lib/utils";

import { KeyValueList } from "./key-value-list";
import { Link } from "./link";

export interface SubmissionCardProps extends Omit<React.ComponentProps<"article">, "title"> {
  title: string;
  href: string;
  manuscriptId: string;
  journal: string;
  articleType: string;
  /** The current revision, like "R1". */
  revision: string;
  lastModified: string;
  /** A StatusBadge that says where the submission stands. */
  status: React.ReactNode;
}

/**
 * One submission on the dashboard. Status comes first, because that's how
 * screeners decide what to open next. The title is the link.
 */
export function SubmissionCard({
  className,
  title,
  href,
  manuscriptId,
  journal,
  articleType,
  revision,
  lastModified,
  status,
  ...props
}: SubmissionCardProps) {
  return (
    <article
      className={cn(
        "rounded-md border-(length:--line-width) border-border-strong bg-background p-4 transition-colors hover:bg-panel",
        className,
      )}
      {...props}
    >
      {status}
      <div className="mt-2 grid gap-x-4 md:grid-cols-2">
        <KeyValueList
          size="sm"
          items={[
            { label: "Manuscript ID", value: manuscriptId },
            { label: "Journal", value: <em>{journal}</em> },
            { label: "Article type", value: articleType },
          ]}
        />
        <KeyValueList
          size="sm"
          items={[
            { label: "Revision", value: revision },
            { label: "Last modified", value: lastModified },
          ]}
        />
      </div>
      <h3 className="mt-2">
        <Link variant="subtle" href={href}>
          {title}
        </Link>
      </h3>
    </article>
  );
}
