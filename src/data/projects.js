/**
 * Portfolio projects — read by the grid in ProjectsSection and by the
 * detail view in ProjectPage, so a card and its page can't disagree.
 *
 * Still placeholder content: twelve copies of one record. Replace the
 * array with real entries; the shape is what matters.
 *
 *   id          the route segment, /project/:id
 *   title       card and page heading
 *   desc        card blurb and page lead paragraph
 *   img         path under /public
 *   categoryIds keys into src/data/categories.js
 *   timeline / team / focus   project-page metadata
 *
 * The last four are the stacking cards on the project page. Each is an
 * array of paragraphs — one <p> per entry — except `goals`, which is a
 * bullet list sitting beside the overview copy.
 *
 *   overview / process / outcome / reflections   paragraphs
 *   goals       bullets shown next to the overview
 */
const body = 'In everything I do, I hope to create experiences that feel thoughtful, human, and quietly memorable.'

const placeholder = {
  title: 'PINO Portal',
  desc: body,
  img: '/sample-project.png',
  categoryIds: ['layout', 'graphics'],
  timeline: 'Residential',
  team: ['x1 designer', 'x1 developer'],
  focus: ['UX Research', 'Interface Design', 'Prototyping'],
  overview: [body, 'In everything I do, I hope to create experiences.'],
  goals: [
    'Goal number 1 and about it',
    'Goal number 2 and about it',
    'Goal number 3 and about it',
  ],
  process: [body, body],
  outcome: [body, body],
  reflections: [body, body],
}

export const projects = Array.from({ length: 12 }, (_, i) => ({
  ...placeholder,
  id: String(i),
}))

/**
 * Look up a project by its route id. Falls back to the first project so
 * an unknown or hand-typed URL renders the page instead of crashing.
 */
export const projectById = (id) =>
  projects.find((p) => p.id === String(id)) ?? projects[0]

/**
 * The project after this one, wrapping at the end — what the project
 * page's arrow points at. Wrapping rather than stopping means the arrow
 * never needs a disabled state on the last project.
 */
export const nextProject = (id) => {
  const index = projects.findIndex((p) => p.id === String(id))
  return projects[(index + 1) % projects.length]
}
