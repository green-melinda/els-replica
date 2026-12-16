import * as React from "react";

import { cn } from "@/lib/utils";

import { Link } from "./link";
import { StatusBadge } from "./status-badge";

export interface CitationProps extends Omit<React.ComponentProps<"article">, "title"> {
  /** Its place in the reference list. */
  number: number;
  title: string;
  href: string;
  /** The journal. It shows in italics. */
  source: string;
  /** Volume, issue and date. */
  published: string;
  authors: string[];
  /** Names to show in bold, like this submission's reviewers. */
  highlight?: string[];
  /** The revision that added this citation, like "R2". Leave it out for the first version. */
  addedIn?: string;
}

/**
 * One entry in a reference list. The badge marks a citation added in a later
 * revision, and bold names show who benefits from it.
 */
export function Citation({
  className,
  number,
  title,
  href,
  source,
  published,
  authors,
  highlight = [],
  addedIn,
  ...props
}: CitationProps) {
  return (
    <article
      className={cn(
        "flex gap-2 border-b-(length:--line-width) border-border-subtle p-2",
        className,
      )}
      {...props}
    >
      {addedIn && (
        <StatusBadge tone="info" className="self-start">
          <span className="sr-only">Added in </span>
          {addedIn}
        </StatusBadge>
      )}
      <p className="min-w-6 text-lg text-link">{number}.</p>
      <div className="flex-1">
        <h3>
          <Link size="lg" href={href}>
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-base text-muted-foreground">
          <cite>{source}</cite>, {published}
        </p>
        <p className="mt-1 text-lg">
          {authors.map((author, i) => (
            <React.Fragment key={`${author}-${i}`}>
              {i > 0 && ", "}
              {highlight.includes(author) ? <strong>{author}</strong> : author}
            </React.Fragment>
          ))}
        </p>
      </div>
    </article>
  );
}
