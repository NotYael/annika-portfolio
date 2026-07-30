import './ContactSection.css'

export default function ContactSection() {
  return (
    <section className="contact" id="talk">
      <img src="/icon-strip.png" className="contact-icon-strip" alt="" aria-hidden="true" />

      <div className="contact-inner">

        <div className="contact-left">
          <div className="contact-left-top">
            <h2 className="contact-title">Let's Connect</h2>
            <div className="contact-desc">
              <p>If you'd like to work together, please submit a message through this form or email me at delafuente.annika@gmail.com. 💌</p>
              <p>I'd love to help you with improving user experiences, building a strong brand identity, or creating impactful marketing visuals. 🫶</p>
            </div>
          </div>

          <a href="https://linkedin.com" className="linkedin-btn" target="_blank" rel="noreferrer">
            <img src="/linkedin.png" alt="LinkedIn" className="linkedin-icon" />
            <span className="u-label u-truncate u-underline linkedin-label">
              Connect with me on LinkedIn!
            </span>
          </a>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-field">
              <label className="u-label form-label" htmlFor="name">Name</label>
              <input id="name" type="text" className="form-input" placeholder="Your name" />
            </div>

            <div className="form-field">
              <label className="u-label form-label" htmlFor="email">Email</label>
              <input id="email" type="email" className="form-input" placeholder="example@gmail.com" />
            </div>

            <div className="form-field">
              <label className="u-label form-label" htmlFor="message">What can I help you with?</label>
              <textarea
                id="message"
                className="form-textarea"
                placeholder="Write your message here! Feel free to add a company name or briefly describe the project."
              />
            </div>

            <button type="submit" className="form-submit">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  )
}
