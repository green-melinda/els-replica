import preview from "#.storybook/preview";

import { Metric } from "./metric";

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Metric",
  component: Metric,
  tags: ["autodocs"],
  args: { role: "Reviewer", label: "Robin Castellan", value: "12 citations", change: 29 },
});

export const Increase = meta.story();

export const Decrease = meta.story({ args: { value: "7 citations", change: -4 } });

export const NoChange = meta.story({
  args: { role: undefined, label: "Total citations", value: "150", change: undefined },
});
