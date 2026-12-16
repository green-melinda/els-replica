import * as React from "react";
import { Select as SelectPrimitive } from "radix-ui";

import { fieldBox, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { Field, fieldMessageId, type FieldProps } from "./field";
import { interfaceIcons } from "./icons";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends FieldProps {
  /** The choices, in the order people will look for them. */
  options: SelectOption[];
  /** Puts the label above the field, or beside it for short fields like "Sort by". */
  labelPosition?: "above" | "beside";
  /** Height: sm 28px, md 32px, lg 40px, xl 48px. */
  size?: "sm" | "md" | "lg" | "xl";
  /** The chosen value, when the page controls it. */
  value?: string;
  /** The value to start with. */
  defaultValue?: string;
  /** Runs with the new value when someone picks an option. */
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

const heights = { sm: "h-7 px-2 text-sm", md: "h-8 px-3", lg: "h-10 px-3", xl: "h-12 px-4" };

/**
 * Picks one option from a list. For four options or fewer, radio buttons are
 * often quicker, since people can see every choice.
 */
export function Select({
  label,
  helper,
  error,
  options,
  labelPosition = "above",
  size = "lg",
  id,
  className,
  disabled,
  ...props
}: SelectProps) {
  const fallbackId = React.useId();
  const triggerId = id ?? fallbackId;
  const { check: CheckIcon, expand: Expand } = interfaceIcons;
  return (
    <Field
      id={triggerId}
      label={label}
      helper={helper}
      error={error}
      labelPosition={labelPosition}
      className={className}
    >
      <SelectPrimitive.Root disabled={disabled} {...props}>
        <SelectPrimitive.Trigger
          id={triggerId}
          aria-invalid={error ? true : undefined}
          aria-describedby={fieldMessageId(triggerId, { helper, error })}
          className={cn(
            fieldBox,
            focusRing,
            "group flex min-w-0 cursor-pointer items-center justify-between gap-2 text-left data-[placeholder]:text-muted-foreground data-[state=open]:border-(length:--line-width-strong) data-[state=open]:border-border-active",
            labelPosition === "beside" ? "min-w-54 flex-1" : "w-full",
            heights[size],
          )}
        >
          <span className="truncate">
            <SelectPrimitive.Value placeholder="Select" />
          </span>
          <SelectPrimitive.Icon asChild>
            <Expand
              aria-hidden
              className="size-5 shrink-0 text-link group-disabled:text-muted-foreground group-data-[state=open]:rotate-180"
            />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-y-auto border-(length:--line-width) border-border-strong bg-background font-sans text-base text-foreground shadow-medium"
          >
            <SelectPrimitive.Viewport>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-10 cursor-pointer items-center justify-between gap-2 px-3 py-2 outline-none data-highlighted:bg-muted data-[state=checked]:bg-selected data-[state=checked]:font-bold"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <CheckIcon aria-hidden className="size-4 text-link" strokeWidth={3} />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </Field>
  );
}
