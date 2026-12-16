import preview from "#.storybook/preview";

import { Alert } from "./alert";
import { signalIcons } from "./icons";

const Multiple = signalIcons.multiple;

const meta = preview.meta({
  title: "Design System/Components/Feedback and status/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { title: "3 more citations compared to the last revision" },
  argTypes: {
    tone: { control: "select", options: ["info", "success", "warning", "error"] },
    icon: { control: false },
  },
});

export const Warning = meta.story();

/** From the top of a submission page. */
export const MultipleSignals = meta.story({
  args: {
    title: "Multiple and/or resurfaced signals",
    icon: <Multiple aria-hidden />,
    children: "This submission may contain multiple integrity issues.",
    onDismiss: () => {},
  },
});

export const Info = meta.story({
  args: { tone: "info", title: "Another screener has this submission" },
});

export const Success = meta.story({ args: { tone: "success", title: "Recommendation sent to editor" } });

export const Error = meta.story({
  args: { tone: "error", title: "Your note wasn't saved", children: "Check your connection and try again." },
});
