import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control whitespace-nowrap transition-colors ${focusRing} disabled:pointer-events-none [&_svg]:shrink-0`,
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-disabled-foreground",
        secondary:
          "border-(length:--line-width-strong) border-primary bg-background text-primary hover:bg-primary-subtle disabled:border-disabled disabled:text-disabled-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover disabled:bg-disabled disabled:text-disabled-foreground",
        text: "text-link hover:bg-primary-subtle hover:text-link-hover disabled:text-disabled-foreground",
      },
      size: {
        sm: "h-7 px-3 text-sm [&_svg]:size-4",
        md: "h-8 px-3 text-base [&_svg]:size-5",
        lg: "h-10 px-4 text-base [&_svg]:size-5",
        xl: "h-14 px-6 text-lg [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.ComponentProps<"button"> {
  /** Use one primary button per screen or dialog. */
  variant?: "primary" | "secondary" | "destructive" | "text";
  /** Height: sm 28px, md 32px, lg 40px, xl 56px. The screens use md almost everywhere. */
  size?: "sm" | "md" | "lg" | "xl";
  /** Render the child element, such as a link, with button styling. */
  asChild?: boolean;
}

/**
 * Starts an action, like "Complete screening". Say what happens in the label.
 * For moving to another page, use Link.
 */
export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      {...(asChild ? {} : { type: "button" as const })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
