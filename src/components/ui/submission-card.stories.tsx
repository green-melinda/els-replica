import preview from "#.storybook/preview";

import { interfaceIcons, signalIcons } from "./icons";
import { StatusBadge } from "./status-badge";
import { SubmissionCard } from "./submission-card";

const Authors = signalIcons.authors;
const Screener = interfaceIcons.screener;

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Submission card",
  component: SubmissionCard,
  tags: ["autodocs"],
  args: {
    title: "Crust formation in slow-proofed sourdough: a thermal imaging approach",
    href: "#",
    manuscriptId: "BSE-D-24-03321",
    journal: "Bread Science and Engineering",
    articleType: "Review article",
    revision: "R1",
    lastModified: "21 August 2024",
    status: <StatusBadge icon={<Authors aria-hidden />}>Needs review</StatusBadge>,
  },
  argTypes: { status: { control: false } },
});

export const NeedsReview = meta.story();

export const Assigned = meta.story({
  args: {
    status: <StatusBadge tone="info" icon={<Screener aria-hidden />}>Alex Rivera</StatusBadge>,
  },
});

export const Complete = meta.story({
  args: {
    status: <StatusBadge tone="success" icon={<Authors aria-hidden />}>No action needed</StatusBadge>,
  },
});
