import * as React from "react";

import { fieldBox, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { Field, fieldMessageId, type FieldProps } from "./field";
import { interfaceIcons } from "./icons";

export interface SearchFieldProps
  extends Omit<React.ComponentProps<"input">, "size">,
    Omit<FieldProps, "error"> {
  /** Height is 32px for md and 48px for lg. */
  size?: "md" | "lg";
}

/**
 * Finds submissions, journals or citations by text. Say what it searches in the
 * label, and put hints about what to type in the helper text.
 */
export function SearchField({
  className,
  label,
  helper,
  size = "md",
  id,
  ...props
}: SearchFieldProps) {
  const fallbackId = React.useId();
  const inputId = id ?? fallbackId;
  const SearchIcon = interfaceIcons.search;
  return (
    <Field id={inputId} label={label} helper={helper} className={className}>
      <span className="relative block">
        <SearchIcon
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 size-5 -translate-y-1/2 text-muted-foreground",
            size === "lg" ? "left-4" : "left-2",
          )}
        />
        <input
          id={inputId}
          type="search"
          aria-describedby={fieldMessageId(inputId, { helper })}
          className={cn(
            fieldBox,
            focusRing,
            "w-full",
            size === "lg" ? "h-12 pr-4 pl-11" : "h-8 pr-2 pl-9",
          )}
          {...props}
        />
      </span>
    </Field>
  );
}
