import preview from "#.storybook/preview";

import { FilterGroup } from "./filter-group";
import { signalIcons } from "./icons";

const { authors: Authors, reviewers: Reviewers, multiple: Multiple } = signalIcons;

const meta = preview.meta({
  title: "Design System/Components/Forms/Filter group",
  component: FilterGroup,
  tags: ["autodocs"],
  args: {
    title: "Status",
    options: [
      { value: "needs", label: "Needs review", count: 8 },
      { value: "progress", label: "In progress", count: 2 },
      { value: "complete", label: "Screening complete", count: 4 },
    ],
  },
  decorators: [(Story) => <div className="w-63">{Story()}</div>],
});

export const Default = meta.story();

export const WithSelection = meta.story({ args: { defaultValue: ["needs"] } });

export const Signals = meta.story({
  args: {
    title: "Signals",
    options: [
      { value: "authors", label: "Authors", count: 1, icon: <Authors aria-hidden /> },
      { value: "reviewers", label: "Reviewers", count: 3, icon: <Reviewers aria-hidden /> },
      { value: "multiple", label: "Multiple or resurfaced", count: 2, icon: <Multiple aria-hidden /> },
    ],
  },
});

export const WithSearch = meta.story({
  args: {
    title: "Journals",
    searchLabel: "Search journals",
    limit: 4,
    options: [
      { value: "afs", label: "Annals of Feline Studies", count: 121 },
      { value: "bse", label: "Bread Science and Engineering", count: 104 },
      { value: "cpb", label: "Cloud Pattern Bulletin", count: 28 },
      { value: "jss", label: "Journal of Sandwich Structure", count: 533 },
      { value: "lrc", label: "Lunar Resource Currents", count: 5 },
      { value: "tem", label: "Tidepool Ecology Methods", count: 12 },
    ],
  },
});
