import preview from "#.storybook/preview";

import { IconButton } from "./icon-button";
import { interfaceIcons } from "./icons";

const Close = interfaceIcons.close;

const meta = preview.meta({
  title: "Design System/Components/Actions/Icon button",
  component: IconButton,
  tags: ["autodocs"],
  args: { label: "Close", icon: <Close /> },
  argTypes: { icon: { control: false }, size: { control: "inline-radio", options: ["md", "lg"] } },
});

export const Default = meta.story();

export const Large = meta.story({ args: { size: "lg" } });

export const Disabled = meta.story({ args: { disabled: true } });
