import * as React from "react";

import { Link } from "@/components/ui/link";
import { cn } from "@/lib/utils";

export interface AppFooterProps extends React.ComponentProps<"footer"> {
  /** Legal and help links. */
  links: { label: string; href: string }[];
  /** Copyright or other small print. */
  legal: string;
  /** The owner's logo, up to 80px tall. */
  logo?: React.ReactNode;
}

/** The bottom of every page, under an orange line. */
export function AppFooter({ className, links, legal, logo, ...props }: AppFooterProps) {
  return (
    <footer
      className={cn(
        "border-t-(length:--line-width-strong) border-brand bg-background px-12 py-8 font-sans text-sm",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap gap-8">
        {logo}
        <div className="flex-1">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <Link size="sm" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">{legal}</p>
        </div>
      </div>
    </footer>
  );
}
