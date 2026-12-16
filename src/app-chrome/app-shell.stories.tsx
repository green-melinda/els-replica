import preview from "#.storybook/preview";

import { Button } from "@/components/ui/button";
import { FilterGroup } from "@/components/ui/filter-group";
import { interfaceIcons, signalIcons } from "@/components/ui/icons";
import { LoadMore } from "@/components/ui/load-more";
import { PageMessage } from "@/components/ui/page-message";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section-header";
import { KeyValueList } from "@/components/ui/key-value-list";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmissionCard } from "@/components/ui/submission-card";

import { AppShell } from "./app-shell";
import { PageHeader } from "./page-header";
import { ExampleFooter, ExampleHeader } from "./parts";

const { authors: Authors, reviewers: Reviewers, multiple: Multiple, submission: Doc } = signalIcons;
const { check: Check, screener: Screener } = interfaceIcons;

const meta = preview.meta({
  title: "Design System/App Chrome/App shell",
  component: AppShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { header: <ExampleHeader />, footer: <ExampleFooter />, children: null },
  argTypes: {
    header: { control: false },
    footer: { control: false },
    sidebar: { control: false },
    children: { control: false },
  },
});

/** A list page. Filters sit on the left, and the sort control is above the results. */
export const WithFilters = meta.story({
  args: {
    sidebar: (
      <>
        <FilterGroup
          title="Signals"
          options={[
            { value: "a", label: "Authors", count: 1, icon: <Authors aria-hidden /> },
            { value: "r", label: "Reviewers", count: 3, icon: <Reviewers aria-hidden /> },
            { value: "m", label: "Multiple or resurfaced", count: 2, icon: <Multiple aria-hidden /> },
          ]}
        />
        <FilterGroup
          title="Status"
          options={[
            { value: "n", label: "Needs review", count: 8 },
            { value: "p", label: "In progress", count: 2 },
            { value: "c", label: "Screening complete", count: 4 },
          ]}
        />
      </>
    ),
    children: (
      <>
        <h1 className="sr-only">Submissions</h1>
        <div className="mb-4 flex justify-end">
          <Select
            label="Sort by"
            labelPosition="beside"
            defaultValue="oldest"
            options={[
              { value: "oldest", label: "Oldest to newest" },
              { value: "newest", label: "Newest to oldest" },
            ]}
          />
        </div>
        <h2 className="sr-only">Results</h2>
        <div className="grid gap-4">
          <SubmissionCard
            title="Crust formation in slow-proofed sourdough: a thermal imaging approach"
            href="#"
            manuscriptId="BSE-D-24-03321"
            journal="Bread Science and Engineering"
            articleType="Review article"
            revision="R1"
            lastModified="21 August 2024"
            status={<StatusBadge icon={<Authors aria-hidden />}>Needs review</StatusBadge>}
          />
          <SubmissionCard
            title="Box size and cat occupancy: a field study of 400 cardboard containers"
            href="#"
            manuscriptId="AFS-D-24-01778"
            journal="Annals of Feline Studies"
            articleType="Original research article"
            revision="R4"
            lastModified="18 August 2024"
            status={
              <StatusBadge tone="info" icon={<Screener aria-hidden />}>
                Alex Rivera
              </StatusBadge>
            }
          />
          <SubmissionCard
            title="Load limits of open-faced sandwiches under uneven toppings"
            href="#"
            manuscriptId="JSS-D-24-00412"
            journal="Journal of Sandwich Structure"
            articleType="Research paper"
            revision="R3"
            lastModified="6 August 2024"
            status={
              <StatusBadge tone="success" icon={<Reviewers aria-hidden />}>
                No action needed
              </StatusBadge>
            }
          />
        </div>
        <LoadMore className="mt-8" shown={3} total={14} noun="submissions" />
      </>
    ),
  },
});

/** A page about one submission, with a page header and no sidebar. */
export const OneColumn = meta.story({
  args: {
    children: (
      <>
        <PageHeader
          title="Box size and cat occupancy: a field study of 400 cardboard containers"
          backHref="#"
          status={
            <StatusBadge size="md" tone="info" icon={<Screener aria-hidden />}>
              Alex Rivera
            </StatusBadge>
          }
          actions={
            <>
              <Button variant="secondary">Unassign</Button>
              <Button>
                <Check aria-hidden /> Complete screening
              </Button>
            </>
          }
        />
        <SectionHeader className="mt-4" title="Submission info" icon={<Doc aria-hidden />} />
        <KeyValueList
          className="mt-4 pl-4"
          items={[
            { label: "Manuscript ID", value: "AFS-D-24-01778" },
            { label: "Journal", value: <em>Annals of Feline Studies</em> },
            { label: "Article type", value: "Original research article" },
          ]}
        />
      </>
    ),
  },
});

export const ErrorPage = meta.story({
  args: {
    children: (
      <PageMessage
        title="The page cannot be found."
        description="This page may not exist anymore, or may have moved."
        details={[{ label: "Error 404", value: "Page not found" }]}
        action={
          <Link size="lg" href="#">
            Go to the dashboard
          </Link>
        }
      />
    ),
  },
});
