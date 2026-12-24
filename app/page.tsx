import { GlassPortrait } from '@/components/glass-portrait';
import { Work } from '@/components/work';
import { capabilities, email, links } from '@/data/portfolio';

export default function Home() {
  return (
    <>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="mark" aria-hidden="true">
              AR<span>.</span>
            </span>
            <div className="intro">
              <h1 id="hero-title">
                <strong>Anis Rashiti</strong> is a developer from Prishtina,
                Kosovo.
              </h1>
              <p>Available for selected projects.</p>
            </div>
            <nav className="connect" aria-labelledby="connect-title">
              <h2 id="connect-title">Connect</h2>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      {link.label}
                      <svg viewBox="0 0 18 18" aria-hidden="true">
                        <path d="M4.5 13.5l9-9M6 4.5h7.5V12" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <GlassPortrait />
        </section>

        <Work />

        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title">
            A developer’s mind.
            <br />
            <span>A designer’s eye.</span>
          </h2>
          <div>
            <p>
              I’m Anis, a developer focused on thoughtful digital products and
              experiences. I’m drawn to the space where development, design, and
              emerging technology meet.
            </p>
            <ul aria-label="Capabilities">
              {capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s build something good.</h2>
          <a href={`mailto:${email}`}>Email me</a>
        </section>
      </main>
      <footer>
        © 2026 Anis Rashiti. Independent developer in Prishtina, Kosovo.
      </footer>
    </>
  );
}
