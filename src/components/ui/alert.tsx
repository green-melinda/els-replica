import * as React from "react";

import { cn } from "@/lib/utils";

import { IconButton } from "./icon-button";
import { interfaceIcons } from "./icons";

const tones = {
  info: "bg-status-info border-status-info-foreground [--alert-icon:var(--status-info-foreground)]",
  success:
    "bg-status-success border-status-success-foreground [--alert-icon:var(--status-success-foreground)]",
  warning:
    "bg-status-warning border-status-warning-foreground [--alert-icon:var(--status-warning-foreground)]",
  error: "bg-status-error border-status-error-foreground [--alert-icon:var(--status-error-foreground)]",
};

export interface AlertProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** The point of the message, in bold. */
  title: string;
  /** Sets the color. The screens only use warning. */
  tone?: "info" | "success" | "warning" | "error";
  /** Replaces the default icon. */
  icon?: React.ReactNode;
  /** Shows a close button and runs this when it's pressed. */
  onDismiss?: () => void;
}

/**
 * Points out something that affects the whole page. If it appears after the
 * page loads, add role="status" so screen readers announce it.
 */
export function Alert({
  className,
  title,
  tone = "warning",
  icon,
  onDismiss,
  children,
  ...props
}: AlertProps) {
  const { alert: AlertIcon, check: CheckIcon, close: Close } = interfaceIcons;
  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-md border-(length:--line-width) p-3 text-base text-foreground",
        tones[tone],
        className,
      )}
      {...props}
    >
      <span className="flex h-6 shrink-0 items-center text-(--alert-icon) [&_svg]:size-5">
        {icon ?? (tone === "success" ? <CheckIcon aria-hidden /> : <AlertIcon aria-hidden />)}
      </span>
      <div className="flex-1">
        <p className="font-bold">{title}</p>
        {children && <div className="mt-1">{children}</div>}
      </div>
      {onDismiss && (
        <IconButton className="-my-1" label="Dismiss" icon={<Close />} onClick={onDismiss} />
      )}
    </div>
  );
}
