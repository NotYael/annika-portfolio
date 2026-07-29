/**
 * The six work categories.
 *
 * Single source of truth — the intro's icon row, the projects sidebar
 * filter, and the project page's category chips all read from here, so
 * the icon set and the labels can never drift apart.
 *
 *   id    stable key; use this when filtering or storing a selection
 *   label the human-facing string (also the alt / aria text)
 *   img   path under /public
 */
export const categories = [
  { id: 'layout', label: 'Layout', img: '/layout.png' },
  { id: 'graphics', label: 'Graphics', img: '/graphics.png' },
  { id: 'systems', label: 'Design Systems', img: '/systems.png' },
  { id: 'product-design', label: 'Product Design', img: '/product design.png' },
  { id: 'branding', label: 'Branding', img: '/branding.png' },
  { id: 'campaign', label: 'Campaign', img: '/campaign.png' },
]

/** Look up a category by id — returns undefined for an unknown id. */
export const categoryById = (id) => categories.find((c) => c.id === id)
