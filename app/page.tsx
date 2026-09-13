import { Arrow } from '@/components/arrow';
import { BrandIntro } from '@/components/brand-intro';
import { BrandMark } from '@/components/brand-mark';
import { Navigation } from '@/components/navigation';
import { SelectedWork } from '@/components/selected-work';
import { portfolio } from '@/data/portfolio';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <BrandIntro />
      <Navigation />
      <main id="main">
        <section
          className="hero page-gutter"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-top metadata">
            <span className="section-label">
              <span>01</span> / Intro
            </span>
            <span className="availability">
              <i className="status-dot" />
              Available for selected projects
            </span>
          </div>
          <h1 id="hero-title">
            <span className="hero-line">Thoughtful code.</span>
            <span className="hero-line hero-line-offset">Distinctive</span>
            <span className="hero-line hero-line-last">
              experiences<span className="orange-period">.</span>
            </span>
          </h1>
          <div className="hero-bottom">
            <a className="work-link" href="#work">
              <span className="scroll-arrow">
                <Arrow direction="down" />
              </span>
              <span>
                Explore selected work <span className="work-count">(02)</span>
              </span>
            </a>
            <p className="hero-description">
              Independent developer bringing a design-minded approach to
              websites and digital experiences.
            </p>
            <span className="hero-location metadata">
              Based in
              <br />
              Prishtina, Kosovo
            </span>
          </div>
        </section>
        <SelectedWork />
        <section
          className="about page-gutter"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-label metadata">
            <span>03</span> / About
          </div>
          <div className="about-main">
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
              <div className="capabilities">
                <span className="metadata">What I do</span>
                <ul aria-label="Capabilities">
                  <li>
                    <span>01</span>Web development
                  </li>
                  <li>
                    <span>02</span>Interactive experiences
                  </li>
                  <li>
                    <span>03</span>Digital product development
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section
          className="contact page-gutter"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-top metadata">
            <span className="section-label">
              <span>04</span> / Contact
            </span>
            <span>Open to good ideas</span>
          </div>
          <div className="contact-composition">
            <h2 id="contact-title">
              Have something
              <br />
              worth building?
            </h2>
            <a className="contact-link" href={`mailto:${portfolio.email}`}>
              <span>Let’s talk</span>
              <Arrow />
            </a>
          </div>
          <div className="contact-bottom">
            <span className="metadata">A conversation is a good start.</span>
            <a className="contact-email" href={`mailto:${portfolio.email}`}>
              {portfolio.email}
              <Arrow />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer page-gutter">
        <a
          className="footer-brand"
          href="#top"
          aria-label="Anis Rashiti, back to top"
        >
          <BrandMark />
          <span>Anis Rashiti</span>
        </a>
        <span className="footer-credit metadata">
          Design sensibility. Developer precision.
        </span>
        <span className="metadata">© 2026</span>
        <a className="back-top" href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </footer>
    </>
  );
}
