import preview from "#.storybook/preview";

import { Select } from "./select";

const meta = preview.meta({
  title: "Design System/Components/Forms/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "Recommendation",
    options: [
      { value: "none", label: "No action needed" },
      { value: "author", label: "Send back to author" },
      { value: "reject", label: "Recommend rejection" },
    ],
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
    labelPosition: { control: "inline-radio", options: ["above", "beside"] },
  },
  decorators: [(Story) => <div className="max-w-135">{Story()}</div>],
});

export const Default = meta.story();

export const Filled = meta.story({ args: { defaultValue: "author" } });

/** The dashboard's sort control. */
export const LabelBeside = meta.story({
  args: {
    label: "Sort by",
    labelPosition: "beside",
    defaultValue: "oldest",
    className: "max-w-80",
    options: [
      { value: "oldest", label: "Oldest to newest" },
      { value: "newest", label: "Newest to oldest" },
    ],
  },
});

export const Small = meta.story({
  args: { size: "sm", label: "Authorship changes", labelPosition: "beside" },
});

export const WithError = meta.story({ args: { error: "Choose a recommendation to finish." } });

export const Disabled = meta.story({ args: { disabled: true } });
