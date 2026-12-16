import preview from "#.storybook/preview";

import { Tab, Tabs, TabsContent, TabsList } from "./tabs";

const meta = preview.meta({
  title: "Design System/Components/Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: { defaultValue: "r2" },
  subcomponents: { Tab, TabsList },
});

export const Revisions = meta.story({
  render: (args) => (
    <Tabs {...args}>
      <TabsList label="Revisions">
        <Tab value="r2" count={29}>R2</Tab>
        <Tab value="r1" count={20}>R1</Tab>
        <Tab value="r0" count={18}>R0</Tab>
      </TabsList>
      <TabsContent value="r2" className="py-4">29 citations in revision 2.</TabsContent>
      <TabsContent value="r1" className="py-4">20 citations in revision 1.</TabsContent>
      <TabsContent value="r0" className="py-4">18 citations in the first version.</TabsContent>
    </Tabs>
  ),
});
