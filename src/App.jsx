import Waitlist from './components/Waitlist.jsx'
import content from './content.js'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={content.brand}>
          <span className="wordmark__mark" aria-hidden="true">
            P
          </span>
          <span>{content.brand}</span>
        </a>
        <nav
          className="site-nav"
          aria-label={content.accessibility.navigationLabel}
        >
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="site-nav__cta" href="#waitlist">
            {content.hero.cta}
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-section__glow" aria-hidden="true" />
          <div className="hero-section__content">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>
              {content.hero.titleLines.map((line) => (
                <span className="hero-section__title-line" key={line}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-section__description">
              {content.hero.description}
            </p>
            <a className="button button--primary" href="#waitlist">
              {content.hero.cta}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-cue__line" aria-hidden="true" />
            {content.hero.scrollLabel}
          </a>
        </section>

        <section className="content-section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">{content.about.eyebrow}</p>
            <h2>{content.about.title}</h2>
          </div>
          <div className="about-copy">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="demand-section" aria-labelledby="demand-title">
          <div className="demand-section__copy">
            <p className="eyebrow">{content.demand.eyebrow}</p>
            <h2 id="demand-title">{content.demand.title}</h2>
            <p>{content.demand.description}</p>
            <p className="demand-section__note">{content.demand.note}</p>
          </div>
          <div className="demand-marker">
            <span className="demand-marker__ornament" aria-hidden="true">
              ✳
            </span>
            <span>{content.demand.marker}</span>
          </div>
        </section>

        <section className="content-section benefits-section" id="benefits">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{content.benefits.eyebrow}</p>
            <h2>{content.benefits.title}</h2>
            <p>{content.benefits.description}</p>
          </div>
          <div className="benefit-grid">
            {content.benefits.items.map((item) => (
              <article className="benefit-card" key={item.number}>
                <span className="benefit-card__number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="content-section qualification-section"
          id="qualifications"
        >
          <div className="qualification-section__intro">
            <p className="eyebrow">{content.qualifications.eyebrow}</p>
            <h2>{content.qualifications.title}</h2>
            <p>{content.qualifications.description}</p>
          </div>
          <div className="qualification-list-wrap">
            <ul className="qualification-list">
              {content.qualifications.items.map((item) => (
                <li key={item}>
                  <span className="qualification-list__check" aria-hidden="true">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="qualification-note">
              {content.qualifications.note}
            </p>
          </div>
        </section>

        <section
          className="content-section how-it-works-section"
          aria-labelledby="how-it-works-title"
        >
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{content.howItWorks.eyebrow}</p>
            <h2 id="how-it-works-title">{content.howItWorks.title}</h2>
          </div>
          <div className="steps-grid">
            {content.howItWorks.steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-card__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="content-section faq-section"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2 id="faq-title">{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#top">
          <span className="wordmark__mark" aria-hidden="true">
            P
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer.copyright}</p>
      </footer>
    </>
  )
}

export default App
