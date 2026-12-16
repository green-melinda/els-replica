import preview from "#.storybook/preview";

import { Avatar } from "./avatar";

const meta = preview.meta({
  title: "Design System/Components/People and notes/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Alex Rivera" },
});

export const Default = meta.story();

export const WithName = meta.story({
  render: (args) => (
    <p className="flex items-center gap-4 text-lg font-bold">
      <Avatar {...args} /> {args.name}
    </p>
  ),
});
