import { categories } from '../data/categories'
import './IntroSection.css'

export default function IntroSection() {
  return (
    <>
      <img
        src="/boxes-intro.png"
        className="boxes-intro"
        alt=""
        aria-hidden="true"
      />

      <section className="intro">
        <div className="intro-content">
          <h1 className="intro-title">
            Annika's <em>Portfolio</em>
          </h1>
          <p className="intro-desc">
            Two short sentences about the project you made.<br />
            Something to grab the user's attention long enough to scroll.
          </p>

          <div className="category-buttons">
            {categories.map((cat) => (
              <button key={cat.id} className="category-btn" aria-label={cat.label}>
                <img src={cat.img} alt={cat.label} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
