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

**The page never scrolls sideways, and `#root` uses `overflow-x: clip` to
guarantee it — never `hidden`.** `hidden` makes `#root` a scroll container, and
every sticky effect here resolves against the nearest scroll container: the
intro, the projects sidebar, the project page's card stack would all quietly
stop sticking. `clip` doesn't create one, and it's the only overflow value that
pairs with `overflow-y: visible` rather than forcing it to `auto`.

It's a backstop, not the fix. Between 769px and full width, several blocks are
still drawn at a size chosen for a wide desktop, and the ones that used to push
the page wider were each given room to shrink (`min-width: 0` on the 50/50
halves in `.wic` and `.contact`, `.pp-right`; `.about-right` no longer
`flex-shrink: 0`). A percentage width in a flex row with a `gap` needs the gap
subtracting too — see `.contact-left`. If something starts getting clipped at
the right edge, that's a section asking for more room than the viewport has, not
a bug in the clip.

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
- The project page pins its left half (`.pp-left`, sticky + `align-self`) and,
  in the right half, a sticky `.pp-header` — crumb rail, title, tiles. Under it
  five cards deal onto a pile: details, overview, process, outcome,
  reflections. Each needs an opaque background and a min-height filling the
  space below the header, or it gets overtaken before it arrives. Cards paint
  in DOM order so they need no z-index, but the header precedes them and does.

  **The cards stop at the header's bottom edge, never over the title**, so
  their sticky offset must be the header's exact height — which CSS can't know,
  since it depends on how many lines the title wraps to and on whether the
  crumb rail is showing. `ProjectPage.jsx` measures it with a `ResizeObserver`
  and hands it back as `--pp-header-h`, alongside `--pp-tiles-h`, the distance
  from the header's top down to the underside of the category tiles.

  The stacking order is image (2) > header (1) > cards (auto), and it earns
  its keep at the end of the scroll. Sticky clamps a box to its containing
  block, so the last card — whose bottom edge *is* the bottom of the column —
  can't hold its pinned position once the end of the hero appears; it gets
  dragged up, across the header and into the image. Every other card is held
  down by the one after it, and the last has nothing after it. Spacing can't
  fix that (a runway below it just overflows the hero past the footer and
  leaves white space at the foot of the page — don't). The layering makes it
  slide away *under* the pinned furniture instead, which is what it should
  look like anyway.

  Two more values, `--pp-peek` and `--pp-image-h`, live on `.pp-hero`. Peek is
  how far down the pinned furniture sits: `0px` on desktop, a strip of image on
  mobile, where the image sticks at a *negative* offset to leave that strip
  showing. Every sticky offset is written against peek, which is why the mobile
  block re-tunes almost nothing.

  `--pp-image-h` is mobile-only and **derived, not chosen**: the screen less
  `--pp-tiles-h` less 24px. That's the rule that keeps the title and tiles above
  the fold on load whatever the screen height — a fixed percentage fits the
  phone it was picked on and buries the tiles on any shorter one. If you find
  yourself typing an `svh` figure here, that's the bug coming back.

  All of these are layout mechanics, not design values — that's why they aren't
  in `tokens.css`.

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

1. **"View My Resume" goes nowhere.** It's the one nav link that isn't a
   section, and there's no resume in `/public`. Nav and footer both render
   `#resume`, which matches no element; the same link appears in
   `AboutSection` as `href="#"`. All three want one real destination.
2. **The filter is desktop-only.** It works, but `.projects-filter-group` is
   `display: none` under 768px, so mobile can't reach it. That's also why the
   intro's category icons only jump to the section instead of preselecting the
   matching filter — on mobile that would strand you with a filtered grid and
   no control to clear it.
3. **Filtering by anything but Layout or Graphics shows the empty state**,
   because all twelve placeholder projects carry the same two `categoryIds`.
   The wiring is right; the data isn't real yet.
4. **Copy is placeholder** in the intro and footer ("Two short sentences…").
5. **`ProjectPage` drops its nav on mobile.** The design has no room for the
   crumb rail, so `.pp-nav` is hidden under 768px — which leaves the browser
   back button as the only way out of a project. Needs a mobile-shaped
   replacement.

---

## When changing styles

1. Reach for a token; add one only if it earns its place.
2. Check `utilities.css` before writing a typography block that already exists.
3. Put mobile changes in the component's existing `@media (max-width: 768px)`
   block at the bottom of the file — don't start a second one.
4. Run `npm run build` and `npm run lint`.
