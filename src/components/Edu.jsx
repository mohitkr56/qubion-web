import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import eduFeatures from '../data/eduFeatures.js'

export function EduHero() {
  return (
    <section className="edu-hero">
      <div className="wrap edu-hero-grid">
        <div>
          <span className="tag">QUBION Edu &middot; IT careers</span>
          <h1>Build your IT career. <em>One step at a time.</em></h1>
          <p className="lead">QUBION Edu brings practical IT career pathways and daily practice in Java, web development, and React into one learning space.</p>
          <div className="cta">
            <a className="btn solid" href="/edu/courses">Explore IT pathways</a>
            <a className="btn ghost" href="/edu/daily-mcqs">Start free practice</a>
          </div>
        </div>
        <div className="edu-preview" aria-label="QUBION Edu platform features">
          <span className="edu-preview-label">IT CAREER LEARNING</span>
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
    document.title = 'QUBION Edu | IT Career Learning'
  }, [])

  return (
    <>
      <Header />
      <main id="top" className="edu-page">
        <EduHero />

        <section className="section edu-features">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">Made for IT learners</span>
              <h2>Build practical skills for your next role.</h2>
              <p>Explore role-focused pathways and daily practice for software development, web development, and other IT careers.</p>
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
              <span className="tag">Planned for IT learners</span>
              <h2>What IT role are you working toward?</h2>
              <p>Explore a planned pathway or tell us which IT skills you want to build.</p>
            </div>
            <a className="btn solid" href="/#contact">Get in touch</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}