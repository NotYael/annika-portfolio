# annika.dzgn

Portfolio site for a graphic and product designer — a single-page site with a
detail view for each project.

Built with React 19, Vite 8 and React Router 7. No CSS framework and no backend.

## Getting started

```bash
npm install
npm run dev
```

| Script | |
|---|---|
| `npm run dev` | start the dev server |
| `npm run build` | production build into `dist/` |
| `npm run preview` | serve the production build locally |
| `npm run lint` | ESLint |

## Structure

```
src/
  styles/tokens.css     design tokens — type, colour, spacing, motion
  styles/utilities.css  shared classes
  data/                 site content (categories, nav links, projects)
  components/           one section per component, each with its own CSS
  pages/                project detail page
public/                 images
```

Design decisions, conventions and the list of unfinished work are documented in
[CLAUDE.md](CLAUDE.md).
