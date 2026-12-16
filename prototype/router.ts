import * as React from "react";

/* A tiny router. It lets the design system's plain links move between pages
   without reloading. */

const changed = "prototype:navigate";

/* Empty on localhost, "/els-replica" on GitHub Pages. */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** The address of a page, wherever the prototype is hosted. */
export const to = (path: string) => base + path;

export function navigate(path: string, { replace = false } = {}) {
  window.history[replace ? "replaceState" : "pushState"](null, "", path);
  window.dispatchEvent(new Event(changed));
}

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(changed, listener);
  };
}

export function usePath() {
  return React.useSyncExternalStore(subscribe, () => {
    const { pathname } = window.location;
    return (pathname.startsWith(base) ? pathname.slice(base.length) : pathname) || "/";
  });
}

/** Puts keyboard focus at the top of the content, after a button or page goes away. */
export function focusMain() {
  requestAnimationFrame(() => document.querySelector("main")?.focus({ preventScroll: true }));
}

export function useLinks() {
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest("a");
      if (!link || link.target || link.origin !== window.location.origin) return;
      const href = link.getAttribute("href");
      /* "#" marks a link to something this prototype doesn't have. */
      if (href === "#") event.preventDefault();
      if (href?.startsWith("#")) return;
      event.preventDefault();
      navigate(link.pathname);
      window.scrollTo(0, 0);
      focusMain();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
