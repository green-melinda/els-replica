import preview from "#.storybook/preview";

import { Button } from "./button";
import { interfaceIcons } from "./icons";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

const Check = interfaceIcons.check;

const meta = preview.meta({
  title: "Design System/Components/Actions/Popover",
  component: PopoverContent,
  tags: ["autodocs"],
  args: { title: "Have you finished screening this submission?" },
  argTypes: { actions: { control: false } },
});

export const Confirm = meta.story({
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Complete screening</Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        {...args}
        actions={
          <>
            <PopoverClose asChild>
              <Button>
                <Check aria-hidden /> Confirm as complete
              </Button>
            </PopoverClose>
            <PopoverClose asChild>
              <Button variant="text">Keep screening</Button>
            </PopoverClose>
          </>
        }
      >
        You can still access this information for 30 days post-screening. If another signal occurs,
        it will be returned to the queue for further screening.
      </PopoverContent>
    </Popover>
  ),
});
