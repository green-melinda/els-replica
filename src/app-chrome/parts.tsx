import { AppFooter } from "./app-footer";
import { AppHeader } from "./app-header";

/* A plain box that shows where a logo goes. This repo has no real logos. */
export function LogoPlaceholder() {
  return (
    <span className="inline-flex h-12 items-center border-(length:--line-width) border-dashed border-border-strong px-4 text-sm text-muted-foreground">
      Your logo
    </span>
  );
}

export function ExampleHeader() {
  return <AppHeader appName="Check Integrity" href="#" logo={<LogoPlaceholder />} />;
}

export function ExampleFooter() {
  return (
    <AppFooter
      logo={<LogoPlaceholder />}
      links={[
        { label: "Terms and conditions", href: "#" },
        { label: "Privacy policy", href: "#" },
      ]}
      legal="Copyright line goes here."
    />
  );
}
