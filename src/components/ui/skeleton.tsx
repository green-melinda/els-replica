import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Holds a place while content loads. Match the size of what's coming, so the
 * page doesn't jump. Screen readers skip it, so put a short status message next
 * to a group of them.
 */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden className={cn("h-6 bg-muted", className)} {...props} />;
}
