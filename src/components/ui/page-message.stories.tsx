import preview from "#.storybook/preview";

import { Link } from "./link";
import { PageMessage } from "./page-message";

const meta = preview.meta({
  title: "Design System/Components/Feedback and status/Page message",
  component: PageMessage,
  tags: ["autodocs"],
  args: {
    title: "The page cannot be found.",
    description: "This page may not exist anymore, or may have moved.",
    details: [{ label: "Error 404", value: "Page not found" }],
    action: <Link size="lg" href="#">Go to the dashboard</Link>,
  },
  argTypes: { action: { control: false } },
});

/** The Figma page has no way out, so this adds a link to the dashboard. */
export const NotFound = meta.story();

export const SystemError = meta.story({
  args: {
    title: "We have encountered a system error.",
    description:
      "You can try refreshing the page to see if it loads. If it's a bigger issue, we'll get it fixed as soon as we can.",
    details: [{ label: "Error ID", value: "00000000-0000-4000-8000-000000000000" }],
  },
});
