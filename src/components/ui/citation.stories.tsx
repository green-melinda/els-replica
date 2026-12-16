import preview from "#.storybook/preview";

import { Citation } from "./citation";

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Citation",
  component: Citation,
  tags: ["autodocs"],
  args: {
    number: 12,
    title: "Box size and cat occupancy: a field study of 400 cardboard containers",
    href: "#",
    source: "Annals of Feline Studies",
    published: "Volume 11, February 2025",
    authors: ["Imogen Vale", "Oscar Whitfield", "Priya Nandakumar"],
  },
});

export const Default = meta.story();

/** Added in revision 2, and one of its authors reviewed this submission. */
export const AddedInRevision = meta.story({
  args: { number: 13, addedIn: "R2", authors: ["Imogen Vale", "Robin Castellan"], highlight: ["Robin Castellan"] },
});
