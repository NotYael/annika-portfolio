import { useLayoutEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { projectById, nextProject } from '../data/projects'
import { categoryById } from '../data/categories'
import './ProjectPage.css'

/**
 * Two measurements of the pinned header, in px, kept current as it
 * changes. Neither is knowable in CSS — both move with how many lines
 * the title wraps to, and with the breakpoint, since the crumb rail is
 * hidden on mobile and stops counting toward either one.
 *
 *   height       what the cards stack against, so a long project name
 *                is never covered by the card below it.
 *   tilesBottom  the header's top down to the underside of the category
 *                tiles. On mobile the image gives up exactly this much
 *                room, which is what puts the title and tiles above the
 *                fold on load at any screen height.
 */
function useHeaderMetrics(headerRef, tilesRef) {
  const [metrics, setMetrics] = useState({ height: 0, tilesBottom: 0 })

  useLayoutEffect(() => {
    const header = headerRef.current
    const tiles = tilesRef.current

    const measure = () => setMetrics({
      height: header.offsetHeight,
      /* Both are live rects, so the difference is an offset within the
         header — it doesn't drift as the header sticks and unsticks. */
      tilesBottom: tiles.getBoundingClientRect().bottom
        - header.getBoundingClientRect().top,
    })

    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [headerRef, tilesRef])

  return metrics
}

export default function ProjectPage() {
  const { id } = useParams()
  const project = projectById(id)
  const next = nextProject(id)
  const headerRef = useRef(null)
  const tilesRef = useRef(null)
  const header = useHeaderMetrics(headerRef, tilesRef)

  /* A router navigation keeps the scroll position, so arriving from a
     card halfway down the gallery — or stepping to the next project from
     the foot of this one — would drop you into the middle of the stack.
     Instant, because html has scroll-behavior: smooth for anchor links
     and animating this one would read as the page sliding backwards. */
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  /* Overview is its own card because of the goals column; these three
     share one shape, so they're rendered from a list. */
  const narrative = [
    { label: 'Process', paragraphs: project.process },
    { label: 'Outcome', paragraphs: project.outcome },
    { label: 'Reflections', paragraphs: project.reflections },
  ]

  return (
    <div className="pp-wrapper">
      {/* Both measurements land on the hero, not the column: the image is
          sized from them too, and it's a sibling of the header. */}
      <div
        className="pp-hero"
        style={{
          '--pp-header-h': `${header.height}px`,
          '--pp-tiles-h': `${header.tilesBottom}px`,
        }}
      >

        <div className="pp-left">
          <img src={project.img} alt={project.title} className="pp-image" />
        </div>

        <div className="pp-right">
          <div className="pp-header" ref={headerRef}>
            <div className="pp-nav">
              <div className="pp-nav-left">
                <span className="u-label pp-nav-projects">Projects /</span>
                <input
                  className="u-label pp-nav-name"
                  defaultValue={project.title}
                  size={project.title.length}
                  readOnly
                />
              </div>
              <Link to="/" className="u-label pp-nav-back">Back to Gallery ←</Link>
            </div>

            <div className="pp-header-inner">
              <div className="pp-title-row">
                <h1 className="pp-title">{project.title}</h1>
                <Link
                  to={`/project/${next.id}`}
                  className="pp-arrow-btn"
                  aria-label={`Next project: ${next.title}`}
                >
                  →
                </Link>
              </div>

              <div className="pp-categories" ref={tilesRef}>
                {project.categoryIds.map((catId) => {
                  const cat = categoryById(catId)
                  return cat && (
                    <img key={cat.id} src={cat.img} alt={cat.label} className="pp-category-icon" />
                  )
                })}
              </div>

              <hr className="pp-divider" />
            </div>
          </div>

          <section className="pp-card pp-card-details">
            <div className="pp-content">
              <p className="pp-description">{project.desc}</p>

              <div className="pp-meta">
                <div className="pp-meta-col">
                  <div className="pp-meta-item">
                    <span className="pp-meta-label">The Timeline</span>
                    <span className="pp-meta-value">{project.timeline}</span>
                  </div>
                  <div className="pp-meta-item">
                    <span className="pp-meta-label">The Team</span>
                    <div className="pp-meta-value">
                      {project.team.map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="pp-meta-col">
                  <div className="pp-meta-item">
                    <span className="pp-meta-label">The Focus</span>
                    <div className="pp-meta-value">
                      {project.focus.map((f) => <span key={f}>{f}</span>)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pp-scroll-hint">↓</div>
            </div>
          </section>

          <section className="pp-card">
            <hr className="pp-card-rule" />
            <span className="u-underline u-truncate pp-card-label">Project Overview</span>
            <div className="pp-overview">
              <div className="pp-card-body">
                {project.overview.map((p, i) => <p key={i} className="pp-card-text">{p}</p>)}
              </div>
              <div className="pp-goals">
                <span className="u-underline u-truncate pp-card-label">Goals</span>
                <ul className="pp-goals-list">
                  {project.goals.map((g) => <li key={g}>{g}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {narrative.map(({ label, paragraphs }) => (
            <section key={label} className="pp-card">
              <hr className="pp-card-rule" />
              <span className="u-underline u-truncate pp-card-label">{label}</span>
              <div className="pp-card-body">
                {paragraphs.map((p, i) => <p key={i} className="pp-card-text">{p}</p>)}
              </div>
            </section>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  )
}
