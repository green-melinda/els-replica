import preview from "#.storybook/preview";

import { interfaceIcons, signalIcons } from "./icons";
import { StatusBadge } from "./status-badge";

const { authors: Authors, multiple: Multiple, editors: Editors, citations: Citations } = signalIcons;
const Screener = interfaceIcons.screener;

const meta = preview.meta({
  title: "Design System/Components/Feedback and status/Status badge",
  component: StatusBadge,
  tags: ["autodocs"],
  args: { children: "Needs review", icon: <Authors aria-hidden /> },
  argTypes: {
    tone: { control: "select", options: ["neutral", "info", "success", "warning", "error"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    icon: { control: false },
    children: { control: "text" },
  },
});

/** Nobody has picked it up. The icon shows what to check, which here is authorship. */
export const NeedsReview = meta.story();

/** Someone is screening it. The badge shows their name. */
export const Assigned = meta.story({
  args: { tone: "info", icon: <Screener aria-hidden />, children: "Alex Rivera" },
});

export const NoActionNeeded = meta.story({ args: { tone: "success", children: "No action needed" } });

/** Figma shows this in red on some screens and green on others. Red is the one to use. */
export const RejectSubmission = meta.story({ args: { tone: "error", children: "Reject submission" } });

/** The flame means more than one signal, or a signal that came back. */
export const MultipleSignals = meta.story({
  args: { tone: "warning", icon: <Multiple aria-hidden /> },
});

/** Medium, in red, next to a section heading on the submission page. */
export const SectionProblems = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <StatusBadge size="md" tone="error" icon={<Authors aria-hidden />}>
        Authorship changes
      </StatusBadge>
      <StatusBadge size="md" tone="error" icon={<Editors aria-hidden />}>
        Editor is author
      </StatusBadge>
      <StatusBadge size="md" tone="error" icon={<Citations aria-hidden />}>
        Citations to reviewer
      </StatusBadge>
    </div>
  ),
});

/** Says which revision added something. */
export const Revision = meta.story({ args: { tone: "info", icon: undefined, children: "R2" } });
