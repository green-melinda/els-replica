import * as React from "react";
import { Slot } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { interfaceIcons } from "./icons";

export interface LinkProps extends React.ComponentProps<"a"> {
  /** default is blue. subtle is dark and underlined, for titles and email addresses. */
  variant?: "default" | "subtle";
  /** Matches the text around it: sm 14px, md 16px, lg 20px. */
  size?: "sm" | "md" | "lg";
  /** An icon before the text, like the back arrow. */
  icon?: React.ReactNode;
  /** Opens a new tab, shows an arrow and tells screen readers about it. */
  external?: boolean;
  /** Render the child element with link styling, for a router's own link. */
  asChild?: boolean;
}

/** Goes to another page or place. For starting an action, use Button. */
export function Link({
  className,
  variant = "default",
  size = "md",
  icon,
  external = false,
  asChild = false,
  children,
  ...props
}: LinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  const External = interfaceIcons.external;
  return (
    <Comp
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "cursor-pointer underline-offset-4 transition-colors [&_svg]:shrink-0",
        focusRing,
        (icon || external) && "inline-flex items-center gap-1",
        variant === "default" && "text-link hover:text-link-hover hover:underline",
        variant === "subtle" && "text-foreground underline hover:text-link-hover",
        size === "sm" && "text-sm [&_svg]:size-4",
        size === "md" && "text-base [&_svg]:size-5",
        size === "lg" && "text-lg [&_svg]:size-6",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          {children}
          {external && (
            <>
              <External aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </>
          )}
        </>
      )}
    </Comp>
  );
}
