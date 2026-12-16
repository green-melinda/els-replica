import * as React from "react";

import { PageHeader } from "@/app-chrome/page-header";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { changeIcons, interfaceIcons, signalIcons } from "@/components/ui/icons";
import { KeyValueList } from "@/components/ui/key-value-list";
import { Link } from "@/components/ui/link";
import { Note, NoteForm } from "@/components/ui/note";
import { PersonCard } from "@/components/ui/person-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { formatDate, formatTime, me, type Author, type Issue, type Submission } from "../data";
import { focusMain, to } from "../router";
import { IssueBadge, RecommendationBadge, ScreeningBadge } from "../status";
import { actions, useScreenings, type SavedNote } from "../store";
import { CompleteScreening } from "./complete-screening";
import { ReviewerPanel } from "./reviewer-panel";

const { plus: Plus, note: NoteIcon } = interfaceIcons;
const { authors: Authors, editors: Editors, multiple: Multiple, reviewers: Reviewers, submission: Doc } = signalIcons;
const { added: Added, removed: Removed } = changeIcons;

export function SubmissionPage({ submission: s }: { submission: Submission }) {
  const screening = useScreenings()[s.id]!;
  const [showAlert, setShowAlert] = React.useState(true);
  const [message, setMessage] = React.useState("");

  const mine = screening.status === "progress" && screening.screener === me;
  const badges = (...issues: Issue[]) =>
    issues.filter((i) => s.issues.includes(i)).map((i) => <IssueBadge key={i} issue={i} />);
  const revisions = Array.from({ length: s.revision + 1 }, (_, i) => s.revision - i);

  /* The button someone just pressed goes away, so say what happened and move focus. */
  const act = (run: () => void, said: string) => {
    run();
    setMessage(said);
    focusMain();
  };

  const decisions = screening.notes.filter((n) => n.recommendation);
  const comments = screening.notes.filter((n) => !n.recommendation);

  return (
    <>
      <PageHeader
        title={s.title}
        backHref={to("/")}
        status={<ScreeningBadge size="md" submission={s} screening={screening} />}
        actions={
          screening.status === "needs" ? (
            <Button
              onClick={() => act(() => actions.start(s.id), "You're screening this submission.")}
            >
              <Plus aria-hidden /> Start screening
            </Button>
          ) : mine ? (
            <>
              <Button
                variant="secondary"
                onClick={() =>
                  act(() => actions.unassign(s.id), "This submission is back in the queue. Your notes are still here.")
                }
              >
                Unassign
              </Button>
              <CompleteScreening
                submission={s}
                onComplete={() => {
                  setMessage("Screening complete. Your recommendation is under Screening notes.");
                  focusMain();
                }}
              />
            </>
          ) : undefined
        }
        alert={
          <div className="grid gap-4 empty:hidden">
            <div role="status" className="empty:hidden">
              {message && <Alert tone="success" title={message} onDismiss={() => { setMessage(""); focusMain(); }} />}
            </div>
            {s.issues.length > 1 && showAlert && screening.status !== "complete" && (
              <Alert
                title="Multiple and/or resurfaced signals"
                icon={<Multiple aria-hidden />}
                onDismiss={() => {
                  setShowAlert(false);
                  focusMain();
                }}
              >
                This submission may contain multiple integrity issues.
              </Alert>
            )}
          </div>
        }
      />

      <div className="mt-4 grid grid-cols-1 gap-12">
        <section>
          <SectionHeader
            title="Submission info"
            icon={<Doc aria-hidden />}
            badges={badges("cite-reviewer", "cite-editor")}
          />
          <div className="mt-4 grid gap-4 pl-4">
            <KeyValueList
              items={[
                { label: "Manuscript ID", value: s.manuscriptId },
                { label: "Journal", value: <em>{s.journal}</em> },
                { label: "Article type", value: s.articleType },
              ]}
            />
            <KeyValueList
              items={[
                { label: "Current revision", value: `R${s.revision}` },
                { label: "Submission date", value: formatDate(s.submitted) },
                { label: "Last modified", value: formatDate(s.modified) },
              ]}
            />
            {screening.status === "complete" && (
              <KeyValueList
                items={[
                  { label: "Screened by", value: screening.screener },
                  { label: "Completed on", value: screening.completed && formatTime(screening.completed) },
                ]}
              />
            )}
            <p>
              <Link size="lg" className="font-bold" external href={to(`/submissions/${s.id}/references`)}>
                Check reference list
              </Link>
            </p>
          </div>
        </section>

        <section>
          <SectionHeader title="Editors" icon={<Editors aria-hidden />} />
          <PersonCard
            className="mt-4 ml-4"
            role="Handling editor"
            name={s.editor.name}
            email={s.editor.email}
            badge={s.issues.includes("editor-author") && <IssueBadge issue="editor-author" />}
          />
        </section>

        <section>
          <SectionHeader title="Reviewers" icon={<Reviewers aria-hidden />} />
          <Accordion type="multiple" defaultValue={[`r${s.revision}`]} className="mt-2">
            {revisions.map((revision) => (
              <AccordionItem key={revision} value={`r${revision}`} title={`Revision ${revision} (R${revision})`}>
                <div className="grid gap-8 pl-4 md:grid-cols-3">
                  {s.reviews
                    .filter((review) => review.revision === revision)
                    .map((review, i) => (
                      <PersonCard
                        key={review.person.name}
                        role={`Reviewer ${i + 1}`}
                        decision={review.decision}
                        inProgress={review.decision === "In progress"}
                        name={review.person.name}
                        affiliations={[review.person.affiliation]}
                        email={review.person.email}
                        action={<ReviewerPanel submission={s} review={review} />}
                      />
                    ))}
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section>
          <SectionHeader
            title="Authors"
            icon={<Authors aria-hidden />}
            badges={badges("authorship", "editor-author")}
          />
          <div className="mt-4">
            <AuthorsTable authors={s.authors} editor={s.editor.name} />
          </div>
        </section>

        <section>
          <SectionHeader title="Screening notes" icon={<NoteIcon aria-hidden />} />
          {decisions.length > 0 && (
            <div className="mt-4 grid gap-4">
              <h3 className="text-xl">Recommended action</h3>
              {decisions.map((note) => (
                <DecisionNote key={note.id} note={note} submission={s} />
              ))}
            </div>
          )}
          <div className="mt-6 grid gap-6">
            {(decisions.length > 0 || comments.length > 0) && <h3 className="text-xl">Additional notes</h3>}
            {comments.map((note) => (
              <Note key={note.id} className="px-4" author={note.author} date={formatTime(note.date)}>
                {note.text}
              </Note>
            ))}
            <NoteForm className="px-4" author={me} onAdd={(text) => actions.addNote(s.id, text)} />
          </div>
        </section>
      </div>
    </>
  );
}

function DecisionNote({ note, submission }: { note: SavedNote; submission: Submission }) {
  return (
    <Note
      author={note.author}
      date={formatTime(note.date)}
      decision={<RecommendationBadge submission={submission} value={note.recommendation} />}
    >
      <p>{note.text}</p>
      {note.concerns && note.concerns.length > 0 && (
        <KeyValueList className="mt-4" size="sm" items={note.concerns} />
      )}
    </Note>
  );
}

function AuthorsTable({ authors, editor }: { authors: Author[]; editor: string }) {
  return (
    <Table label="Authors">
      <TableHeader>
        <tr>
          <TableHead className="w-10"><span className="sr-only">Change</span></TableHead>
          <TableHead className="w-10"><span className="sr-only">Order</span></TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Revision</TableHead>
          <TableHead>Email address</TableHead>
          <TableHead>Affiliation</TableHead>
          <TableHead alignEnd>Date modified</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {authors.map((author, i) => {
          const isEditor = author.name === editor;
          return (
            <TableRow key={author.name} changed={Boolean(author.change) || isEditor}>
              <TableCell>
                {author.change === "added" && <><Added aria-hidden /><span className="sr-only">Added</span></>}
                {author.change === "removed" && (
                  <><Removed aria-hidden className="text-alert-text" /><span className="sr-only">Removed</span></>
                )}
                {isEditor && (
                  <><Editors aria-hidden className="text-alert-text" /><span className="sr-only">Also the editor</span></>
                )}
              </TableCell>
              <TableCell>{i + 1}.</TableCell>
              <TableCell>{author.name}</TableCell>
              <TableCell>R{author.revision}</TableCell>
              <TableCell>{author.email}</TableCell>
              <TableCell>{author.affiliation}</TableCell>
              <TableCell alignEnd className="whitespace-nowrap">{formatDate(author.date)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
