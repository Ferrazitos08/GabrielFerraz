export default function AboutPage() {
  return (
    <main className="about-page">

      <div className="about-title">
        <h1>ABOUT</h1>
      </div>

      <section className="about-main">

        <div className="about-photo">
          <img
            src="/about/gabriel.jpg"
            alt="Gabriel Ferraz"
          />
        </div>

        <div className="about-content">

          <div className="about-text">

            <p className="about-lead">
              Gabriel Ferraz is a Brazilian film editor and
              filmmaker based in Salvador, Bahia.
            </p>

            <p>
              His work moves between music, advertising,
              documentary and fiction, with a particular
              interest in rhythm, atmosphere and visual
              storytelling.
            </p>

            <p>
              Graduated in Cinema and Audiovisual from the
              Federal University of Recôncavo da Bahia,
              Gabriel works across editing and filmmaking,
              developing projects that move between
              commercial and independent cinema.
            </p>

          </div>

          <div className="about-details">

            <div className="about-column">
              <h2>Selected Clients</h2>

              <p>B+ca</p>
              <p>Liniker</p>
              <p>Emicida</p>
              <p>Léo Foguete</p>
              <p>Nubank</p>
            </div>

            <div className="about-column">
              <h2>Based in</h2>
              <p>Salvador, Brazil</p>

              <h2 className="about-subtitle">
                Available for
              </h2>

              <p>Editing</p>
              <p>Film</p>
              <p>Music</p>
              <p>Advertising</p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}