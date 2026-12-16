import preview from "#.storybook/preview";

import { signalIcons } from "./icons";
import { Note, NoteForm } from "./note";
import { StatusBadge } from "./status-badge";

const Authors = signalIcons.authors;

const meta = preview.meta({
  title: "Design System/Components/People and notes/Note",
  component: Note,
  tags: ["autodocs"],
  args: {
    author: "Alex Rivera",
    date: "2 September 2024 at 3:35 EST",
    children: "The new author shares an address with reviewer 2. I asked the editor to confirm.",
  },
  argTypes: { decision: { control: false }, children: { control: "text" } },
  subcomponents: { NoteForm },
});

export const Default = meta.story();

export const WithDecision = meta.story({
  args: {
    decision: <StatusBadge tone="error" icon={<Authors aria-hidden />}>Reject submission</StatusBadge>,
  },
});

/** Type something to turn the buttons on. */
export const AddANote = meta.story({ render: () => <NoteForm author="Alex Rivera" /> });
