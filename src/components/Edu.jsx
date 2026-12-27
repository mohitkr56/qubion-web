import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import eduFeatures from '../data/eduFeatures.js'

export function EduHero() {
  return (
    <section className="edu-hero">
      <div className="wrap edu-hero-grid">
        <div>
          <span className="tag">QUBION Trainer &middot; Java Developer Program</span>
          <h1>Build your Java skills. <em>One step at a time.</em></h1>
          <p className="lead">QUBION Trainer offers free Java practice and a planned Java Developer Program.</p>
          <div className="cta">
            <a className="btn solid" href="/edu/courses">Explore the program</a>
            <a className="btn ghost" href="/edu/daily-mcqs">Start free practice</a>
          </div>
        </div>
        <div className="edu-preview" aria-label="QUBION Trainer platform features">
          <span className="edu-preview-label">JAVA DEVELOPER LEARNING</span>
          {eduFeatures.map((feature, index) => (
            <a className="edu-preview-item" href={`/edu/${feature.slug}`} key={feature.slug}>
              <span className="edu-preview-number">0{index + 1}</span>
              <span className="edu-preview-title">{feature.linkTitle}</span>
              <span className="edu-preview-arrow" aria-hidden="true">&rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Edu() {
  useEffect(() => {
    document.title = 'QUBION Trainer | Java Developer Program'
  }, [])

  return (
    <>
      <Header />
      <main id="top" className="edu-page">
        <EduHero />

        <section className="section edu-features">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">Made for Java learners</span>
              <h2>Build practical Java development skills.</h2>
              <p>Explore the planned Java Developer Program and practise Java concepts with free starter question sets.</p>
            </div>
            <div className="grid">
              {eduFeatures.map((feature, index) => (
                <a className="card edu-feature edu-feature-link" href={`/edu/${feature.slug}`} key={feature.slug}>
                  <span className="edu-feature-number">0{index + 1}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <span className="card-action">Explore {feature.linkTitle} &rarr;</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="edu-cta-section">
          <div className="wrap edu-cta">
            <div>
              <span className="tag">Planned Java program</span>
              <h2>Working toward a Java developer role?</h2>
              <p>Explore the planned program or tell us which Java skills you want to build.</p>
            </div>
            <a className="btn solid" href="/#contact">Get in touch</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}