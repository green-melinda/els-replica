import * as React from "react";

import { cn } from "@/lib/utils";

import { Avatar } from "./avatar";
import { Button } from "./button";
import { interfaceIcons } from "./icons";
import { TextArea } from "./text-area";

export interface NoteProps extends React.ComponentProps<"article"> {
  /** Who wrote it. */
  author: string;
  /** The date and time, with the time zone. */
  date: string;
  /**
   * The screener's recommended action, as a StatusBadge. A note with a decision
   * gets a panel behind it, so it stands out from general comments.
   */
  decision?: React.ReactNode;
}

/** A note on a submission. Notes go newest first. */
export function Note({ className, author, date, decision, children, ...props }: NoteProps) {
  if (decision) {
    return (
      <article className={cn("bg-panel p-6 text-base", className)} {...props}>
        <div className="flex flex-wrap justify-between gap-2">
          <h3 className="text-lg font-bold">{author}</h3>
          {decision}
        </div>
        <p>{date}</p>
        <div className="mt-4">{children}</div>
      </article>
    );
  }
  return (
    <article className={cn("flex gap-4 text-base", className)} {...props}>
      <Avatar name={author} />
      <div className="flex-1">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h3 className="text-lg font-bold">{author}</h3>
          <p className="text-muted-foreground">{date}</p>
        </div>
        <div className="mt-1">{children}</div>
      </div>
    </article>
  );
}

export interface NoteFormProps extends Omit<React.ComponentProps<"form">, "onSubmit"> {
  /** The person writing. */
  author: string;
  /** Characters allowed. The screens use 250. */
  limit?: number;
  /** Runs with the note's text. */
  onAdd?: (text: string) => void;
}

/** Where someone adds a note. The buttons turn on once there's text to save. */
export function NoteForm({ className, author, limit = 250, onAdd, ...props }: NoteFormProps) {
  const [text, setText] = React.useState("");
  const Plus = interfaceIcons.plus;
  const empty = text.trim() === "";
  return (
    <form
      className={cn("flex gap-4 text-base", className)}
      onSubmit={(event) => {
        event.preventDefault();
        onAdd?.(text.trim());
        setText("");
      }}
      {...props}
    >
      <Avatar name={author} />
      <div className="flex-1">
        <p className="text-lg font-bold">{author}</p>
        <TextArea
          className="mt-1"
          label="Note"
          helper={`Notes may not exceed ${limit} characters.`}
          limit={limit}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="mt-4 flex gap-4">
          <Button type="submit" disabled={empty || text.length > limit}>
            <Plus aria-hidden /> Add note
          </Button>
          <Button variant="text" disabled={empty} onClick={() => setText("")}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
