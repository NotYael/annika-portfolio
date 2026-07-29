import './WhatICreate.css'

const categories = [
  {
    img: '/print.png',
    title: 'Print',
    desc: 'Thoughtful visuals built through layout, graphics, and a love for composition.',
  },
  {
    img: '/digital.png',
    title: 'Digital',
    desc: 'Digital experiences designed to feel intuitive, engaging, and easy to use.',
  },
  {
    img: '/strategy.png',
    title: 'Strategy',
    desc: 'Concept-led work shaped by storytelling, branding, and intentional ideas.',
  },
]

export default function WhatICreate() {
  return (
    <section className="wic">
      <div className="wic-left">
        <div className="wic-text">
          <h2 className="wic-title">What I create</h2>
          <div className="wic-desc">
            <p>In everything I do, I hope to create experiences that feel thoughtful, human, and quietly memorable.</p>
            <p>Drawn to structure, storytelling, and the little details people often overlook, I ensure that I keep intention at the center of every design decision.</p>
          </div>
        </div>
      </div>

      <div className="wic-right">
        <div className="wic-items">
          {categories.map((cat) => (
            <div key={cat.title} className="wic-item">
              <img src={cat.img} alt={cat.title} className="wic-item-img" />
              <div className="wic-item-text">
                <h3 className="u-label wic-item-title">{cat.title}</h3>
                <p className="wic-item-desc">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
