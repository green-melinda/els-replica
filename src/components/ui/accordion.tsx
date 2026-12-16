import * as React from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { interfaceIcons } from "./icons";

/**
 * Stacks sections that open and close. The submission page uses one per
 * revision. Leave the newest one open, since that's what people came for.
 */
export const Accordion = AccordionPrimitive.Root;

export interface AccordionItemProps
  extends Omit<React.ComponentProps<typeof AccordionPrimitive.Item>, "title"> {
  /** The section's heading. It's always visible. */
  title: string;
}

export function AccordionItem({ className, title, children, ...props }: AccordionItemProps) {
  const Expand = interfaceIcons.expand;
  return (
    <AccordionPrimitive.Item
      className={cn("border-b-(length:--line-width) border-border-section", className)}
      {...props}
    >
      <AccordionPrimitive.Header asChild>
        <h3>
          <AccordionPrimitive.Trigger
            className={cn(
              "group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-xl font-bold",
              focusRing,
            )}
          >
            {title}
            <Expand
              aria-hidden
              className="size-8 shrink-0 text-link transition-transform group-data-[state=open]:rotate-180"
            />
          </AccordionPrimitive.Trigger>
        </h3>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="pt-2 pb-6">{children}</AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}
