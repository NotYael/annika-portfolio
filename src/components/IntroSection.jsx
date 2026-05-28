import './IntroSection.css'

const categories = [
  { name: 'layout', img: '/layout.png' },
  { name: 'graphics', img: '/graphics.png' },
  { name: 'systems', img: '/systems.png' },
  { name: 'product design', img: '/product design.png' },
  { name: 'branding', img: '/branding.png' },
  { name: 'campaign', img: '/campaign.png' },
]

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
              <button key={cat.name} className="category-btn" aria-label={cat.name}>
                <img src={cat.img} alt={cat.name} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
