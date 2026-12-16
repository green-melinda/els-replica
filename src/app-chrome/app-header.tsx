import * as React from "react";

import { cn } from "@/lib/utils";

export interface AppHeaderProps extends React.ComponentProps<"header"> {
  /** The name of the app, shown in the blue bar. */
  appName: string;
  /** Where the app name goes. */
  href?: string;
  /** The owner's logo, up to 48px tall. Without one, the white row goes away. */
  logo?: React.ReactNode;
}

/** The top of every page: a white row for the logo, then the blue bar. */
export function AppHeader({ className, appName, href = "/", logo, ...props }: AppHeaderProps) {
  return (
    <header className={cn("font-sans", className)} {...props}>
      {logo && <div className="flex h-20 items-center bg-background px-8">{logo}</div>}
      <div className="bg-header px-(--page-gutter) text-header-foreground">
        <div className="mx-auto flex h-16 max-w-(--page-width) items-center">
          <a
            href={href}
            className="text-xl outline-none focus-visible:ring-(length:--ring-width) focus-visible:ring-header-foreground"
          >
            {appName}
          </a>
        </div>
      </div>
    </header>
  );
}
