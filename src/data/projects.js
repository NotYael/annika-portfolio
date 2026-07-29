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
 */
const placeholder = {
  title: 'PINO Portal',
  desc: 'In everything I do, I hope to create experiences that feel thoughtful, human, and quietly memorable.',
  img: '/sample-project.png',
  categoryIds: ['layout', 'graphics'],
  timeline: 'Residential',
  team: ['x1 designer', 'x1 developer'],
  focus: ['UX Research', 'Interface Design', 'Prototyping'],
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
