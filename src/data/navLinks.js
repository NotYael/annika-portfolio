/**
 * The four primary navigation links, shared by the header nav and the
 * footer nav so their labels can't drift apart.
 *
 *   id     doubles as the in-page anchor target (`#${id}`) and as the
 *          suffix of the nav's colour-variant class (`nav-${id}`)
 *   label  written in sentence case; the uppercase look comes from
 *          `text-transform` in CSS, not from the string
 *
 * NOTE: the footer currently renders these with `href="#"` rather than
 * the real anchors — the target sections don't all have matching ids
 * yet. Switch it to `href={`#${id}`}` once they do.
 */
export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About Me' },
  { id: 'talk', label: "Let's Talk" },
  { id: 'resume', label: 'View My Resume' },
]
