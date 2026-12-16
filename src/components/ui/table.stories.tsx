import preview from "#.storybook/preview";

import { changeIcons } from "./icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

const { added: Added, removed: Removed } = changeIcons;

const meta = preview.meta({
  title: "Design System/Components/Layout and structure/Table",
  component: Table,
  tags: ["autodocs"],
  args: { label: "Authors" },
  subcomponents: { TableRow, TableCell },
});

const authors = [
  { name: "Imogen Vale", revision: "R0", email: "ivale@example.edu", from: "Northfield University", date: "30 December 2024" },
  { name: "Tomas Lindqvist", revision: "R1", email: "tlindqvist@example.edu", from: "Harbor Institute", date: "25 January 2025", change: "added" },
  { name: "Priya Nandakumar", revision: "R0", email: "pnandakumar@example.edu", from: "Northfield University", date: "30 December 2024" },
  { name: "Oscar Whitfield", revision: "R1", email: "owhitfield@example.edu", from: "Eastmoor College", date: "25 January 2025", change: "removed" },
];

/** Bold rows changed since the last revision. The icon says how. */
export const Authors = meta.story({
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <tr>
          <TableHead className="w-10"><span className="sr-only">Change</span></TableHead>
          <TableHead className="w-10"><span className="sr-only">Order</span></TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Revision</TableHead>
          <TableHead>Email address</TableHead>
          <TableHead>Affiliation</TableHead>
          <TableHead alignEnd>Date modified</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {authors.map((author, i) => (
          <TableRow key={author.name} changed={Boolean(author.change)}>
            <TableCell>
              {author.change === "added" && (
                <>
                  <Added aria-hidden />
                  <span className="sr-only">Added</span>
                </>
              )}
              {author.change === "removed" && (
                <>
                  <Removed aria-hidden className="text-alert-text" />
                  <span className="sr-only">Removed</span>
                </>
              )}
            </TableCell>
            <TableCell>{i + 1}.</TableCell>
            <TableCell>{author.name}</TableCell>
            <TableCell>{author.revision}</TableCell>
            <TableCell>{author.email}</TableCell>
            <TableCell>{author.from}</TableCell>
            <TableCell alignEnd>{author.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
});
