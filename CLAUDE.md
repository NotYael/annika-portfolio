# annika.dzgn — portfolio site

A single-page portfolio for a graphic/product designer, plus a detail page per
project. React 19 + Vite 8 + React Router 7. No CSS framework, no state library,
no backend — plain CSS files and component-local `useState`.

Read this before making design or styling changes. It records the decisions the
code can't tell you on its own.

---

## Commands

| | |
|---|---|
| `npm run dev` | dev server |
| `npm run build` | production build — **run this after any change** |
| `npm run lint` | ESLint; the repo is expected to stay at zero errors |

There are no tests. `npm run build` plus `npm run lint` is the full gate.

---

## Layout of the code

```
src/
  main.jsx              routes: "/" -> App, "/project/:id" -> ProjectPage
  App.jsx               composes the one-page site
  constants.js          values JS and CSS both need (the breakpoint)
  index.css             @imports tokens + utilities, then the global base
  styles/
    tokens.css          ALL design values live here
    utilities.css       shared classes, prefixed `u-`
  data/
    categories.js       the 6 work categories
    navLinks.js         the 4 nav links
    projects.js         project records + projectById()
  components/           one .jsx + one .css per section
  pages/ProjectPage.jsx project detail view
public/                 images, referenced by absolute path ("/layout.png")
```

Each component owns exactly one `.css` file of the same name and imports it
directly. There is no CSS-in-JS and no CSS modules — class names are globally
scoped and kept unique by a per-component prefix (`nav-`, `wic-`, `projects-`,
`about-`, `contact-`, `footer-`, `pp-`).

---

## The design system

### Everything is a token

`src/styles/tokens.css` is the single source of truth for type, colour, spacing,
sizing and motion. **Write `var(--token)`, not a literal.** If you need a value
that doesn't exist, add a token rather than hard-coding — but only if it will be
used more than once or twice. One-off values (a `98px` inner inset, a `-12vw`
nudge) stay literal and get a comment explaining the number.

### Typography

Two families, and the split is strict:

- `--font-serif` (Instrument Serif) — the wordmark and every section heading.
  Often italic; several headings italicise only part of themselves via a nested
  `<em>`.
- `--font-sans` (Public Sans) — everything else. Body copy sits at weight 300,
  labels at 600–700.

Sizes run `--text-display` (128px) down to `--text-xs` (13px). Line height is
`--line-body` (130%) almost everywhere; headings that need to sit tight use
`--line-tight` (100%).

**Letter spacing is paired with a size** — `--tracking-label` is drawn for
`--text-base`, `--tracking-lg` for `--text-lg`. If you change one, change both.

### Colour

Tokens are named by hue (`--color-yellow`), not by role, because the palette is
expressive and reused inconsistently on purpose — the same yellow is a nav
background and a project-page foreground. Roles are in the comments in
`tokens.css`.

Surfaces alternate between `--color-white` and `--color-cream`. The four nav
accents (yellow / purple / coral / wine) are a set — treat them as one decision.

### Spacing and the page frame

`--gutter` (144px) insets every full-width section on desktop; `--gutter-mobile`
(20px) does the same on mobile. Inner columns use tighter one-off values so
adjacent columns breathe toward each other instead of against the page edge.

Gaps use the `--space-*` scale (8 / 12 / 16 / 24 / 32 / 48 / 64 / 80).

### Shared classes

In `src/styles/utilities.css`, prefixed `u-`, loaded before every component
stylesheet so a component rule always wins a tie.

- `.u-label` — the recurring uppercase, tracked, sans label voice. Used by nav
  links, filter labels, form labels, footer nav, project-page nav.
  **It deliberately sets no `font-weight`** — callers range from 300 to 700 and
  declare their own.
- `.u-truncate` — `overflow: hidden` + `text-overflow: ellipsis`.
- `.u-underline` — underline positioned from the font's own metrics.

Compose them in the JSX, utilities first: `className="u-label u-truncate foo"`.

One trap worth knowing: `.u-label` sets `line-height`. Don't add it to an element
that previously had none — you'll shift its box. `.pp-meta-label` is left
standalone for exactly this reason (there's a comment there saying so).

---

## Conventions that aren't obvious

**Don't restate the global base.** `src/index.css` already sets
`box-sizing: border-box` on everything, `margin: 0` on `h1 h2 h3 p`,
`cursor: pointer` on `button`, and `text-decoration: none` on `a`. Repeating any
of these in a component file is dead weight.

**Don't write initial values.** `font-style: normal`, `border-radius: 0`,
`text-decoration-style: solid` and friends do nothing. These come from Figma
exports — strip them when you touch a rule.

**The breakpoint is 768px and it lives in two places.** CSS custom properties
are illegal inside an `@media` prelude, so the number is written literally in
every component's mobile block and mirrored in `src/constants.js` for the one
place JS needs it. Change both together. This is the only intentional
duplication in the codebase.

**Mobile overrides are per-section, not global.** Tokens are *not* redefined
inside the media query. Each section retunes its own padding and type, because
the responsive treatment genuinely differs — `.wic-title` drops 80→40px while
`.about-title` drops 80→48px, and vertical padding collapses at different rates.
A blanket token override would flatten those decisions.

**Layout tricks in play**, each commented where it happens:
- The intro is `position: sticky` and the rest of the page scrolls over it
  (`App.css`).
- `.about-left` becomes `display: contents` on mobile so the photo can slot
  between the header and body copy, which are its children on desktop.
- The projects sidebar is sticky beside a multi-column grid; the grid is built
  as N independent columns filled round-robin, not a CSS grid, so cards can
  expand without disturbing their neighbours.

**Hover has a touch counterpart.** Project cards reveal on `:hover` behind an
`@media (hover: hover)` guard, *and* on an `.is-open` class that
`ProjectsSection` sets on first tap. Touch devices otherwise keep a sticky
`:hover` after a tap. The two rule sets are duplicated on purpose — they can't be
merged into one selector list because only one of them is inside the media
query. Keep them in sync.

---

## Data

`src/data/` holds the content. Components read from it; they don't declare
content inline. `categories.js` feeds the intro icon row, the projects filter,
and the project page's chips — three places that must not drift.

`projects.js` is still placeholder: twelve copies of one record. The shape is
what matters. `projectById()` falls back to the first project so a hand-typed
URL renders instead of crashing.

---

## Known gaps

Real unfinished work, not cleanup targets:

1. **The project filter doesn't filter.** `ProjectsSection` tracks `active` and
   toggles an `active` class, but nothing reads it — there's no
   `.projects-filter-btn.active` rule and the grid ignores it. Wiring it up
   means filtering `projects` by `categoryIds` and styling the selected state.
2. **The mobile menu button does nothing.** `.nav-menu-toggle` renders and is
   labelled, but has no handler and there's no drawer.
3. **Footer nav links point at `#`.** The real anchors exist in
   `src/data/navLinks.js` as `id`; the target sections don't all have matching
   `id` attributes yet.
4. **Copy is placeholder** in the intro and footer ("Two short sentences…").
5. **`ProjectPage` has no mobile styles.** It's a hard 50/50 split at every
   width. Every other section has a mobile block; this one doesn't.

---

## When changing styles

1. Reach for a token; add one only if it earns its place.
2. Check `utilities.css` before writing a typography block that already exists.
3. Put mobile changes in the component's existing `@media (max-width: 768px)`
   block at the bottom of the file — don't start a second one.
4. Run `npm run build` and `npm run lint`.
