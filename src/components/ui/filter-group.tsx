import * as React from "react";
import { Collapsible } from "radix-ui";

import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { interfaceIcons } from "./icons";
import { SearchField } from "./search-field";

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  strong?: boolean;
}

export interface FilterGroupProps {
  /** Names the group, like "Status". */
  title: string;
  /** The options, with how many results each one has. */
  options: FilterOption[];
  /** The values that are on, when the page controls them. */
  value?: string[];
  /** The values that start on. */
  defaultValue?: string[];
  /** Runs with every value that's on after a change. */
  onValueChange?: (value: string[]) => void;
  /** Shows this many options, then a "View all" button. */
  limit?: number;
  /** Adds a search field with this label. Use it for long lists, like journals. */
  searchLabel?: string;
  className?: string;
}

/**
 * One section of the filter sidebar. Each option shows how many results it
 * has. "Clear" appears once something is on.
 */
export function FilterGroup({
  title,
  options,
  value,
  defaultValue = [],
  onValueChange,
  limit,
  searchLabel,
  className,
}: FilterGroupProps) {
  const [picked, setPicked] = React.useState(defaultValue);
  const [query, setQuery] = React.useState("");
  const [showAll, setShowAll] = React.useState(false);
  const titleId = React.useId();
  const Collapse = interfaceIcons.collapse;

  const on = value ?? picked;
  const change = (next: string[]) => {
    setPicked(next);
    onValueChange?.(next);
  };

  const matches = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const shown = limit && !showAll && !query ? matches.slice(0, limit) : matches;

  return (
    <Collapsible.Root
      defaultOpen
      className={cn("border-b-(length:--line-width) border-border-section py-2 text-base", className)}
    >
      <h3 id={titleId} className="font-bold">
        <Collapsible.Trigger
          className={cn(
            "group flex w-full cursor-pointer items-center justify-between gap-2 py-2 text-left",
            focusRing,
          )}
        >
          {title}
          <Collapse
            aria-hidden
            className="size-5 text-link transition-transform group-data-[state=closed]:rotate-180"
          />
        </Collapsible.Trigger>
      </h3>
      <Collapsible.Content role="group" aria-labelledby={titleId} className="pb-2">
        {searchLabel && (
          <SearchField
            className="mb-2"
            label={searchLabel}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        )}
        {on.length > 0 && (
          <Button variant="text" className="-ml-3" onClick={() => change([])}>
            Clear<span className="sr-only"> {title}</span>
          </Button>
        )}
        {shown.map(({ value: optionValue, ...option }) => (
          <Checkbox
            key={optionValue}
            {...option}
            checked={on.includes(optionValue)}
            onCheckedChange={(checked) =>
              change(checked ? [...on, optionValue] : on.filter((v) => v !== optionValue))
            }
          />
        ))}
        {shown.length === 0 && <p className="py-1 text-muted-foreground">Nothing matches.</p>}
        {limit && !query && options.length > limit && (
          <Button variant="text" className="-ml-3" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show fewer" : "View all"}
            <span className="sr-only"> {title}</span>
          </Button>
        )}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
