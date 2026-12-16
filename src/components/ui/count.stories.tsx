import preview from "#.storybook/preview";

import { Count } from "./count";

const meta = preview.meta({
  title: "Design System/Components/Feedback and status/Count",
  component: Count,
  tags: ["autodocs"],
  args: { children: "29" },
});

export const Default = meta.story();
