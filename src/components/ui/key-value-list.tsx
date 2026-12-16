import * as React from "react";

import { cn } from "@/lib/utils";

export interface KeyValueListProps extends React.ComponentProps<"dl"> {
  /** The labels and their values, most useful first. */
  items: { label: string; value: React.ReactNode }[];
  /** sm is for submission cards. lg lines the values up in a column, for the submission page. */
  size?: "sm" | "lg";
}

/** Facts about one thing, like a manuscript's ID, journal and article type. */
export function KeyValueList({ className, items, size = "lg", ...props }: KeyValueListProps) {
  return (
    <dl className={cn(size === "lg" ? "text-lg" : "text-sm", className)} {...props}>
      {items.map((item) => (
        <div
          key={item.label}
          className={size === "lg" ? "grid gap-x-2 md:grid-cols-[176px_1fr]" : "flex flex-wrap gap-x-2"}
        >
          <dt className="font-bold">{item.label}:</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
