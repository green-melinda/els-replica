import * as React from "react";

import { AppFooter } from "@/app-chrome/app-footer";
import { AppHeader } from "@/app-chrome/app-header";
import { AppShell } from "@/app-chrome/app-shell";
import { Link } from "@/components/ui/link";
import { PageMessage } from "@/components/ui/page-message";

import { findSubmission } from "./data";
import { Dashboard, startingView } from "./pages/dashboard";
import { References } from "./pages/references";
import { SubmissionPage } from "./pages/submission";
import { navigate, to, useLinks, usePath } from "./router";
import { actions } from "./store";

const header = <AppHeader appName="Check Integrity" href={to("/")} />;

const footer = (
  <AppFooter
    links={[
      { label: "Start the prototype over", href: to("/start-over") },
      { label: "See the page not found screen", href: to("/missing") },
      { label: "See the system error screen", href: to("/error") },
    ]}
    legal="This is a prototype. The people, papers and journals are made up."
  />
);

export function App() {
  useLinks();
  const path = usePath();
  /* Lives here so filters are still on when someone comes back to the dashboard. */
  const [view, setView] = React.useState(startingView);

  const [, section, id, page] = path.split("/");
  const submission = section === "submissions" && id ? findSubmission(id) : undefined;

  React.useEffect(() => {
    if (path !== "/start-over") return;
    actions.reset();
    setView(startingView);
    navigate(to("/"), { replace: true });
  }, [path]);

  const title =
    path === "/"
      ? "Submissions"
      : submission
        ? `${page === "references" ? "References, " : ""}${submission.manuscriptId}`
        : path === "/error"
          ? "System error"
          : "Page not found";
  React.useEffect(() => {
    document.title = `${title} | Check Integrity`;
  }, [title]);

  if (path === "/start-over") return null;

  if (path === "/") return <Dashboard header={header} footer={footer} view={view} setView={setView} />;

  return (
    <AppShell header={header} footer={footer}>
      {submission && !page && <SubmissionPage key={submission.id} submission={submission} />}
      {submission && page === "references" && <References key={submission.id} submission={submission} />}
      {path === "/error" && (
        <PageMessage
          title="We have encountered a system error."
          description="You can try refreshing the page to see if it loads. If it's a bigger issue, we'll get it fixed as soon as we can."
          details={[{ label: "Error ID", value: "00000000-0000-4000-8000-000000000000" }]}
          action={<Link size="lg" href={to("/")}>Go to the dashboard</Link>}
        />
      )}
      {path !== "/error" && !(submission && (!page || page === "references")) && (
        <PageMessage
          title="The page cannot be found."
          description="This page may not exist anymore, or may have moved."
          details={[{ label: "Error 404", value: "Page not found" }]}
          action={<Link size="lg" href={to("/")}>Go to the dashboard</Link>}
        />
      )}
    </AppShell>
  );
}
