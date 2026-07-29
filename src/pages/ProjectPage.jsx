import { useParams, Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { projectById } from '../data/projects'
import { categoryById } from '../data/categories'
import './ProjectPage.css'

export default function ProjectPage() {
  const { id } = useParams()
  const project = projectById(id)

  return (
    <div className="pp-wrapper">
      <div className="pp-hero">

        <div className="pp-left">
          <img src={project.img} alt={project.title} className="pp-image" />
        </div>

        <div className="pp-right">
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

          <div className="pp-content">
            <div className="pp-title-row">
              <h1 className="pp-title">{project.title}</h1>
              <button className="pp-arrow-btn">→</button>
            </div>

            <div className="pp-categories">
              {project.categoryIds.map((catId) => {
                const cat = categoryById(catId)
                return cat && (
                  <img key={cat.id} src={cat.img} alt={cat.label} className="pp-category-icon" />
                )
              })}
            </div>

            <hr className="pp-divider" />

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
        </div>

      </div>
      <Footer />
    </div>
  )
}
