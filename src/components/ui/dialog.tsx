import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

import { IconButton } from "./icon-button";
import { interfaceIcons } from "./icons";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export interface DialogContentProps
  extends Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> {
  /** A question or a plain statement of the task. */
  title: string;
  /** One line about what happens next. */
  description?: string;
  /** Buttons. Put the main action last, on the right. */
  footer?: React.ReactNode;
}

/**
 * Asks someone to finish a task before going back to the page. It keeps
 * keyboard focus inside until it closes, and Escape closes it. For a short
 * confirmation next to a button, use Popover.
 */
export function DialogContent({
  className,
  title,
  description,
  footer,
  children,
  ...props
}: DialogContentProps) {
  const Close = interfaceIcons.close;
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-overlay" />
      <DialogPrimitive.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-151 -translate-1/2 flex-col bg-background font-sans text-base text-foreground shadow-high outline-none",
          className,
        )}
        {...props}
      >
        <div className="px-6 pt-6 pb-3 pr-16">
          <DialogPrimitive.Title className="text-xl">{title}</DialogPrimitive.Title>
          {description && (
            <DialogPrimitive.Description className="mt-1 text-lg">
              {description}
            </DialogPrimitive.Description>
          )}
        </div>
        {children && <div className="overflow-y-auto px-6 py-2">{children}</div>}
        {footer && <div className="flex flex-wrap justify-end gap-4 p-6">{footer}</div>}
        <DialogPrimitive.Close asChild>
          <IconButton className="absolute top-3 right-3" size="lg" label="Close" icon={<Close />} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
