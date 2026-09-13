import Image from 'next/image';
import { Arrow } from '@/components/arrow';
import { SelectedWork } from '@/components/selected-work';
import { portfolio } from '@/data/portfolio';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="navigation page-gutter">
        <a
          className="wordmark"
          href="#top"
          aria-label="Anis Rashiti, back to top"
        >
          Anis Rashiti<span aria-hidden="true">↗</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">
            Work<span>02</span>
          </a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <Arrow />
          </a>
        </nav>
      </header>
      <main id="main">
        <section
          className="hero page-gutter"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-kicker metadata">
            <span>Independent developer</span>
            <span>Based in Prishtina, Kosovo</span>
          </div>
          <h1 id="hero-title">
            ANIS RASHITI<span className="name-period">.</span>
          </h1>
          <div className="hero-composition">
            <div className="hero-copy">
              <p>
                Thoughtful code.
                <br />
                Distinctive experiences.
              </p>
              <div className="hero-description">
                Independent developer bringing a design-minded approach to
                websites and digital experiences.
              </div>
              <a className="work-link" href="#work">
                <span className="circle-arrow">
                  <Arrow direction="down" />
                </span>
                <span>Explore selected work</span>
              </a>
            </div>
            <a
              href="#work"
              className="hero-image"
              aria-label="Explore selected work, featuring Villa Ada"
            >
              <Image
                src="/images/villa-ada.webp"
                alt="Villa Ada’s pool and timber cabins surrounded by evergreens"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 55vw"
              />
              <span className="image-label">
                <span>Villa Ada</span>
                <span>
                  Design & development, 2026 <Arrow />
                </span>
              </span>
            </a>
          </div>
          <div className="hero-bottom metadata">
            <span>
              <i className="status-dot" />
              Available for selected projects
            </span>
            <span>Design sensibility. Developer precision.</span>
          </div>
        </section>
        <SelectedWork />
        <section
          className="about page-gutter"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-label metadata">
            <span>02 / A little about me</span>
            <span aria-hidden="true">↘</span>
          </div>
          <div className="about-body">
            <h2 id="about-title">
              A developer’s mind.
              <br />
              <span>A designer’s eye.</span>
            </h2>
            <div className="about-details">
              <p>
                I’m Anis, a developer focused on thoughtful digital products and
                experiences. I’m drawn to the space where development, design,
                and emerging technology meet.
              </p>
              <ul aria-label="Capabilities">
                <li>Web development</li>
                <li>Interactive experiences</li>
                <li>Digital product development</li>
              </ul>
            </div>
          </div>
        </section>
        <section
          className="contact page-gutter"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-top metadata">
            <span>03 / Start a conversation</span>
            <span>
              <i className="status-dot" />
              Open to good ideas
            </span>
          </div>
          <h2 id="contact-title">
            HAVE SOMETHING
            <br />
            WORTH BUILDING?
          </h2>
          <a className="contact-link" href={`mailto:${portfolio.email}`}>
            <span>Let’s talk</span>
            <Arrow />
          </a>
          <div className="contact-email">
            <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          </div>
          <footer>
            <a className="wordmark" href="#top">
              Anis Rashiti
            </a>
            <span>© 2026</span>
            <a className="back-top" href="#top">
              Back to top <Arrow direction="up" />
            </a>
          </footer>
        </section>
      </main>
    </>
  );
}
