import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

import { IconButton } from "./icon-button";
import { interfaceIcons } from "./icons";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;

export interface PopoverContentProps
  extends Omit<React.ComponentProps<typeof PopoverPrimitive.Content>, "title"> {
  /** A short question or label. */
  title: string;
  /** Buttons, with the main one first. */
  actions?: React.ReactNode;
}

/**
 * A small panel attached to the button that opened it. The 2024 screens use it
 * to confirm a finished screening. If it needs form fields, use Dialog.
 */
export function PopoverContent({
  className,
  title,
  actions,
  children,
  ...props
}: PopoverContentProps) {
  const Close = interfaceIcons.close;
  const titleId = React.useId();
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        sideOffset={4}
        collisionPadding={16}
        aria-labelledby={titleId}
        className={cn(
          "z-50 w-100 max-w-[calc(100vw-32px)] border-(length:--line-width) border-border-strong bg-background p-4 font-sans text-base text-foreground shadow-medium outline-none",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="pt-1 font-bold">{title}</h2>
          <PopoverPrimitive.Close asChild>
            <IconButton label="Close" icon={<Close />} />
          </PopoverPrimitive.Close>
        </div>
        <div className="mt-2">{children}</div>
        {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
        <PopoverPrimitive.Arrow width={16} height={8} className="fill-border-strong" />
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}
