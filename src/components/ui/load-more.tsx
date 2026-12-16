import * as React from "react";

import { cn } from "@/lib/utils";

import { Button } from "./button";

export interface LoadMoreProps extends React.ComponentProps<"div"> {
  /** How many items are on the page now. */
  shown: number;
  /** How many items there are in all. */
  total: number;
  /** The plural name of the items, like "submissions". */
  noun: string;
  /** Runs when someone asks for more. */
  onLoadMore?: () => void;
}

/**
 * Ends a long list and lets people choose to see more, instead of loading
 * forever as they scroll. It says how far through the list they are. The
 * button goes away when everything is on the page.
 */
export function LoadMore({ className, shown, total, noun, onLoadMore, ...props }: LoadMoreProps) {
  const done = shown >= total;
  return (
    <div className={cn("flex flex-col items-center gap-4 text-center", className)} {...props}>
      <p role="status">
        {done ? `You've viewed all ${total} ${noun}` : `You've viewed ${shown} of ${total} ${noun}`}
      </p>
      {!done && (
        <Button variant="secondary" size="xl" className="w-85 max-w-full" onClick={onLoadMore}>
          Show more {noun}
        </Button>
      )}
    </div>
  );
}
