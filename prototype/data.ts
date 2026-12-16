/* Everything here is made up: the people, papers, journals and numbers. */

export const me = "Sam Okafor";

export type Issue = "authorship" | "editor-author" | "cite-reviewer" | "cite-editor";

export interface Person {
  name: string;
  email: string;
  affiliation: string;
}

export interface Review {
  revision: number;
  person: Person;
  decision: string;
}

export interface Author extends Person {
  revision: number;
  change?: "added" | "removed";
  date: string;
}

export interface Reference {
  title: string;
  source: string;
  published: string;
  authors: string[];
  addedIn: number;
}

export interface Submission {
  id: string;
  manuscriptId: string;
  title: string;
  journal: string;
  articleType: string;
  revision: number;
  submitted: string;
  modified: string;
  issues: Issue[];
  editor: Person;
  reviews: Review[];
  /** A reviewer who finished much faster than usual. */
  quickReviewer?: string;
  authors: Author[];
  references: Reference[];
}

const places = [
  "Northfield University",
  "Harbor Institute",
  "Eastmoor College",
  "Lakeside Polytechnic",
  "University of Saltmarsh",
];

const person = (name: string, place: number): Person => {
  const words = name.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").split(" ");
  return {
    name,
    email: `${words[0]![0]}${words.at(-1)}@example.edu`,
    affiliation: places[place % places.length]!,
  };
};

const people = [
  "Imogen Vale", "Tomas Lindqvist", "Priya Nandakumar", "Oscar Whitfield", "Robin Castellan",
  "Leila Farouk", "Henrik Solberg", "Marisol Quintero", "Dae Hyun Seo", "Beatrix Holloway",
  "Kwame Asante", "Yuki Tanabe", "Clara Whitcombe", "Ravi Deshmukh", "Anneke Visser",
  "Mateo Barrios", "Sorcha Brennan", "Ilya Petrenko", "Nadia Benhaddou", "Felix Oduya",
].map(person);

const papers: [title: string, source: string, published: string][] = [
  ["Why cats prefer the box the gift came in", "Annals of Feline Studies", "Volume 11, February 2023"],
  ["Steam, sugar and crust: a model of oven spring", "Bread Science and Engineering", "Volume 6, Issue 1, 2022"],
  ["Structural failure in tall sandwiches", "Journal of Sandwich Structure", "Volume 8, November 2020"],
  ["Low-gravity farming and the price of water", "Lunar Resource Currents", "Volume 6, Issue 10, December 2022"],
  ["Counting limpets: a comparison of three survey methods", "Tidepool Ecology Methods", "Volume 20, Issue 2, 2022"],
  ["Shape memory in cumulus clouds", "Cloud Pattern Bulletin", "Volume 4, April 2022"],
  ["Sunlight patches and nap length in indoor cats", "Annals of Feline Studies", "Volume 9, Issue 10, October 2021"],
  ["Wild yeast diversity in home kitchens", "Bread Science and Engineering", "Volume 5, Issue 7, July 2020"],
  ["Friction between lettuce and tomato under load", "Journal of Sandwich Structure", "Volume 7, Issue 3, 2019"],
  ["Ice mapping at the lunar south pole", "Lunar Resource Currents", "Volume 5, Issue 4, June 2019"],
  ["Hermit crab housing chains", "Tidepool Ecology Methods", "Volume 18, Issue 4, June 2019"],
  ["Predicting fog from rooftop photographs", "Cloud Pattern Bulletin", "Volume 3, May 2021"],
  ["Keyboard warmth and where cats sit", "Annals of Feline Studies", "Volume 10, March 2022"],
  ["Hydration and crumb in rye loaves", "Bread Science and Engineering", "Volume 6, Issue 9, 2022"],
  ["Who gets the bigger half? Fairness in shared lunches", "Journal of Sandwich Structure", "Volume 9, January 2022"],
  ["Dust control for long-stay habitats", "Lunar Resource Currents", "Volume 7, Issue 3, 2022"],
  ["Anemone color change over a tide cycle", "Tidepool Ecology Methods", "Volume 21, Issue 1, 2023"],
  ["Naming clouds: agreement between amateur observers", "Cloud Pattern Bulletin", "Volume 2, August 2019"],
  ["Purring frequency and owner stress", "Annals of Feline Studies", "Volume 8, Issue 5, 2020"],
  ["Salt timing in long ferments", "Bread Science and Engineering", "Volume 4, Issue 2, 2019"],
  ["Toothpicks as load-bearing members", "Journal of Sandwich Structure", "Volume 6, December 2018"],
  ["Shared kitchens in closed habitats", "Lunar Resource Currents", "Volume 8, Issue 1, 2023"],
  ["Barnacle settlement on rough and smooth rock", "Tidepool Ecology Methods", "Volume 19, Issue 6, 2021"],
  ["Contrails and morning haze", "Cloud Pattern Bulletin", "Volume 5, Issue 2, 2023"],
];

