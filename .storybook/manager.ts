import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Els replica",
    colorPrimary: "#006aa3",
    colorSecondary: "#006aa3",
  }),
});
