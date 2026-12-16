import * as React from "react";

import { cn } from "@/lib/utils";

export interface AvatarProps extends React.ComponentProps<"span"> {
  /** The person's full name. The avatar shows the first and last initials. */
  name: string;
}

/**
 * A person's initials in a circle. Always show the full name next to it, so
 * screen readers skip the initials.
 */
export function Avatar({ className, name, ...props }: AvatarProps) {
  const words = name.trim().split(/\s+/);
  const initials = [words[0], words.length > 1 ? words.at(-1) : ""].map((w) => w?.[0] ?? "").join("");
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-pill border-(length:--line-width-strong) border-border-active bg-background text-xs font-bold text-foreground uppercase",
        className,
      )}
      {...props}
    >
      {initials}
    </span>
  );
}
