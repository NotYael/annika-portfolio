import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import { projects } from '../data/projects'
import {
  MOBILE_QUERY,
  HOVER_QUERY,
  COLUMNS_MOBILE,
  COLUMNS_DESKTOP,
} from '../constants'
import './ProjectsSection.css'

function useColumnCount() {
  const [count, setCount] = useState(
    () => (window.matchMedia(MOBILE_QUERY).matches ? COLUMNS_MOBILE : COLUMNS_DESKTOP)
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = (e) => setCount(e.matches ? COLUMNS_MOBILE : COLUMNS_DESKTOP)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return count
}

export default function ProjectsSection() {
  const [active, setActive] = useState(null)
  const [openId, setOpenId] = useState(null)
  const columns = useColumnCount()

  /* null means "no filter" rather than "nothing matched", so the two
     cases stay distinguishable — the empty state below depends on it. */
  const visible = active
    ? projects.filter((p) => p.categoryIds.includes(active))
    : projects

  /* Touch has no hover, so the first tap stands in for it and reveals the
     card; tapping the revealed card follows the link. Relying on `click`
     means the browser decides what counts as a tap — a scroll never fires
     one. Pointer devices keep :hover and navigate on the first click. */
  const handleCardClick = (e, id) => {
    if (window.matchMedia(HOVER_QUERY).matches) return
    if (openId === id) return
    e.preventDefault()
    setOpenId(id)
  }

  return (
    <section className="projects" id="projects">
      <div className="projects-sidebar">
        <h2 className="projects-title">
          Featured{' '}<br /><em>Projects</em>
        </h2>

        <div className="projects-filter-group">
          <span className="u-label u-truncate u-underline projects-filter-label">
            Filter By
          </span>
          <ul className="projects-filter-list">
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  className={`projects-filter-btn${active === cat.id ? ' active' : ''}`}
                  aria-pressed={active === cat.id}
                  onClick={() => setActive(active === cat.id ? null : cat.id)}
                >
                  <img src={cat.img} alt="" className="projects-filter-icon" />
                  <span
                    className={`u-label u-truncate projects-filter-name${
                      active === cat.id ? ' u-underline' : ''
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="projects-grid">
        {visible.length === 0 && (
          <p className="projects-empty">Nothing in this category yet.</p>
        )}

        {Array.from({ length: columns }, (_, colIndex) => (
          <div key={colIndex} className="projects-col">
            {visible
              .filter((_, i) => i % columns === colIndex)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/project/${p.id}`}
                  className={`projects-card${openId === p.id ? ' is-open' : ''}`}
                  onClick={(e) => handleCardClick(e, p.id)}
                >
                  <div className="projects-card-image-wrapper">
                    <img
                      src={p.img}
                      alt="project"
                      className="projects-card-img"
                      draggable={false}
                    />
                  </div>
                  <div className="projects-card-info">
                    <h3 className="projects-card-title">{p.title}</h3>
                    <p className="projects-card-desc">{p.desc}</p>
                  </div>
                </Link>
              ))}
          </div>
        ))}
      </div>
    </section>
  )
}
