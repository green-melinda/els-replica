import preview from "#.storybook/preview";

import { Accordion, AccordionItem } from "./accordion";
import { PersonCard } from "./person-card";

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Accordion",
  component: AccordionItem,
  tags: ["autodocs"],
  args: { title: "Revision 1 (R1)", value: "r1" },
});

export const Revisions = meta.story({
  render: (args) => (
    <Accordion type="multiple" defaultValue={["r1"]}>
      <AccordionItem {...args}>
        <div className="grid gap-8 pl-4 md:grid-cols-3">
          <PersonCard role="Reviewer 1" decision="In progress" inProgress name="Robin Castellan" />
          <PersonCard role="Reviewer 2" decision="Accept with minor revision" name="Priya Nandakumar" />
        </div>
      </AccordionItem>
      <AccordionItem title="Revision 0 (R0)" value="r0">
        <div className="pl-4">
          <PersonCard role="Reviewer 1" decision="Reject" name="Tomas Lindqvist" />
        </div>
      </AccordionItem>
    </Accordion>
  ),
});
