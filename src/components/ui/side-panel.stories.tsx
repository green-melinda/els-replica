import preview from "#.storybook/preview";

import { Button } from "./button";
import { interfaceIcons } from "./icons";
import { KeyValueList } from "./key-value-list";
import { Link } from "./link";
import { SidePanel, SidePanelContent, SidePanelTrigger } from "./side-panel";

const { alert: AlertIcon, email: Email } = interfaceIcons;

const meta = preview.meta({
  title: "Design System/Components/Actions/Side panel",
  component: SidePanelContent,
  tags: ["autodocs"],
  args: { title: "Reviewer information" },
});

/** From the November 2024 screens. The red text says why the review looks odd. */
export const ReviewerInformation = meta.story({
  render: (args) => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="secondary">View reviewer</Button>
      </SidePanelTrigger>
      <SidePanelContent {...args}>
        <div className="grid gap-8">
          <div className="grid gap-2">
            <h3 className="text-lg">Dr. Robin Castellan</h3>
            <p>Department of Domestic Feline Evolution, Northfield University</p>
            <Link href="mailto:rcastellan@example.edu" icon={<Email aria-hidden />}>
              rcastellan@example.edu
            </Link>
          </div>
          <section className="border-l-(length:--line-width-strong) border-border-error pl-4">
            <h3 className="text-lg">About this review</h3>
            <p className="mt-1 mb-4 flex gap-2 text-alert-text">
              <AlertIcon aria-hidden className="size-5 shrink-0" />
              This review was completed in 1 hour, 32 minutes
            </p>
            <KeyValueList
              size="sm"
              items={[
                { label: "Accepted invitation", value: "2 March 2024 at 8:15 GMT" },
                { label: "Review submitted", value: "2 March 2024 at 9:47 GMT" },
                { label: "Recommendation", value: "Accept with no revision" },
              ]}
            />
          </section>
          <section className="border-l-(length:--line-width-strong) border-rule pl-4">
            <h3 className="mb-2 text-lg">Reviewer stats</h3>
            <KeyValueList
              size="sm"
              items={[
                { label: "Active since", value: "23 May 2018" },
                { label: "Reviews in progress", value: "32" },
                { label: "Completed reviews", value: "100" },
                { label: "Average turnaround", value: "3 days, 6 hours" },
              ]}
            />
          </section>
        </div>
      </SidePanelContent>
    </SidePanel>
  ),
});
