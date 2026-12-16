import * as React from "react";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export interface TableProps extends React.ComponentProps<"table"> {
  /** Names the table for screen readers, like "Authors". */
  label: string;
}

/**
 * For comparing rows of the same kind of thing. The submission page uses it for
 * authors. On a narrow screen it scrolls sideways inside its own box.
 */
export function Table({ className, label, ...props }: TableProps) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={cn("overflow-x-auto", focusRing)}>
      <table
        aria-label={label}
        className={cn("w-full border-collapse text-left text-base", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      className={cn(
        "border-b-(length:--line-width) border-border-table-header bg-table-header",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody(props: React.ComponentProps<"tbody">) {
  return <tbody {...props} />;
}

export interface TableRowProps extends React.ComponentProps<"tr"> {
  /** Makes the row bold, for an author who was added or removed. */
  changed?: boolean;
}

export function TableRow({ className, changed = false, ...props }: TableRowProps) {
  return (
    <tr
      className={cn(
        "border-b-(length:--line-width) border-border-table",
        changed && "font-bold",
        className,
      )}
      {...props}
    />
  );
}

export interface TableCellProps extends React.ComponentProps<"td"> {
  /** Lines text up on the right, for dates and numbers. */
  alignEnd?: boolean;
}

export function TableHead({
  className,
  alignEnd = false,
  ...props
}: React.ComponentProps<"th"> & { alignEnd?: boolean }) {
  return (
    <th
      scope="col"
      className={cn("h-10 px-2 font-bold whitespace-nowrap", alignEnd && "text-right", className)}
      {...props}
    />
  );
}

export function TableCell({ className, alignEnd = false, ...props }: TableCellProps) {
  return (
    <td
      className={cn("h-10 px-2 py-2 [&_svg]:size-6", alignEnd && "text-right", className)}
      {...props}
    />
  );
}
