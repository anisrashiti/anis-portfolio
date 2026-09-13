import { Arrow } from '@/components/arrow';
import { BrandIntro } from '@/components/brand-intro';
import { BrandMark } from '@/components/brand-mark';
import { Navigation } from '@/components/navigation';
import { SelectedWork } from '@/components/selected-work';
import { portfolio, projects } from '@/data/portfolio';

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
            <span>01 / Intro</span>
            <span className="hero-edition">Portfolio / 2026</span>
          </div>
          <div className="hero-main">
            <p className="hero-role metadata">Independent developer</p>
            <h1 id="hero-title" className="hero-line">
              Anis Rashiti<span className="name-period">.</span>
            </h1>
            <div className="hero-introduction">
              <p className="hero-description">
                Thoughtful websites.
                <br />
                Distinctive digital experiences.
              </p>
              <span className="hero-location metadata">
                Based in
                <br />
                <span>Prishtina, Kosovo</span>
              </span>
            </div>
          </div>
          <div className="hero-bottom">
            <a className="work-link" href="#work">
              <Arrow direction="down" />
              <span>
                Selected work{' '}
                <span className="work-count">
                  ({String(projects.length).padStart(2, '0')})
                </span>
              </span>
            </a>
            <span className="availability metadata">
              <i className="status-dot" />
              Available for selected projects
            </span>
          </div>
        </section>
        <SelectedWork />
        <section
          className="about page-gutter"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-label metadata">03 / About</div>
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
              <ul className="capabilities" aria-label="Capabilities">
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
            <span>04 / Contact</span>
            <span>Open to good ideas</span>
          </div>
          <a className="contact-composition" href={`mailto:${portfolio.email}`}>
            <h2 id="contact-title">
              Let’s build
              <br />
              <span>something good.</span>
            </h2>
            <span className="contact-arrow">
              <Arrow />
              <span className="metadata">Let’s talk</span>
            </span>
          </a>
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
        <span className="metadata">© 2026</span>
        <a className="back-top" href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </footer>
    </>
  );
}