/** The same numbers every time, so the prototype doesn't change between visits. */
function random(seed: number) {
  let n = seed * 7919 + 17;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}

function referencesFor(seed: number, revision: number, benefits: string[], involved: string[]): Reference[] {
  const next = random(seed);
  const order = papers
    .map((paper) => ({ paper, rank: next() }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ paper }) => paper);
  const writers = people.map((p) => p.name).filter((name) => !involved.includes(name));
  const count = Math.min(order.length, 12 + revision * 4);
  return order
    .slice(0, count)
    .map(([title, source, published], i) => {
      const addedIn = i < 12 ? 0 : Math.floor((i - 12) / 4) + 1;
      const authors = [...new Set([0, 1, 2].map(() => writers[Math.floor(next() * writers.length)]!))];
      /* Two early papers, then most of the new ones, belong to the person who benefits. */
      const helps = addedIn === 0 ? i < 2 * benefits.length : i % 4 !== 3;
      if (benefits.length > 0 && helps) authors.push(benefits[i % benefits.length]!);
      return { title, source, published, authors, addedIn, rank: next() };
    })
    .sort((a, b) => a.rank - b.rank)
    .map(({ rank: _rank, ...reference }) => reference);
}

type Row = [
  manuscriptId: string,
  title: string,
  journal: string,
  articleType: string,
  revision: number,
  submitted: string,
  modified: string,
  issues: Issue[],
];

const rows: Row[] = [
  ["BSE-D-24-03321", "Crust formation in slow-proofed sourdough: a thermal imaging approach", "Bread Science and Engineering", "Review article", 1, "2024-05-02", "2024-08-21", ["authorship"]],
  ["AFS-D-24-01778", "Box size and cat occupancy: a field study of 400 cardboard containers", "Annals of Feline Studies", "Original research article", 2, "2024-03-11", "2024-08-18", ["authorship", "editor-author", "cite-reviewer"]],
  ["JSS-D-24-00412", "Load limits of open-faced sandwiches under uneven toppings", "Journal of Sandwich Structure", "Research paper", 2, "2024-04-19", "2024-08-15", ["cite-reviewer"]],
  ["LRC-D-24-02290", "Sharing water fairly in a twelve-person habitat", "Lunar Resource Currents", "Original research article", 3, "2024-01-30", "2024-08-06", ["authorship"]],
  ["TEM-D-24-00956", "Counting what hides: limpet surveys at night", "Tidepool Ecology Methods", "Original research article", 1, "2024-06-03", "2024-08-09", ["cite-editor"]],
  ["CPB-D-24-00187", "Can neural networks tell a cirrus from a smudge?", "Cloud Pattern Bulletin", "Research paper", 1, "2024-05-27", "2024-08-12", ["authorship", "cite-editor"]],
  ["AFS-D-24-02045", "Do cats recognize their own names in a second language?", "Annals of Feline Studies", "Original research article", 1, "2024-06-14", "2024-08-20", ["cite-reviewer"]],
  ["BSE-D-24-03877", "Flour protein and tear strength in hand-stretched dough", "Bread Science and Engineering", "Original research article", 2, "2024-02-21", "2024-08-02", ["editor-author"]],
  ["JSS-D-24-00538", "A taxonomy of wraps, rolls and folded breads", "Journal of Sandwich Structure", "Review article", 1, "2024-06-08", "2024-08-14", ["authorship"]],
  ["LRC-D-24-02411", "Sleep quality under a fourteen-day sun", "Lunar Resource Currents", "Original research article", 2, "2024-03-25", "2024-08-11", ["cite-reviewer", "cite-editor"]],
  ["TEM-D-24-01102", "Using kelp photographs to estimate wave height", "Tidepool Ecology Methods", "Research paper", 1, "2024-06-20", "2024-08-19", ["authorship"]],
  ["AFS-D-24-01590", "Counter surfing: height, risk and reward in the domestic cat", "Annals of Feline Studies", "Review article", 3, "2023-12-12", "2024-07-30", ["editor-author"]],
  ["CPB-D-24-00233", "Morning fog and bakery chimneys: an unlikely link", "Cloud Pattern Bulletin", "Original research article", 2, "2024-04-04", "2024-08-07", ["cite-reviewer"]],
  ["BSE-D-24-04015", "How long is too long? Over-proofing in warm kitchens", "Bread Science and Engineering", "Research paper", 1, "2024-07-01", "2024-08-22", ["authorship"]],
];

