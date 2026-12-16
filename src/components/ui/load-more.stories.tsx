import * as React from "react";

import preview from "#.storybook/preview";

import { LoadMore } from "./load-more";

const meta = preview.meta({
  title: "Design System/Components/Navigation/Load more",
  component: LoadMore,
  tags: ["autodocs"],
  args: { shown: 25, total: 146, noun: "submissions" },
});

export const Default = meta.story({
  render: function Render(args) {
    const [shown, setShown] = React.useState(args.shown);
    return (
      <LoadMore
        {...args}
        shown={shown}
        onLoadMore={() => setShown(Math.min(shown + 25, args.total))}
      />
    );
  },
});

export const EverythingShown = meta.story({ args: { shown: 146 } });
