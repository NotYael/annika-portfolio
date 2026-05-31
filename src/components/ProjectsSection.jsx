import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ProjectsSection.css'

const filters = [
  { name: 'Layout',         img: '/layout.png' },
  { name: 'Graphics',       img: '/graphics.png' },
  { name: 'Design Systems', img: '/systems.png' },
  { name: 'Product Design', img: '/product design.png' },
  { name: 'Branding',       img: '/branding.png' },
  { name: 'Campaign',       img: '/campaign.png' },
]

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  img: '/sample-project.png',
  title: 'PINO Portal',
  desc: 'In everything I do, I hope to create experiences that feel thoughtful, human, and quietly memorable.',
}))

export default function ProjectsSection() {
  const [active, setActive] = useState(null)

  return (
    <section className="projects">
      <div className="projects-sidebar">
        <h2 className="projects-title">
          Featured<br /><em>Projects</em>
        </h2>

        <div className="projects-filter-group">
          <span className="projects-filter-label">Filter By</span>
          <ul className="projects-filter-list">
            {filters.map((f) => (
              <li key={f.name}>
                <button
                  className={`projects-filter-btn${active === f.name ? ' active' : ''}`}
                  onClick={() => setActive(active === f.name ? null : f.name)}
                >
                  <img src={f.img} alt="" className="projects-filter-icon" />
                  <span>{f.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="projects-grid">
        {[0, 1, 2].map((colIndex) => (
          <div key={colIndex} className="projects-col">
            {projects
              .filter((_, i) => i % 3 === colIndex)
              .map((p) => (
                <Link key={p.id} to={`/project/${p.id}`} className="projects-card">
                  <div className="projects-card-image-wrapper">
                    <img src={p.img} alt="project" className="projects-card-img" />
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
