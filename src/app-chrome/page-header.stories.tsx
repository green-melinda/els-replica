import preview from "#.storybook/preview";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { interfaceIcons, signalIcons } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/status-badge";

import { PageHeader } from "./page-header";

const { check: Check, plus: Plus, screener: Screener } = interfaceIcons;
const { authors: Authors, multiple: Multiple } = signalIcons;

const meta = preview.meta({
  title: "Design System/App Chrome/Page header",
  component: PageHeader,
  tags: ["autodocs"],
  args: {
    title: "Crust formation in slow-proofed sourdough: a thermal imaging approach",
    backHref: "#",
  },
  argTypes: {
    status: { control: false },
    actions: { control: false },
    alert: { control: false },
  },
});

/** Nobody has picked it up yet. */
export const NeedsReview = meta.story({
  args: {
    status: <StatusBadge size="md" icon={<Authors aria-hidden />}>Needs review</StatusBadge>,
    actions: (
      <Button>
        <Plus aria-hidden /> Start screening
      </Button>
    ),
  },
});

/** The person screening it can give it back or finish. */
export const InProgress = meta.story({
  args: {
    status: (
      <StatusBadge size="md" tone="info" icon={<Screener aria-hidden />}>
        Alex Rivera
      </StatusBadge>
    ),
    actions: (
      <>
        <Button variant="secondary">Unassign</Button>
        <Button>
          <Check aria-hidden /> Complete screening
        </Button>
      </>
    ),
  },
});

export const MultipleSignals = meta.story({
  args: {
    ...InProgress.input.args,
    alert: (
      <Alert
        title="Multiple and/or resurfaced signals"
        icon={<Multiple aria-hidden />}
        onDismiss={() => {}}
      >
        This submission may contain multiple integrity issues.
      </Alert>
    ),
  },
});

/** Screening is done, so there's nothing left to press. */
export const Complete = meta.story({
  args: {
    status: (
      <StatusBadge size="md" tone="success" icon={<Authors aria-hidden />}>
        No action needed
      </StatusBadge>
    ),
  },
});
