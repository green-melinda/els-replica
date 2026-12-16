import * as React from "react";

import { AppShell } from "@/app-chrome/app-shell";
import { Button } from "@/components/ui/button";
import { FilterGroup } from "@/components/ui/filter-group";
import { signalIcons } from "@/components/ui/icons";
import { LoadMore } from "@/components/ui/load-more";
import { SearchField } from "@/components/ui/search-field";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { SubmissionCard } from "@/components/ui/submission-card";

import { formatDate, issueInfo, submissions, type Submission } from "../data";
import { to } from "../router";
import { ScreeningBadge } from "../status";
import { useScreenings, type Screening } from "../store";

const pageSize = 6;

const groups = ["signals", "status", "journal", "type", "revision"] as const;
type Group = (typeof groups)[number];

export const startingView = {
  query: "",
  sort: "oldest",
  shown: pageSize,
  picked: { signals: [], status: [], journal: [], type: [], revision: [] } as Record<Group, string[]>,
};
export type View = typeof startingView;

/** The filter values one submission has in each group. */
function valuesOf(s: Submission, screening: Screening): Record<Group, string[]> {
  return {
    signals: [
      ...new Set<string>(s.issues.map((issue) => issueInfo[issue].icon)),
      ...(s.issues.length > 1 ? ["multiple"] : []),
    ],
    status: [screening.status],
    journal: [s.journal],
    type: [s.articleType],
    revision: [s.revision > 1 ? "r2" : "r1"],
  };
}

const unique = (values: string[]) =>
  [...new Set(values)].sort().map((value) => ({ value, label: value }));

const { authors: Authors, reviewers: Reviewers, editors: Editors, multiple: Multiple } = signalIcons;

const options: Record<Group, { value: string; label: string; icon?: React.ReactNode }[]> = {
  signals: [
    { value: "authors", label: "Authors", icon: <Authors aria-hidden /> },
    { value: "reviewers", label: "Reviewers", icon: <Reviewers aria-hidden /> },
    { value: "editors", label: "Editors", icon: <Editors aria-hidden /> },
    { value: "multiple", label: "Multiple or resurfaced", icon: <Multiple aria-hidden /> },
  ],
  status: [
    { value: "needs", label: "Needs review" },
    { value: "progress", label: "In progress" },
    { value: "complete", label: "Screening complete" },
  ],
  journal: unique(submissions.map((s) => s.journal)),
  type: unique(submissions.map((s) => s.articleType)),
  revision: [
    { value: "r1", label: "R1" },
    { value: "r2", label: "R2+" },
  ],
};

let loadedOnce = false;

export function Dashboard({
  header,
  footer,
  view,
  setView,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  view: View;
  setView: React.Dispatch<React.SetStateAction<View>>;
}) {
  const screenings = useScreenings();
  const results = React.useRef<HTMLDivElement>(null);

  /* Shows the loading screen once per visit. Real data would take a moment too. */
  const [loading, setLoading] = React.useState(!loadedOnce);
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      loadedOnce = true;
      setLoading(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  const query = view.query.trim().toLowerCase();
  const searched = submissions
    .filter((s) => `${s.title} ${s.manuscriptId} ${s.journal}`.toLowerCase().includes(query))
    .map((submission) => {
      const screening = screenings[submission.id]!;
      return { submission, screening, values: valuesOf(submission, screening) };
    });

  type Item = (typeof searched)[number];
  const passes = (item: Item, group: Group) =>
    view.picked[group].length === 0 || view.picked[group].some((v) => item.values[group].includes(v));

  const matches = searched
    .filter((item) => groups.every((group) => passes(item, group)))
    .sort((a, b) => {
      const order = a.submission.modified.localeCompare(b.submission.modified);
      return view.sort === "oldest" ? order : -order;
    });

  /* Each count says how many results someone would get by picking that option too. */
  const withCounts = (group: Group) => {
    const pool = searched.filter((item) => groups.every((g) => g === group || passes(item, g)));
    return options[group].map((option) => ({
      ...option,
      count: pool.filter((item) => item.values[group].includes(option.value)).length,
    }));
  };

  const filter = (group: Group, title: string, extra?: { limit?: number; searchLabel?: string }) => (
    <FilterGroup
      title={title}
      options={withCounts(group)}
      value={view.picked[group]}
      onValueChange={(value) =>
        setView((v) => ({ ...v, shown: pageSize, picked: { ...v.picked, [group]: value } }))
      }
      {...extra}
    />
  );

  const pickedCount = groups.reduce((sum, group) => sum + view.picked[group].length, 0);
  const clearAll = () => {
    setView((v) => ({ ...startingView, sort: v.sort }));
    results.current?.focus({ preventScroll: true });
  };

  const sidebar = (
    <>
      <SearchField
        label="Search for submission"
        helper="Try a title, manuscript ID or journal."
        value={view.query}
        onChange={(event) => setView((v) => ({ ...v, shown: pageSize, query: event.target.value }))}
      />
      {(pickedCount > 0 || query) && (
        <Button variant="text" className="mt-2 -ml-3" onClick={clearAll}>
          Clear all
        </Button>
      )}
      {filter("signals", "Signals")}
      {filter("status", "Status")}
      {filter("journal", "Journals", { limit: 4, searchLabel: "Search journals" })}
      {filter("type", "Article type")}
      {filter("revision", "Revision")}
    </>
  );

  return (
    <AppShell header={header} footer={footer} sidebar={sidebar}>
      <h1 className="sr-only">Submissions</h1>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <p role="status">
          {loading ? "Loading submissions" : `${matches.length} ${matches.length === 1 ? "submission" : "submissions"}`}
        </p>
        <Select
          label="Sort by"
          labelPosition="beside"
          value={view.sort}
          onValueChange={(sort) => setView((v) => ({ ...v, sort }))}
          options={[
            { value: "oldest", label: "Oldest to newest" },
            { value: "newest", label: "Newest to oldest" },
          ]}
        />
      </div>
      <div ref={results} tabIndex={-1} className="grid gap-4 outline-none">
        <h2 className="sr-only">Results</h2>
        {loading && [1, 2, 3, 4].map((n) => <Skeleton key={n} className="h-41" />)}
        {!loading &&
          matches.slice(0, view.shown).map(({ submission: s, screening }) => (
            <SubmissionCard
              key={s.id}
              title={s.title}
              href={to(`/submissions/${s.id}`)}
              manuscriptId={s.manuscriptId}
              journal={s.journal}
              articleType={s.articleType}
              revision={`R${s.revision}`}
              lastModified={formatDate(s.modified)}
              status={<ScreeningBadge submission={s} screening={screening} />}
            />
          ))}
        {!loading && matches.length === 0 && (
          <div className="py-12">
            <p className="text-xl">No submissions match.</p>
            <p className="mt-2">Try fewer filters or a different search.</p>
            <Button variant="secondary" className="mt-4" onClick={clearAll}>
              Clear all
            </Button>
          </div>
        )}
      </div>
      {!loading && matches.length > 0 && (
        <LoadMore
          className="mt-8"
          shown={Math.min(view.shown, matches.length)}
          total={matches.length}
          noun="submissions"
          onLoadMore={() => setView((v) => ({ ...v, shown: v.shown + pageSize }))}
        />
      )}
    </AppShell>
  );
}
