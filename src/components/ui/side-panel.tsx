import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

import { IconButton } from "./icon-button";
import { interfaceIcons } from "./icons";

export const SidePanel = DialogPrimitive.Root;
export const SidePanelTrigger = DialogPrimitive.Trigger;

export interface SidePanelContentProps
  extends Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> {
  /** What the panel is about. */
  title: string;
}

/**
 * Shows more about one item without leaving the page. It opens from the right
 * at 448px wide. The screens use it for reviewer details.
 */
export function SidePanelContent({ className, title, children, ...props }: SidePanelContentProps) {
  const Close = interfaceIcons.close;
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-overlay" />
      <DialogPrimitive.Content
        aria-describedby={undefined}
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-112 max-w-full overflow-y-auto bg-background p-6 font-sans text-base text-foreground shadow-high outline-none",
          className,
        )}
        {...props}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <DialogPrimitive.Title className="text-xl">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close asChild>
            <IconButton label="Close" icon={<Close />} />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
