import { useParams, Link } from 'react-router-dom'
import Footer from '../components/Footer'
import './ProjectPage.css'

const projectData = {
  title: 'PINO Portal',
  description: 'In everything I do, I hope to create experiences that feel thoughtful, human, and quietly memorable.',
  categories: ['/layout.png', '/graphics.png'],
  timeline: 'Residential',
  team: ['x1 designer', 'x1 developer'],
  focus: ['UX Research', 'Interface Design', 'Prototyping'],
  image: '/sample-project.png',
}

export default function ProjectPage() {
  const { id } = useParams()
  const project = projectData

  return (
    <div className="pp-wrapper">
      <div className="pp-hero">

        <div className="pp-left">
          <img src={project.image} alt={project.title} className="pp-image" />
        </div>

        <div className="pp-right">
          <div className="pp-nav">
            <div className="pp-nav-left">
              <span className="pp-nav-projects">Projects /</span>
              <input
                className="pp-nav-name"
                defaultValue={project.title}
                size={project.title.length}
                readOnly
              />
            </div>
            <Link to="/" className="pp-nav-back">Back to Gallery ←</Link>
          </div>

          <div className="pp-content">
            <div className="pp-title-row">
              <h1 className="pp-title">{project.title}</h1>
              <button className="pp-arrow-btn">→</button>
            </div>

            <div className="pp-categories">
              {project.categories.map((cat, i) => (
                <img key={i} src={cat} alt="" className="pp-category-icon" />
              ))}
            </div>

            <hr className="pp-divider" />

            <p className="pp-description">{project.description}</p>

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
