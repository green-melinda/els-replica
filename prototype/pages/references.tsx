import * as React from "react";

import { Button } from "@/components/ui/button";
import { Citation } from "@/components/ui/citation";
import { FilterGroup } from "@/components/ui/filter-group";
import { interfaceIcons, signalIcons } from "@/components/ui/icons";
import { KeyValueList } from "@/components/ui/key-value-list";
import { Link } from "@/components/ui/link";
import { Metric } from "@/components/ui/metric";
import { Tab, Tabs, TabsContent, TabsList } from "@/components/ui/tabs";

import type { Reference, Submission } from "../data";
import { to } from "../router";
import { ScreeningBadge } from "../status";
import { useScreenings } from "../store";

const { citations: Citations, reviewers: Reviewers, editors: Editors } = signalIcons;
const Back = interfaceIcons.back;

const countFor = (list: Reference[], name: string) => list.filter((r) => r.authors.includes(name)).length;

export function References({ submission: s }: { submission: Submission }) {
  const screening = useScreenings()[s.id]!;
  const revisions = Array.from({ length: s.revision + 1 }, (_, i) => s.revision - i);

  const roles = new Map<string, "Reviewer" | "Handling editor">();
  s.reviews.forEach((review) => roles.set(review.person.name, "Reviewer"));
  roles.set(s.editor.name, "Handling editor");

  return (
    <>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-4">
        <Link variant="subtle" href={to(`/submissions/${s.id}`)} icon={<Back aria-hidden />}>
          Back to submission
        </Link>
        <ScreeningBadge size="md" submission={s} screening={screening} />
      </div>
      <h1 className="mt-4 flex items-center gap-2 text-2xl">
        <Citations aria-hidden className="size-8 shrink-0" />
        Increases in references across revisions
      </h1>
      <KeyValueList
        className="mt-6"
        items={[
          { label: "Title", value: s.title },
          { label: "Manuscript ID", value: s.manuscriptId },
          { label: "Journal", value: <em>{s.journal}</em> },
          { label: "Article type", value: s.articleType },
        ]}
      />
      <Tabs defaultValue={`r${s.revision}`} className="mt-6">
        <TabsList label="Revisions">
          {revisions.map((r) => (
            <Tab key={r} value={`r${r}`} count={s.references.filter((ref) => ref.addedIn <= r).length}>
              R{r}
            </Tab>
          ))}
        </TabsList>
        {revisions.map((r) => (
          <TabsContent key={r} value={`r${r}`}>
            <Revision references={s.references} revision={r} roles={roles} />
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}

function Revision({
  references,
  revision,
  roles,
}: {
  references: Reference[];
  revision: number;
  roles: Map<string, string>;
}) {
  const [picked, setPicked] = React.useState<string[]>([]);
  const list = references.filter((r) => r.addedIn <= revision);
  const first = references.filter((r) => r.addedIn === 0);

  const names = [...new Set(list.flatMap((r) => r.authors))].sort(
    (a, b) => countFor(list, b) - countFor(list, a) || a.localeCompare(b),
  );

  /* Reviewers and editors whose own work gets cited more than it did in R0. */
  const gains = names
    .filter((name) => roles.has(name))
    .map((name) => ({ name, now: countFor(list, name), before: countFor(first, name) }))
    .filter((g) => g.now > g.before);

  const shown = list
    .map((reference, i) => ({ reference, number: i + 1 }))
    .filter(({ reference }) => picked.length === 0 || reference.authors.some((a) => picked.includes(a)));

  const iconFor = (name: string) => {
    if (!roles.has(name)) return undefined;
    const Icon = roles.get(name) === "Reviewer" ? Reviewers : Editors;
    return <Icon aria-hidden />;
  };

  return (
    <>
      <div className="border-b-(length:--line-width) border-border py-5">
        {gains.length > 0 ? (
          <>
            <h2 className="mb-4">Citations to reviewers and editors that went up since R0</h2>
            <div className="flex flex-wrap gap-12 pl-2">
              {gains.map((g) => (
                <Metric
                  key={g.name}
                  role={roles.get(g.name)}
                  label={g.name}
                  value={`${g.now} ${g.now === 1 ? "citation" : "citations"}`}
                  change={g.before > 0 ? Math.round(((g.now - g.before) / g.before) * 100) : undefined}
                />
              ))}
            </div>
          </>
        ) : (
          <p>
            {revision === 0
              ? "This is the first version, so there's nothing to compare it to."
              : "No reviewer or editor gained citations since R0."}
          </p>
        )}
      </div>
      <div className="mt-4 grid gap-8 lg:grid-cols-[var(--filter-width)_1fr]">
        <div>
          <FilterGroup
            title="Authors"
            limit={7}
            options={names.map((name) => ({
              value: name,
              label: name,
              count: countFor(list, name),
              icon: iconFor(name),
              strong: roles.has(name),
            }))}
            value={picked}
            onValueChange={setPicked}
          />
        </div>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 px-2">
            <h2 className="text-xl">
              {revision === 0 ? "Citations in the first version" : "Citations added in revision are marked accordingly."}
            </h2>
            <p role="status">
              {picked.length > 0 ? `${shown.length} of ${list.length} citations` : ""}
            </p>
          </div>
          <div className="grid gap-4">
            {shown.map(({ reference, number }) => (
              <Citation
                key={reference.title}
                number={number}
                title={reference.title}
                href="#"
                source={reference.source}
                published={reference.published}
                authors={reference.authors}
                highlight={[...roles.keys()]}
                addedIn={reference.addedIn > 0 ? `R${reference.addedIn}` : undefined}
              />
            ))}
          </div>
          {picked.length > 0 && (
            <Button variant="text" className="mt-4" onClick={() => setPicked([])}>
              Show all citations
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
