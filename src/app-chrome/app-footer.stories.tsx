import preview from "#.storybook/preview";

import { AppFooter } from "./app-footer";
import { LogoPlaceholder } from "./parts";

const meta = preview.meta({
  title: "Design System/App Chrome/App footer",
  component: AppFooter,
  tags: ["autodocs"],
  args: {
    logo: <LogoPlaceholder />,
    links: [
      { label: "Terms and conditions", href: "#" },
      { label: "Privacy policy", href: "#" },
    ],
    legal: "Copyright line goes here.",
  },
  argTypes: { logo: { control: false } },
});

export const Default = meta.story();