const decisions = ["Accept with major revision", "Reject", "Accept with minor revision", "Accept with no revision"];

function build(row: Row, index: number): Submission {
  const [manuscriptId, title, journal, articleType, revision, submitted, modified, issues] = row;
  const pick = (offset: number) => people[(index * 3 + offset) % people.length]!;
  const editor = pick(0);
  const reviewers = [pick(1), pick(2), pick(3)];

  const reviews = Array.from({ length: revision + 1 }, (_, r) =>
    reviewers.slice(0, r === 0 ? 3 : 2).map((p, i) => ({
      revision: r,
      person: p,
      decision: r === revision ? "In progress" : decisions[(index + i + r) % decisions.length]!,
    })),
  ).flat();

  const authors: Author[] = [5, 6, 7, 8, 9].map((offset) => ({
    ...pick(offset),
    revision: 0,
    date: submitted,
  }));
  if (issues.includes("authorship")) {
    authors.splice(2, 0, { ...pick(10), revision, date: modified, change: "added" });
    authors[authors.length - 1] = { ...authors.at(-1)!, revision, date: modified, change: "removed" };
  }
  if (issues.includes("editor-author")) authors.splice(1, 0, { ...editor, revision, date: modified });

  const benefits = [
    ...(issues.includes("cite-reviewer") ? [reviewers[0]!.name] : []),
    ...(issues.includes("cite-editor") ? [editor.name] : []),
  ];

  return {
    id: manuscriptId.toLowerCase(),
    manuscriptId,
    title,
    journal,
    articleType,
    revision,
    submitted,
    modified,
    issues,
    editor,
    reviews,
    quickReviewer: issues.includes("cite-reviewer") ? reviewers[0]!.name : undefined,
    authors,
    references: referencesFor(index + 1, revision, benefits, [
      editor.name,
      ...reviewers.map((p) => p.name),
      ...authors.map((a) => a.name),
    ]),
  };
}

export const submissions = rows.map(build);

export const findSubmission = (id: string) => submissions.find((s) => s.id === id);

/** The choices and wording come from the March 2025 screens in Figma. */
export const recommendations = [
  { value: "reject", label: "Reject submission", tone: "error" },
  { value: "none", label: "No action needed", tone: "success" },
  { value: "instructions", label: "Instructions sent to author / reviewer", tone: "success" },
  { value: "editor", label: "Recommendation sent to editor", tone: "success" },
  { value: "corrected", label: "Corrective action taken", tone: "success" },
] as const;

const citationConcerns = [
  "Minor concerns",
  "Major concerns",
  "Exceeds threshold for retraction",
  "False flag",
];

const authorConcerns = [
  "Minor concerns",
  "Major concerns",
  "Request complete",
  "Request incomplete",
  "Other concerns identified",
  "Exceeds threshold for rejection",
  "False flag",
];

export const issueInfo = {
  authorship: { label: "Authorship changes", icon: "authors", concerns: authorConcerns },
  "editor-author": { label: "Editor is author", icon: "editors", concerns: authorConcerns },
  "cite-reviewer": { label: "Citations to reviewer", icon: "reviewers", concerns: citationConcerns },
  "cite-editor": { label: "Citations to editor", icon: "editors", concerns: citationConcerns },
} as const satisfies Record<Issue, { label: string; icon: string; concerns: string[] }>;

/** Which icon a submission gets on the dashboard. */
export const signalFor = (s: Submission) =>
  s.issues.length > 1 ? "multiple" : issueInfo[s.issues[0]!].icon;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );

export function formatTime(iso: string) {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(date);
  return `${day} at ${time}`;
}
