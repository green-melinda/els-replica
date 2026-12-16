import preview from "#.storybook/preview";

import { Button } from "./button";
import { signalIcons } from "./icons";
import { PersonCard } from "./person-card";
import { StatusBadge } from "./status-badge";

const Editors = signalIcons.editors;

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Person card",
  component: PersonCard,
  tags: ["autodocs"],
  args: {
    role: "Reviewer",
    decision: "Accept with minor revision",
    name: "Robin Castellan",
    affiliations: ["Northfield University"],
    email: "rcastellan@example.edu",
  },
  argTypes: { badge: { control: false }, action: { control: false } },
});

export const Reviewer = meta.story();

export const InProgress = meta.story({ args: { decision: "In progress", inProgress: true } });

export const EditorWithProblem = meta.story({
  args: {
    role: "Handling editor",
    decision: undefined,
    name: "Tomas Lindqvist",
    affiliations: [],
    email: "tlindqvist@example.edu",
    badge: (
      <StatusBadge size="md" tone="error" icon={<Editors aria-hidden />}>
        Editor is author
      </StatusBadge>
    ),
  },
});

export const WithAction = meta.story({
  args: {
    action: (
      <Button size="sm" variant="secondary">
        About this review
      </Button>
    ),
  },
});
