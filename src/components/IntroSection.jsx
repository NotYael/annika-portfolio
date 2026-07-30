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

          {/* Jumps to the work, but doesn't preselect the matching
              filter: the filter lives in the projects sidebar, which is
              hidden below 768px, so a tap here would leave mobile with a
              filtered grid and nothing to clear it with. */}
          <div className="category-buttons">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href="#projects"
                className="category-btn"
                aria-label={`See ${cat.label} work`}
              >
                <img src={cat.img} alt="" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
