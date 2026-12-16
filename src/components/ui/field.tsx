import * as React from "react";

import { cn } from "@/lib/utils";

/* The label, helper text and error that every field shares. Select, TextArea
   and SearchField use it, so it has no story of its own. */

export interface FieldProps {
  /** Visible label. Every field needs one. */
  label: string;
  /** Extra help, shown below the field. */
  helper?: string;
  /** Says what went wrong and how to fix it. Replaces the helper text. */
  error?: string;
}

interface FieldFrameProps extends FieldProps {
  id: string;
  labelPosition?: "above" | "beside";
  /** Shown at the right, below the field. */
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function fieldMessageId(id: string, { helper, error }: Pick<FieldProps, "helper" | "error">) {
  return helper || error ? `${id}-message` : undefined;
}

export function Field({
  id,
  label,
  helper,
  error,
  aside,
  labelPosition = "above",
  className,
  children,
}: FieldFrameProps) {
  const message = error ?? helper;
  return (
    <div
      className={cn(
        "text-base",
        labelPosition === "beside" ? "flex flex-wrap items-center gap-x-3 gap-y-1" : "grid gap-1",
        className,
      )}
    >
      <label htmlFor={id}>{label}</label>
      {children}
      {(message || aside) && (
        <div className="flex basis-full justify-between gap-6">
          {message && (
            <p id={`${id}-message`} className={error ? "text-alert-text" : "text-muted-foreground"}>
              {message}
            </p>
          )}
          {aside && <div className="ml-auto shrink-0">{aside}</div>}
        </div>
      )}
    </div>
  );
}
