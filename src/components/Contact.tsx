export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>
        <div className="contact-content">
          <div className="contact-grid">
            <div className="contact-item fade-in">
              <i className="fas fa-envelope" />
              <h3>Email</h3>
              <a href="mailto:daviandrade062@gmail.com">daviandrade062@gmail.com</a>
            </div>
            <div className="contact-item fade-in">
              <i className="fab fa-linkedin" />
              <h3>LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/davi-andrade-da-silva-279884234/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/davi-andrade
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
