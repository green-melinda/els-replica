import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { Count } from "./count";

/**
 * Switches between views of the same thing. The reference list screens use one
 * tab per revision, newest first, with the number of citations in each.
 */
export const Tabs = TabsPrimitive.Root;

export const TabsContent = TabsPrimitive.Content;

export interface TabsListProps extends React.ComponentProps<typeof TabsPrimitive.List> {
  /** Names the group for screen readers, like "Revisions". */
  label: string;
}

export function TabsList({ className, label, ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List
      aria-label={label}
      className={cn(
        "flex overflow-x-auto border-b-(length:--line-width) border-border-section",
        className,
      )}
      {...props}
    />
  );
}

export interface TabProps extends React.ComponentProps<typeof TabsPrimitive.Trigger> {
  /** How many items are in this tab. */
  count?: number;
}

export function Tab({ className, count, children, ...props }: TabProps) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "flex h-13 shrink-0 cursor-pointer items-center gap-2 border-b-4 border-transparent px-4 text-lg transition-colors hover:border-border data-[state=active]:border-border-active",
        focusRing,
        "focus-visible:ring-inset focus-visible:ring-offset-0",
        className,
      )}
      {...props}
    >
      {children}
      {count !== undefined && <Count>{count}</Count>}
    </TabsPrimitive.Trigger>
  );
}
