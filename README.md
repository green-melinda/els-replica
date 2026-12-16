# Els replica

A design system and working prototype for Check Integrity, a tool that helps research integrity staff screen journal submissions. I rebuilt both in code from Figma screens.

| | Live version |
| --- | --- |
| **Prototype** | [green-melinda.github.io/els-replica](https://green-melinda.github.io/els-replica/) |
| **Storybook** | [green-melinda.github.io/els-replica/storybook](https://green-melinda.github.io/els-replica/storybook/) |

[![The prototype's dashboard: search and filters on the left, a list of submissions on the right](docs/prototype-dashboard.png)](https://green-melinda.github.io/els-replica/)

This is an independent study. Elsevier didn't make it and doesn't endorse it. The repo has no Elsevier logos or fonts, and the people, papers and journals are made up.

## Contents

- [The prototype](#the-prototype)
- [The design system](#the-design-system)
- [Run it locally](#run-it-locally)
- [Where things live](#where-things-live)
- [Change or add something](#change-or-add-something)
- [How it gets published](#how-it-gets-published)
- [Accessibility](#accessibility)
- [Known gaps](#known-gaps)

## The prototype

A screener looks through submissions that the system has flagged, checks the evidence, and records a recommendation. The flags are authorship changes, an editor who is also an author, and citations that favor a reviewer or an editor.

### Try the main flow

1. Open the [prototype](https://green-melinda.github.io/els-replica/) and filter by "Multiple or resurfaced".
2. Open "Box size and cat occupancy".
3. Select **Start screening**. You can now add notes and open the reviewer details.
4. Select **Check reference list** to see which citations went up between revisions.
5. Go back and select **Complete screening**. The "Mark as complete" button stays off until you give both a recommendation and a rationale.
6. Return to the dashboard. Your filters are still on, and the submission's status has changed.

### Screens

| Screen | What you can do |
| --- | --- |
| [Dashboard](https://green-melinda.github.io/els-replica/) | Search, filter, sort and load more submissions |
| [Submission](https://green-melinda.github.io/els-replica/submissions/afs-d-24-01778) | Read the evidence, start screening, add notes, complete screening |
| [Reference list](https://green-melinda.github.io/els-replica/submissions/afs-d-24-01778/references) | Compare citations by revision and filter by author |
| [Page not found](https://green-melinda.github.io/els-replica/missing) | See what a broken link looks like |
| [System error](https://green-melinda.github.io/els-replica/error) | See what a failure looks like |

Your changes stay in your own browser. Nothing goes to a server. To clear them, select **Start the prototype over** in the footer.

## The design system

Storybook documents every part, with live examples and a list of settings. Start with the [overview](https://green-melinda.github.io/els-replica/storybook/?path=/docs/start-here-overview--docs), or read [how to browse](https://green-melinda.github.io/els-replica/storybook/?path=/docs/start-here-how-to-browse--docs).

### Foundations

| Page | What it covers |
| --- | --- |
| [Palette](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-palette--docs) | Seven color families, light to dark |
| [Colors](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-colors--docs) | A job for each color: surfaces, text, actions, lines and status |
| [Typography](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-typography--docs) | Noto Sans in seven sizes and two weights |
| [Icons](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-icons--docs) | One icon per meaning |
| [Logos](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-logos--docs) | Where a logo goes, and why there isn't one |
| [Spacing](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-spacing--docs) | Eight steps on a 4px grid |
| [Border radius](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-border-radius--docs) | Square controls, 4px cards, round counts |
| [Elevation](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-elevation--docs) | Two shadows, for menus and dialogs |
| [Breakpoints](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-breakpoints--docs) | Four widths where the layout can change |
| [Motion](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-motion--docs) | Two speeds and one curve |

The color families and screen sizes come from [Graphene's public Storybook](https://graphene.elsevier.com/storybook/), because the Figma screens use that system. The [Foundations overview](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-foundations-overview--docs) lists each place this system differs from Figma, and why.

### Components

| Group | Job | Components |
| --- | --- | --- |
| Actions | Start something, or open something on top of the page. | [Button](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-button--docs), [Icon button](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-icon-button--docs), [Link](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-link--docs), [Dialog](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-dialog--docs), [Popover](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-popover--docs), [Side panel](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-actions-side-panel--docs) |
| Navigation | Find things and move between views. | [Tabs](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-navigation-tabs--docs), [Search field](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-navigation-search-field--docs), [Load more](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-navigation-load-more--docs) |
| Forms | Collect a choice or some text. | [Checkbox](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-forms-checkbox--docs), [Select](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-forms-select--docs), [Text area](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-forms-text-area--docs), [Filter group](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-forms-filter-group--docs) |
| Feedback and status | Say where something stands or what went wrong. | [Status badge](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-feedback-and-status-status-badge--docs), [Count](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-feedback-and-status-count--docs), [Alert](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-feedback-and-status-alert--docs), [Skeleton](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-feedback-and-status-skeleton--docs), [Page message](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-feedback-and-status-page-message--docs) |
| Layout and structure | Group and line up what's on the page. | [Submission card](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-submission-card--docs), [Section header](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-section-header--docs), [Key value list](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-key-value-list--docs), [Accordion](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-accordion--docs), [Table](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-table--docs), [Person card](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-person-card--docs), [Citation](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-citation--docs), [Metric](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-layout-and-structure-metric--docs) |
| People and notes | Show who did what, and what they said. | [Avatar](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-people-and-notes-avatar--docs), [Note](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-components-people-and-notes-note--docs) |

### App chrome

| Part | What it is |
| --- | --- |
| [App shell](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-app-chrome-app-shell--docs) | The frame around every page |
| [App header](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-app-chrome-app-header--docs) | The bar at the top, with the app name |
| [Page header](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-app-chrome-page-header--docs) | The title area of a page |
| [App footer](https://green-melinda.github.io/els-replica/storybook/?path=/docs/design-system-app-chrome-app-footer--docs) | Links and legal text at the bottom |

## Run it locally

You need [Node 22](https://nodejs.org/).

```sh
git clone https://github.com/green-melinda/els-replica.git
cd els-replica
npm install
```

| Command | What it does |
| --- | --- |
| `npm run prototype` | Opens the prototype at http://localhost:6008 |
| `npm run storybook` | Opens Storybook at http://localhost:6007 |
| `npm run typecheck` | Checks the code for type errors |
| `npm run build-prototype` | Builds the prototype into `prototype/dist` |
| `npm run build-storybook` | Builds Storybook into `storybook-static` |

## Where things live

```
src/
  styles/tokens.css    Every color, size, shadow and speed
  components/ui/       Components, each with a story file next to it
  app-chrome/          Header, footer and page frame
  foundations/         Storybook pages for color, type, spacing and so on
  docs/                Storybook's start pages and the component list
prototype/
  pages/               One file per screen, dialog or panel
  data.ts              The made-up submissions, people and papers
  store.ts             What changes as you use it, saved in the browser
  router.ts            Moves between pages
.storybook/            Storybook settings and sidebar order
.github/workflows/     Publishes to GitHub Pages
```

| Tool | Job |
| --- | --- |
| React | Draws the components |
| Radix | Handles keyboard control and focus for dialogs, selects and tabs |
| Tailwind | Styles components using the tokens |
| Vite | Builds the code and reloads the page as you edit |
| Storybook | Shows and documents the components |

## Change or add something

Colors reach a component in three steps:

1. The palette holds raw values, like `--petrol-800`.
2. A role gives a value a job, like `--primary`.
3. A component uses the role and never the palette.

To change the main color everywhere, point `--primary` at something else in `src/styles/tokens.css`. The prototype uses the same components, so it changes too.

To add a component:

1. Create it in `src/components/ui`, with a story file next to it.
2. Add its name to `src/docs/catalog.ts` so the components overview lists it.

Follow these rules:

- Use roles, never hex codes.
- Give every field a visible label. Put hints below the field, not inside it.
- Don't let color carry meaning alone. Say it in words too.
- Keep spacing to steps of 4px.
- Use made-up people, papers and journals in examples.

## How it gets published

Every push to `main` runs [the publish workflow](.github/workflows/pages.yml). It checks types, builds the prototype and Storybook, and puts both on GitHub Pages. If a step fails, the live version stays as it was.

Keep the `gh-pages` branch, even though the workflow doesn't update it. Pushing that branch is what turned Pages on for this repo, and deleting it can take the site down.

## Accessibility

The prototype's screens and the component stories pass automated checks with axe. Buttons, fields and status badges use words as well as color, and motion turns off for people who ask for less of it.

Automated checks miss a lot. Nobody has tested this with a screen reader or with people who use assistive technology yet.

## Known gaps

- The Figma screens are all 1440px wide, so the phone and tablet layouts are a best guess.
- Citation titles in the reference list don't open anything.
- The December 2024 citation concept, with bar charts and a carousel, isn't built.
- The early nested journal filter isn't built.
