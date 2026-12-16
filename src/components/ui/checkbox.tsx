import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { interfaceIcons } from "./icons";

export interface CheckboxProps extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
  /** Visible label. Every checkbox needs one. */
  label: string;
  /** Number of results, shown at the end of a filter row. */
  count?: number;
  /** An icon before the label, like a signal type. */
  icon?: React.ReactNode;
  /** Makes the row bold. The reference list uses it for reviewers and editors. */
  strong?: boolean;
}

/**
 * Turns one option on or off. In filters, people can pick as many as they like.
 * The outline is darker than in Figma so it's easier to see.
 */
export function Checkbox({
  className,
  label,
  count,
  icon,
  strong = false,
  id,
  ...props
}: CheckboxProps) {
  const fallbackId = React.useId();
  const inputId = id ?? fallbackId;
  const CheckIcon = interfaceIcons.check;
  return (
    <div
      className={cn("flex min-h-8 items-center gap-2 text-base", strong && "font-bold", className)}
    >
      <CheckboxPrimitive.Root
        id={inputId}
        className={cn(
          "peer flex size-5 shrink-0 cursor-pointer items-center justify-center border-(length:--line-width-strong) border-border-strong bg-background text-primary-foreground transition-colors hover:border-border-hover disabled:cursor-not-allowed disabled:border-disabled data-[state=checked]:border-primary data-[state=checked]:bg-primary disabled:data-[state=checked]:bg-disabled",
          focusRing,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator>
          <CheckIcon className="size-4" strokeWidth={3} aria-hidden />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label
        htmlFor={inputId}
        className="flex flex-1 cursor-pointer items-center gap-2 peer-disabled:cursor-not-allowed peer-disabled:text-muted-foreground [&_svg]:size-5 [&_svg]:shrink-0"
      >
        {icon}
        <span className="flex-1">{label}</span>
        {count !== undefined && (
          <span>
            {count}
            <span className="sr-only"> results</span>
          </span>
        )}
      </label>
    </div>
  );
}
