import preview from "#.storybook/preview";

import { KeyValueList } from "./key-value-list";
import { Link } from "./link";

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Key value list",
  component: KeyValueList,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "Manuscript ID", value: "AFS-D-24-01778" },
      { label: "Journal", value: <Link size="lg" href="#"><em>Annals of Feline Studies</em></Link> },
      { label: "Article type", value: "Original research article" },
    ],
  },
  argTypes: { items: { control: false }, size: { control: "inline-radio", options: ["sm", "lg"] } },
});

export const SubmissionPage = meta.story();

export const Small = meta.story({
  args: {
    size: "sm",
    items: [
      { label: "Revision", value: "R1" },
      { label: "Last modified", value: "21 August 2024" },
    ],
  },
});
