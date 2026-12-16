import preview from "#.storybook/preview";

import { Button } from "./button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./dialog";
import { interfaceIcons } from "./icons";
import { Select } from "./select";
import { TextArea } from "./text-area";

const Check = interfaceIcons.check;

const meta = preview.meta({
  title: "Design System/Components/Actions/Dialog",
  component: DialogContent,
  tags: ["autodocs"],
  args: { title: "Return this submission to the queue?" },
  argTypes: { footer: { control: false } },
});

const actions = ["No action needed", "Send back to author", "Recommend rejection"].map((label) => ({
  value: label,
  label,
}));

export const Default = meta.story({
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Return to queue</Button>
      </DialogTrigger>
      <DialogContent
        {...args}
        description="Another screener can pick it up. Your notes stay with it."
        footer={
          <>
            <DialogClose asChild>
              <Button variant="text">Keep screening</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Return to queue</Button>
            </DialogClose>
          </>
        }
      />
    </Dialog>
  ),
});

/** From the March 2025 screens. Each signal gets its own decision, then one overall recommendation. */
export const CompleteScreening = meta.story({
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Check aria-hidden /> Complete screening
        </Button>
      </DialogTrigger>
      <DialogContent
        title="Have you finished screening this submission?"
        description="You can still access this information for 30 days post-screening."
        footer={
          <>
            <DialogClose asChild>
              <Button variant="text">Continue screening</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>
                <Check aria-hidden /> Mark as complete
              </Button>
            </DialogClose>
          </>
        }
      >
        <div className="grid gap-4">
          <Select label="Recommendation" options={actions} />
          <div className="grid justify-items-end gap-2">
            <Select labelPosition="beside" size="sm" label="Authorship changes" options={actions} />
            <Select labelPosition="beside" size="sm" label="Editor is author" options={actions} />
            <Select labelPosition="beside" size="sm" label="Citations to reviewer" options={actions} />
          </div>
          <TextArea
            label="Rationale for recommendation"
            helper="Notes may not exceed 500 characters."
            limit={500}
          />
        </div>
      </DialogContent>
    </Dialog>
  ),
});
