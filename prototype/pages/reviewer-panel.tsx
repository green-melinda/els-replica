import { Button } from "@/components/ui/button";
import { interfaceIcons } from "@/components/ui/icons";
import { KeyValueList } from "@/components/ui/key-value-list";
import { Link } from "@/components/ui/link";
import { SidePanel, SidePanelContent, SidePanelTrigger } from "@/components/ui/side-panel";
import { cn } from "@/lib/utils";

import { formatDate, type Review, type Submission } from "../data";

const { alert: AlertIcon, email: Email } = interfaceIcons;

const addDays = (iso: string, days: number) =>
  new Date(new Date(iso).getTime() + days * 86400000).toISOString();

/** Details about one review, from the November 2024 screens. */
export function ReviewerPanel({ submission, review }: { submission: Submission; review: Review }) {
  const { person, decision, revision } = review;
  const inProgress = decision === "In progress";
  const quick = submission.quickReviewer === person.name && !inProgress;
  const size = person.name.length;
  const accepted = addDays(submission.submitted, 14 + revision * 28);
  return (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button size="sm" variant="secondary">
          About this review<span className="sr-only"> by {person.name}</span>
        </Button>
      </SidePanelTrigger>
      <SidePanelContent title="Reviewer information">
        <div className="grid gap-8">
          <div className="grid gap-2">
            <h3 className="text-lg">{person.name}</h3>
            <p>{person.affiliation}</p>
            <Link href={`mailto:${person.email}`} icon={<Email aria-hidden />}>
              {person.email}
            </Link>
          </div>
          <section
            className={cn(
              "border-l-(length:--line-width-strong) pl-4",
              quick ? "border-border-error" : "border-rule",
            )}
          >
            <h3 className="mb-2 text-lg">About this review</h3>
            {quick && (
              <p className="mb-4 flex gap-2 text-alert-text">
                <AlertIcon aria-hidden className="size-5 shrink-0" />
                This review was completed in 1 hour, 32 minutes
              </p>
            )}
            <KeyValueList
              size="sm"
              items={[
                { label: "Accepted invitation", value: formatDate(accepted) },
                {
                  label: "Review submitted",
                  value: inProgress ? "Not yet" : formatDate(quick ? accepted : addDays(accepted, 9)),
                },
                { label: "Recommendation", value: decision },
              ]}
            />
          </section>
          <section className="border-l-(length:--line-width-strong) border-rule pl-4">
            <h3 className="mb-2 text-lg">Reviewer stats</h3>
            <KeyValueList
              size="sm"
              items={[
                { label: "Active since", value: String(2008 + (size % 12)) },
                { label: "Completed reviews", value: String(size * 7) },
                { label: "Invitations received", value: String(size * 12) },
                { label: "Average turnaround", value: `${(size % 9) + 4} days` },
              ]}
            />
          </section>
        </div>
      </SidePanelContent>
    </SidePanel>
  );
}
