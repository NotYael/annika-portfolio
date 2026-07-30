import './AboutSection.css'

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="about-left">
        <div className="about-header">
          <h2 className="about-title">Who's behind the work?</h2>
          <p className="about-tagline">
            If you're looking for my qualifications, you'd be better off{' '}
            <a href="#" className="about-tagline-link">looking at my resume 📋</a>!
          </p>
        </div>

        <div className="about-body">
          <p className="about-main about-intro">Hi! I'm Annika :)</p>
          <p className="about-main">
            I enjoy building systems, stories, and experiences that feel intentional from every
            angle — whether that's through interfaces, editorial layouts, campaigns, or brand
            worlds. I'm especially drawn to projects that need both structure and sensitivity:
            the kind where strategy matters just as much as aesthetics.
          </p>
          <p className="about-main">
            Outside of design, I'm usually collecting references, reorganizing playlists,
            overanalyzing restaurant branding, or convincing myself I can learn a new hobby
            in one weekend.
          </p>
        </div>
      </div>

      <div className="about-right">
        <img src="/sample-image.jpg" alt="Annika" className="about-photo" />
      </div>
    </section>
  )
}
