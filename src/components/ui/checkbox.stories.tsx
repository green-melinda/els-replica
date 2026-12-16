import preview from "#.storybook/preview";

import { Checkbox } from "./checkbox";
import { signalIcons } from "./icons";

const Reviewers = signalIcons.reviewers;

const meta = preview.meta({
  title: "Design System/Components/Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { label: "Needs review" },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div className="max-w-63">{Story()}</div>],
});

export const Default = meta.story();

export const Checked = meta.story({ args: { defaultChecked: true } });

export const WithCount = meta.story({ args: { count: 8 } });

export const WithIcon = meta.story({
  args: { label: "Reviewers", icon: <Reviewers aria-hidden />, count: 3 },
});

/** Marks a reviewer in the list of cited authors. */
export const Strong = meta.story({
  args: { label: "Robin Castellan", icon: <Reviewers aria-hidden />, count: 12, strong: true },
});

export const Disabled = meta.story({ args: { disabled: true } });
