import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import EduCourseCatalog from './EduCourseCatalog.jsx'
import EduDailyMcqs from './EduDailyMcqs.jsx'

export default function EduFeature({ feature }) {
  useEffect(() => {
    document.title = `${feature.linkTitle} | QUBION Edu`
  }, [feature])

  return (
    <>
      <Header />
      <main id="top" className="edu-page">
        <section className="edu-feature-hero">
          <div className="wrap">
            <a className="edu-back-link" href="/edu">&larr; QUBION Edu overview</a>
            {['test-series', 'payments'].includes(feature.slug) && (
              <span className="tag">Coming soon</span>
            )}
            <span className="tag">
              {feature.slug === 'courses' ? 'QUBION Edu · Java Developer Program' : `QUBION Edu · Feature 0${feature.index}`}
            </span>
            <h1>{feature.heading}</h1>
            <p className="lead">{feature.description}</p>
            <div className="cta">
              {feature.slug === 'daily-mcqs' ? (
                <>
                  <a className="btn solid" href="#daily-practice">Start a practice set</a>
                  <a className="btn ghost" href="/edu/courses">Explore Java Developer Program</a>
                </>
              ) : (
                <>
                  <a className="btn solid" href="/#contact">Talk to us about QUBION Edu</a>
                  <a className="btn ghost" href="/edu">Back to QUBION Edu</a>
                </>
              )}
            </div>
          </div>
        </section>

        {feature.slug === 'courses' ? (
          <EduCourseCatalog />
        ) : feature.slug === 'daily-mcqs' ? (
          <EduDailyMcqs />
        ) : (
          <section className="section edu-feature-details">
            <div className="wrap">
              <div className="sec-head">
                <span className="tag">Built around Java learning</span>
                <h2>{feature.linkTitle}, made more straightforward.</h2>
                <p>{feature.text}</p>
              </div>
              <div className="grid">
                {feature.points.map((point, index) => (
                  <article className="card edu-feature" key={point}>
                    <span className="edu-feature-number">0{index + 1}</span>
                    <p>{point}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="edu-cta-section">
          <div className="wrap edu-cta">
            <div>
              <span className="tag">QUBION Edu is building now</span>
              <h2>Build toward a Java developer role.</h2>
              <p>Tell us which Java skills you want to build and what would help you progress.</p>
            </div>
            <a className="btn solid" href="/edu">Explore QUBION Edu</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}