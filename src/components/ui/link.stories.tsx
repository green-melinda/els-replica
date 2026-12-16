import preview from "#.storybook/preview";

import { interfaceIcons } from "./icons";
import { Link } from "./link";

const Back = interfaceIcons.back;

const meta = preview.meta({
  title: "Design System/Components/Actions/Link",
  component: Link,
  tags: ["autodocs"],
  args: { children: "Journal of Feline Studies", href: "#" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "subtle"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    icon: { control: false },
    asChild: { table: { disable: true } },
  },
});

export const Default = meta.story();

export const Subtle = meta.story({ args: { variant: "subtle", children: "reviewer@example.edu" } });

export const BackLink = meta.story({
  args: { variant: "subtle", icon: <Back aria-hidden />, children: "Back to dashboard" },
});

export const External = meta.story({
  args: { external: true, size: "lg", className: "font-bold", children: "Check reference list" },
});
