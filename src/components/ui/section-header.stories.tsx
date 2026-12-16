import preview from "#.storybook/preview";

import { signalIcons } from "./icons";
import { SectionHeader } from "./section-header";
import { StatusBadge } from "./status-badge";

const { authors: Authors, editors: Editors, reviewers: Reviewers } = signalIcons;

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Section header",
  component: SectionHeader,
  tags: ["autodocs"],
  args: { title: "Reviewers", icon: <Reviewers aria-hidden /> },
  argTypes: { icon: { control: false }, badges: { control: false } },
});

export const Default = meta.story();

export const WithBadges = meta.story({
  args: {
    title: "Authors",
    icon: <Authors aria-hidden />,
    badges: (
      <>
        <StatusBadge size="md" tone="error" icon={<Authors aria-hidden />}>
          Authorship changes
        </StatusBadge>
        <StatusBadge size="md" tone="error" icon={<Editors aria-hidden />}>
          Editor is author
        </StatusBadge>
      </>
    ),
  },
});
