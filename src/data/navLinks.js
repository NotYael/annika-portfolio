/**
 * The four primary navigation links, shared by the header nav and the
 * footer nav so their labels can't drift apart.
 *
 *   id     doubles as the in-page anchor target (`#${id}`) and as the
 *          suffix of the nav's colour-variant class (`nav-${id}`)
 *   label  written in sentence case; the uppercase look comes from
 *          `text-transform` in CSS, not from the string
 *
 * The first three ids are carried by the sections themselves — see
 * `id="projects"` on ProjectsSection, `id="about"` on AboutSection and
 * `id="talk"` on ContactSection. Renaming one here means renaming it
 * there too.
 *
 * NOTE: `resume` has no destination. It isn't a section — it wants a
 * file or an external URL, and there's no resume in /public yet, so both
 * the nav and the footer render a link that goes nowhere. Give it a real
 * target rather than an anchor when the file exists.
 */
export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About Me' },
  { id: 'talk', label: "Let's Talk" },
  { id: 'resume', label: 'View My Resume' },
]
