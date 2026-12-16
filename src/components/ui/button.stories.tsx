import preview from "#.storybook/preview";

import { Button } from "./button";
import { interfaceIcons } from "./icons";

const { check: Check, plus: Plus } = interfaceIcons;

const meta = preview.meta({
  title: "Design System/Components/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Mark as complete" },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "destructive", "text"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
    asChild: { table: { disable: true } },
  },
});

export const Primary = meta.story();

export const WithIcon = meta.story({
  args: {
    children: (
      <>
        <Check aria-hidden /> Mark as complete
      </>
    ),
  },
});

export const Secondary = meta.story({ args: { variant: "secondary", children: "Unassign" } });

export const Destructive = meta.story({
  args: { variant: "destructive", children: "Reject submission" },
});

export const Text = meta.story({ args: { variant: "text", children: "Continue screening" } });

/** Figma uses white text on this gray. This version uses dark gray, so people can read it. */
export const Disabled = meta.story({ args: { disabled: true } });

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
    </div>
  ),
});

/** The pair from the submission page. The main action goes on the right. */
export const Pair = meta.story({
  render: () => (
    <div className="flex gap-2">
      <Button variant="secondary">Unassign</Button>
      <Button>
        <Plus aria-hidden /> Start screening
      </Button>
    </div>
  ),
});
