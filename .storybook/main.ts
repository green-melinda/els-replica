import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  features: { sidebarOnboardingChecklist: false },
  storySorts: [
    {
      order: [
        "Start Here",
        ["Overview", "How to browse", "Architecture"],
        "Design System",
        [
          "Foundations",
          [
            "Overview",
            "Palette",
            "Colors",
            "Typography",
            "Icons",
            "Logos",
            "Spacing",
            "Border radius",
            "Elevation",
            "Breakpoints",
            "Motion",
          ],
          "Components",
          [
            "Overview",
            "Actions",
            "Navigation",
            "Forms",
            "Feedback and status",
            "Layout and structure",
            "People and notes",
          ],
          "App Chrome",
          ["Overview", "App shell", "App header", "Page header", "App footer"],
        ],
        "App Screens",
      ],
    },
  ],
});
