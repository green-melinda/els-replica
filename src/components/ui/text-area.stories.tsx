import preview from "#.storybook/preview";

import { TextArea } from "./text-area";

const meta = preview.meta({
  title: "Design System/Components/Forms/Text area",
  component: TextArea,
  tags: ["autodocs"],
  args: { label: "Rationale for recommendation" },
  decorators: [(Story) => <div className="max-w-135">{Story()}</div>],
});

export const Default = meta.story();

export const WithLimit = meta.story({
  args: { limit: 500, helper: "Notes may not exceed 500 characters." },
});

/** Figma's rule: let people go over, show the count in red, and keep the text so they can edit it. */
export const OverTheLimit = meta.story({
  args: {
    limit: 120,
    helper: "Notes may not exceed 120 characters.",
    defaultValue:
      "Two authors were added in revision 2 with no explanation, and both share an address with the reviewer. Please ask the editor to check.",
  },
});

export const Disabled = meta.story({ args: { disabled: true } });
