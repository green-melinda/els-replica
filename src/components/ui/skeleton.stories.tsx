import preview from "#.storybook/preview";

import { Skeleton } from "./skeleton";

const meta = preview.meta({
  title: "Design System/Components/Feedback and status/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
});

export const Line = meta.story({ args: { className: "w-80" } });

/** The dashboard while submissions load. Each block is the height of a card. */
export const Dashboard = meta.story({
  render: () => (
    <div className="grid gap-4">
      <p role="status" className="sr-only">
        Loading submissions
      </p>
      <Skeleton className="h-46" />
      <Skeleton className="h-46" />
      <Skeleton className="h-46" />
    </div>
  ),
});
