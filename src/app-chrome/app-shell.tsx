import * as React from "react";

import { cn } from "@/lib/utils";

export interface AppShellProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** An AppHeader. */
  header: React.ReactNode;
  /** An AppFooter. */
  footer: React.ReactNode;
  /** Filters, shown left of the content. On narrow screens they move above it. */
  sidebar?: React.ReactNode;
  /** Names the sidebar for screen readers. */
  sidebarLabel?: string;
  children: React.ReactNode;
}

/**
 * The frame around every page: header, content up to 1130px wide, then footer.
 * Keyboard users get a link that jumps past the header.
 */
export function AppShell({
  className,
  header,
  footer,
  sidebar,
  sidebarLabel = "Filters",
  children,
  ...props
}: AppShellProps) {
  const mainId = React.useId();
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col bg-background font-sans text-base text-foreground",
        className,
      )}
      {...props}
    >
      <a
        href={`#${mainId}`}
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4 focus:text-link"
      >
        Skip to content
      </a>
      {header}
      <div className="w-full flex-1 px-(--page-gutter) py-6">
        <div
          className={cn(
            "mx-auto max-w-(--page-width)",
            sidebar && "grid gap-8 lg:grid-cols-[var(--filter-width)_1fr]",
          )}
        >
          {sidebar && <aside aria-label={sidebarLabel}>{sidebar}</aside>}
          <main id={mainId} tabIndex={-1} className="min-w-0 outline-none">
            {children}
          </main>
        </div>
      </div>
      {footer}
    </div>
  );
}
