import preview from "#.storybook/preview";

import { SearchField } from "./search-field";

const meta = preview.meta({
  title: "Design System/Components/Navigation/Search field",
  component: SearchField,
  tags: ["autodocs"],
  args: { label: "Search for submission" },
  argTypes: { size: { control: "inline-radio", options: ["md", "lg"] } },
  decorators: [(Story) => <div className="max-w-200">{Story()}</div>],
});

export const Default = meta.story();

/** Figma puts this hint inside the field, where it disappears as soon as someone types. */
export const Large = meta.story({
  args: {
    size: "lg",
    label: "Search citations",
    helper: "Try an author, editor, reviewer or journal.",
  },
});
