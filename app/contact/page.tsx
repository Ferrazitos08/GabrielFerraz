export default function ContactPage() {
  return (
    <main className="contact-page">

      <header className="contact-header">
        <h1>Contact</h1>
      </header>

      <section className="contact-main">

        <div className="contact-intro">
          <p>
            Have a project in mind?
          </p>

          <p>
            Let's make something together.
          </p>
        </div>

        <div className="contact-links">

          <a href="mailto:gs.ferraz@outlook.com">
            Email
          </a>

          <a
            href="https://www.instagram.com/gs.ferraz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://vimeo.com/gabrielferraz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vimeo
          </a>

          <a
            href="https://www.linkedin.com/in/gsferraz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

        </div>

      </section>

      <footer className="contact-footer">
        <span>Gabriel Ferraz</span>
        <span>Film Editor & Filmmaker</span>
      </footer>

    </main>
  );
}
