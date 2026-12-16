import * as React from "react";
import { Triangle } from "lucide-react";

import { cn } from "@/lib/utils";

/* Pieces for docs pages. They read live values from the page, so the docs
   can't drift from tokens.css. */

function useToken(name: string) {
  const [value, setValue] = React.useState("");
  React.useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
  }, [name]);
  return value;
}

/** "Design System/Foundations/Colors" becomes the address of that docs page. */
export function docsHref(title: string) {
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `./?path=/docs/${id}--docs`;
}

export function DocLink({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={docsHref(to)}
      target="_top"
      className={cn(
        "text-link underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="sb-unstyled font-sans text-base text-foreground">{children}</div>;
}

export function Hero({ group, title, children }: { group: string; title: string; children: React.ReactNode }) {
  return (
    <header className="rounded-md border border-border-subtle bg-panel p-8">
      <p className="text-sm font-bold text-link">{group}</p>
      <h1 className="mt-2 text-3xl">{title}</h1>
      <p className="mt-4 max-w-160 text-lg text-muted-foreground">{children}</p>
    </header>
  );
}

export function Section({ title, intro, children }: { title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold">{title}</h2>
      {intro && <p className="mt-1 max-w-160 text-muted-foreground">{intro}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Cards({ columns = 2, children }: { columns?: 2 | 3; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-4", columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {children}
    </div>
  );
}

export function PreviewCard({ to, title, summary, children }: { to: string; title: string; summary: string; children: React.ReactNode }) {
  return (
    <a
      href={docsHref(to)}
      target="_top"
      className="group block rounded-md border border-border outline-none transition-colors hover:border-border-hover focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div
        aria-hidden
        className="flex h-36 items-center justify-center gap-4 overflow-hidden border-b border-border bg-panel p-4"
      >
        {children}
      </div>
      <div className="p-4">
        <p className="text-base font-bold group-hover:text-link">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{summary}</p>
      </div>
    </a>
  );
}

export function NextPage({ all, next }: { all: string; next?: string }) {
  const name = (title: string) => title.split("/").at(-1);
  return (
    <nav aria-label="More pages" className="mt-12 flex justify-between border-t border-border pt-4">
      <DocLink to={`${all}/Overview`}>All {all.split("/").at(-1)?.toLowerCase()}</DocLink>
      {next && <DocLink to={next}>Next: {name(next)}</DocLink>}
    </nav>
  );
}

const code = "rounded-md bg-muted px-1 font-mono text-sm";

export function Code({ children }: { children: React.ReactNode }) {
  return <code className={code}>{children}</code>;
}

/* Palette */

const channel = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

function needsLightText(hex: string) {
  if (!/^#[0-9a-f]{6}/i.test(hex)) return false;
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! < 0.18;
}

const steps = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200];

export function Ramp({ family, label, note, only = steps }: { family: string; label: string; note?: string; only?: number[] }) {
  return (
    <div className="mt-6">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-bold">{label}</h3>
        <code className={code}>--{family}-*</code>
      </div>
      <div className="flex overflow-x-auto rounded-md border border-border-subtle">
        {only.map((step) => (
          <Step key={step} name={`--${family}-${step}`} step={step} />
        ))}
      </div>
      {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}

function Step({ name, step }: { name: string; step: number }) {
  const value = useToken(name);
  return (
    <div
      className={cn("min-w-18 flex-1 p-2 text-xs", needsLightText(value) ? "text-white" : "text-black")}
      style={{ background: `var(${name})` }}
    >
      <div className="font-bold">{step}</div>
      <div className="mt-4 font-mono">{value}</div>
    </div>
  );
}

/* Color roles */

export function Roles({ items }: { items: [name: string, job: string, source: string][] }) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {items.map(([name, job, source]) => (
        <Role key={name} name={name} job={job} source={source} />
      ))}
    </div>
  );
}

function Role({ name, job, source }: { name: string; job: string; source: string }) {
  const value = useToken(`--${name}`);
  return (
    <div className="flex items-center gap-3 rounded-md border border-border p-3">
      <span
        className="size-10 shrink-0 rounded-md border border-border"
        style={{ background: `var(--${name})` }}
      />
      <span className="min-w-0 flex-1">
        <code className={code}>--{name}</code>
        <span className="mt-1 block text-sm text-muted-foreground">{job}</span>
      </span>
      <span className="text-right text-sm">
        <span className="block font-mono">{value}</span>
        <span className="block text-muted-foreground">{source}</span>
      </span>
    </div>
  );
}

export function Pairs({ items }: { items: { surface: string; text: string; label: string; ratio: string }[] }) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex justify-between gap-4 rounded-md px-4 py-3"
          style={{ background: `var(--${item.surface})`, color: `var(--${item.text})` }}
        >
          <span>{item.label}</span>
          <span className="font-mono text-sm">{item.ratio}</span>
        </div>
      ))}
    </div>
  );
}

/* Type */

export function TypeRows({ rows }: { rows: { className: string; name: string; size: string; use: string; sample: string; bold?: boolean }[] }) {
  return (
    <div className="rounded-md border border-border">
      {rows.map((row) => (
        <div
          key={row.name}
          className="grid gap-2 border-b border-border p-4 last:border-b-0 md:grid-cols-[200px_1fr] md:gap-8"
        >
          <div className="text-sm">
            <p className="font-bold">{row.name}</p>
            <code className={code}>{row.className}</code>
            <p className="mt-1 text-muted-foreground">{row.size}</p>
          </div>
          <div className="min-w-0">
            <p className={cn("truncate", row.className)}>{row.sample}</p>
            <p className="mt-1 text-sm text-muted-foreground">{row.use}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Space */

export function SpaceRows({ rows }: { rows: { px: number; className: string; use: string }[] }) {
  return (
    <div className="rounded-md border border-border">
      {rows.map((row) => (
        <div
          key={row.px}
          className="grid grid-cols-[56px_72px_1fr] items-center gap-4 border-b border-border px-4 py-3 last:border-b-0 md:grid-cols-[56px_72px_160px_1fr]"
        >
          <span className="font-bold">{row.px}px</span>
          <span>
            <code className={code}>{row.className}</code>
          </span>
          <span aria-hidden className="flex h-8">
            <span className="w-8 bg-selected" />
            <span className="bg-primary" style={{ width: row.px }} />
            <span className="w-8 bg-selected" />
          </span>
          <span className="col-span-3 text-sm text-muted-foreground md:col-span-1">{row.use}</span>
        </div>
      ))}
    </div>
  );
}

/* Shape and elevation */

export function Shapes({ items }: { items: { name: string; className: string; token: string; use: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.name}>
          <div className="flex h-40 items-center justify-center bg-panel">
            <div className={cn("h-20 w-32 bg-background", item.className)} />
          </div>
          <p className="mt-3 font-bold">{item.name}</p>
          <code className={code}>{item.token}</code>
          <p className="mt-1 text-sm text-muted-foreground">{item.use}</p>
        </div>
      ))}
    </div>
  );
}

/* Icons */

type IconType = React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

export function IconGrid({ icons, notes }: { icons: Record<string, IconType>; notes?: Record<string, string> }) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
      {Object.entries(icons).map(([name, Icon]) => (
        <div key={name} className="flex gap-3 rounded-md border border-border p-4">
          <Icon aria-hidden className="size-6 shrink-0" />
          <div className="min-w-0">
            <p className="font-bold">{name}</p>
            {notes?.[name] && <p className="text-sm text-muted-foreground">{notes[name]}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* Motion */

export function MotionDemo({ rows }: { rows: { name: string; token: string; use: string }[] }) {
  const [moved, setMoved] = React.useState(false);
  return (
    <div className="rounded-md border border-border p-4">
      <button
        type="button"
        onClick={() => setMoved(!moved)}
        className="flex h-8 cursor-pointer items-center gap-2 border-2 border-primary px-3 text-primary outline-none hover:bg-primary-subtle focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Triangle aria-hidden fill="currentColor" className="size-3 rotate-90" /> Play
      </button>
      {rows.map((row) => (
        <MotionRow key={row.token} {...row} moved={moved} />
      ))}
    </div>
  );
}

function MotionRow({ name, token, use, moved }: { name: string; token: string; use: string; moved: boolean }) {
  const value = useToken(token);
  return (
    <div className="mt-4 grid gap-2 border-t border-border pt-4 md:grid-cols-[200px_1fr_200px] md:items-center md:gap-4">
      <div>
        <p className="font-bold">{name}</p>
        <code className={code}>{token}</code>
        <p className="text-sm text-muted-foreground">{value}</p>
      </div>
      <div className="relative h-4 bg-muted">
        <span
          className="absolute top-0 size-4 bg-primary"
          style={{
            left: moved ? "calc(100% - 16px)" : 0,
            transition: `left var(${token}) var(--curve)`,
          }}
        />
      </div>
      <p className="text-sm text-muted-foreground">{use}</p>
    </div>
  );
}

/* Tables and lists */

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="sb-unstyled my-4 overflow-x-auto font-sans">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border-table-header bg-table-header">
            {head.map((cell) => (
              <th key={cell} scope="col" className="p-2 font-bold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border-table align-top">
              {row.map((cell, j) => (
                <td key={j} className="p-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
