/* Every component, grouped by the job it does. The components overview page
   reads this list, so add new components here. */

export interface Category {
  name: string;
  job: string;
  items: string[];
}

export const componentsRoot = "Design System/Components";
export const chromeRoot = "Design System/App Chrome";

export const categories: Category[] = [
  {
    name: "Actions",
    job: "Start something, or open something on top of the page.",
    items: ["Button", "Icon button", "Link", "Dialog", "Popover", "Side panel"],
  },
  {
    name: "Navigation",
    job: "Find things and move between views.",
    items: ["Tabs", "Search field", "Load more"],
  },
  {
    name: "Forms",
    job: "Collect a choice or some text.",
    items: ["Checkbox", "Select", "Text area", "Filter group"],
  },
  {
    name: "Feedback and status",
    job: "Say where something stands or what went wrong.",
    items: ["Status badge", "Count", "Alert", "Skeleton", "Page message"],
  },
  {
    name: "Layout and structure",
    job: "Group and line up what's on the page.",
    items: [
      "Submission card",
      "Section header",
      "Key value list",
      "Accordion",
      "Table",
      "Person card",
      "Citation",
      "Metric",
    ],
  },
  {
    name: "People and notes",
    job: "Show who did what, and what they said.",
    items: ["Avatar", "Note"],
  },
];

export const chrome = ["App shell", "App header", "Page header", "App footer"];

export const componentCount = categories.reduce((sum, c) => sum + c.items.length, 0);
