import * as React from "react";

import { me, submissions } from "./data";

/* What changes while someone uses the prototype. The browser remembers it, so
   it survives a reload and shows up in other tabs. */

export interface SavedNote {
  id: string;
  author: string;
  date: string;
  text: string;
  /** Set on the note that goes with a finished screening. */
  recommendation?: string;
  concerns?: { label: string; value: string }[];
}

export interface Screening {
  status: "needs" | "progress" | "complete";
  screener?: string;
  recommendation?: string;
  completed?: string;
  notes: SavedNote[];
}

type State = Record<string, Screening>;

const key = "els-prototype-1";

const finished = (
  screener: string,
  recommendation: string,
  completed: string,
  text: string,
): Screening => ({
  status: "complete",
  screener,
  recommendation,
  completed,
  notes: [{ id: "first", author: screener, date: completed, text, recommendation }],
});

function startingState(): State {
  const state: State = Object.fromEntries(
    submissions.map((s) => [s.id, { status: "needs", notes: [] } satisfies Screening]),
  );
  state["afs-d-24-02045"] = {
    status: "progress",
    screener: "Alex Rivera",
    notes: [
      {
        id: "first",
        author: "Alex Rivera",
        date: "2024-08-20T14:35:00Z",
        text: "I asked the editor for the first reviewer's full report. Waiting to hear back.",
      },
    ],
  };
  state["tem-d-24-01102"] = { status: "progress", screener: "Noor Haddad", notes: [] };
  state["lrc-d-24-02290"] = finished("Alex Rivera", "none", "2024-08-07T09:12:00Z", "The new author ran the second trial. The methods section says so, and the editor confirmed it.");
  state["bse-d-24-03877"] = finished("Noor Haddad", "editor", "2024-08-05T15:40:00Z", "The handling editor joined the author list in revision 2. Asked the journal to assign a different editor.");
  state["afs-d-24-01590"] = finished("Alex Rivera", "reject", "2024-08-01T11:05:00Z", "The handling editor is an author and didn't declare it. This is the third revision with the same problem.");
  return state;
}

function read(): State {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved) return { ...startingState(), ...(JSON.parse(saved) as State) };
  } catch {
    /* Storage is off or damaged. Start fresh. */
  }
  return startingState();
}

let state = read();
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* Storage is off. The prototype still works until the page reloads. */
  }
  listeners.forEach((listener) => listener());
}

function update(id: string, change: (current: Screening) => Screening) {
  set({ ...state, [id]: change(state[id]!) });
}

window.addEventListener("storage", (event) => {
  if (event.key !== key && event.key !== null) return;
  state = read();
  listeners.forEach((listener) => listener());
});

const newNote = (text: string): SavedNote => ({
  id: crypto.randomUUID(),
  author: me,
  date: new Date().toISOString(),
  text,
});

export const actions = {
  start: (id: string) => update(id, (s) => ({ ...s, status: "progress", screener: me })),
  unassign: (id: string) => update(id, (s) => ({ ...s, status: "needs", screener: undefined })),
  addNote: (id: string, text: string) =>
    update(id, (s) => ({ ...s, notes: [newNote(text), ...s.notes] })),
  complete: (
    id: string,
    recommendation: string,
    rationale: string,
    concerns: { label: string; value: string }[],
  ) =>
    update(id, (s) => {
      const note = { ...newNote(rationale), recommendation, concerns };
      return {
        ...s,
        status: "complete",
        screener: me,
        recommendation,
        completed: note.date,
        notes: [note, ...s.notes],
      };
    }),
  reset: () => set(startingState()),
};

export function useScreenings() {
  return React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );
}
