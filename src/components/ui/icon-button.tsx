import * as React from "react";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export interface IconButtonProps extends Omit<React.ComponentProps<"button">, "aria-label"> {
  /** What the button does. Screen readers announce it, since there's no visible text. */
  label: string;
  /** The icon to show. */
  icon: React.ReactNode;
  /** The whole button is 32px for md and 48px for lg. */
  size?: "md" | "lg";
}

/**
 * A button with only an icon. The screens use it for closing things.
 * If the icon isn't obvious, use a Button with text.
 */
export function IconButton({ className, label, icon, size = "md", ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:text-disabled-foreground [&_svg]:size-5",
        focusRing,
        size === "lg" ? "size-12" : "size-8",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
