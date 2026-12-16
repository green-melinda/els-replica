import * as React from "react";

import { fieldBox, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { Field, fieldMessageId, type FieldProps } from "./field";

export interface TextAreaProps
  extends Omit<React.ComponentProps<"textarea">, "maxLength">,
    FieldProps {
  /**
   * Shows a character count. People can type or paste past the limit and then
   * edit down, so nothing they wrote gets cut off.
   */
  limit?: number;
}

/** For text longer than a line, like a note or the reason behind a decision. */
export function TextArea({
  className,
  label,
  helper,
  error,
  limit,
  id,
  value,
  defaultValue,
  onChange,
  ...props
}: TextAreaProps) {
  const fallbackId = React.useId();
  const inputId = id ?? fallbackId;
  const [typed, setTyped] = React.useState(String(defaultValue ?? ""));
  const length = String(value ?? typed).length;
  const over = limit !== undefined && length > limit;
  const limitText = limit === undefined ? helper : (helper ?? `Use ${limit} characters or fewer.`);
  const shownError = error ?? (over ? limitText : undefined);
  return (
    <Field
      id={inputId}
      label={label}
      helper={limitText}
      error={shownError}
      className={className}
      aside={
        limit !== undefined && (
          <span className={over ? "text-alert-text" : undefined}>
            <span aria-hidden>
              {length}/{limit}
            </span>
            <span className="sr-only" role="status">
              {over ? `${length - limit} characters over the limit` : ""}
            </span>
          </span>
        )
      }
    >
      <textarea
        id={inputId}
        value={value}
        defaultValue={defaultValue}
        aria-invalid={shownError ? true : undefined}
        aria-describedby={fieldMessageId(inputId, { helper: limitText, error: shownError })}
        className={cn(fieldBox, focusRing, "min-h-25 w-full px-4 py-3")}
        onChange={(event) => {
          setTyped(event.target.value);
          onChange?.(event);
        }}
        {...props}
      />
    </Field>
  );
}
