import preview from "#.storybook/preview";

import { AppHeader } from "./app-header";
import { LogoPlaceholder } from "./parts";

const meta = preview.meta({
  title: "Design System/App Chrome/App header",
  component: AppHeader,
  tags: ["autodocs"],
  args: { appName: "Check Integrity", href: "#", logo: <LogoPlaceholder /> },
  argTypes: { logo: { control: false } },
});

export const Default = meta.story();

export const WithoutLogo = meta.story({ args: { logo: undefined } });
