import * as React from "react";

import { cn } from "@/lib/utils";

/** A number in an outlined pill. Tabs use it to show how many items they hold. */
export function Count({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center rounded-pill border-(length:--line-width) border-border-section bg-background px-3 text-base text-foreground",
        className,
      )}
      {...props}
    />
  );
}
