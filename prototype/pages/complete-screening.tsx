import * as React from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { interfaceIcons } from "@/components/ui/icons";
import { Select } from "@/components/ui/select";
import { TextArea } from "@/components/ui/text-area";

import { issueInfo, recommendations, type Issue, type Submission } from "../data";
import { actions } from "../store";

const limit = 500;
const Check = interfaceIcons.check;

/* The rules come from the notes in Figma. The recommendation and the rationale
   are required, and the button stays off until both are filled in. An answer
   for each signal is optional. Closing the dialog saves nothing. */

export function CompleteScreening({
  submission,
  onComplete,
}: {
  submission: Submission;
  onComplete: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const done = React.useRef(false);
  const [recommendation, setRecommendation] = React.useState("");
  const [concerns, setConcerns] = React.useState<Partial<Record<Issue, string>>>({});
  const [rationale, setRationale] = React.useState("");

  const ready = recommendation !== "" && rationale.trim() !== "" && rationale.length <= limit;

  const change = (next: boolean) => {
    if (next) {
      setRecommendation("");
      setConcerns({});
      setRationale("");
    }
    setOpen(next);
  };

  const finish = () => {
    done.current = true;
    actions.complete(
      submission.id,
      recommendation,
      rationale.trim(),
      submission.issues.flatMap((issue) =>
        concerns[issue] ? [{ label: issueInfo[issue].label, value: concerns[issue] }] : [],
      ),
    );
    onComplete();
  };

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogTrigger asChild>
        <Button>
          <Check aria-hidden /> Complete screening
        </Button>
      </DialogTrigger>
      <DialogContent
        title="Have you finished screening this submission?"
        description="You can still access this information for 30 days post-screening."
        onCloseAutoFocus={(event) => {
          /* The button that opened this is gone now, so the page takes focus. */
          if (done.current) event.preventDefault();
        }}
        footer={
          <>
            <DialogClose asChild>
              <Button variant="text">Continue screening</Button>
            </DialogClose>
            <Button disabled={!ready} onClick={finish}>
              <Check aria-hidden /> Mark as complete
            </Button>
          </>
        }
      >
        <div className="grid gap-4">
          <p className="text-muted-foreground">
            Choose a recommendation and give your rationale to mark this as complete.
          </p>
          <Select
            label="Recommendation"
            required
            options={recommendations.map(({ value, label }) => ({ value, label }))}
            value={recommendation}
            onValueChange={setRecommendation}
          />
          {submission.issues.length > 1 && (
            <div className="grid justify-items-end gap-2">
              {submission.issues.map((issue) => (
                <Select
                  key={issue}
                  labelPosition="beside"
                  size="sm"
                  label={`${issueInfo[issue].label} (optional)`}
                  options={issueInfo[issue].concerns.map((c) => ({ value: c, label: c }))}
                  value={concerns[issue] ?? ""}
                  onValueChange={(value) => setConcerns((c) => ({ ...c, [issue]: value }))}
                />
              ))}
            </div>
          )}
          <TextArea
            label="Rationale for recommendation"
            required
            helper={`Notes may not exceed ${limit} characters.`}
            limit={limit}
            value={rationale}
            onChange={(event) => setRationale(event.target.value)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
