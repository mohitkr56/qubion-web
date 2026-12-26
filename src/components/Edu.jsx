import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import eduFeatures from '../data/eduFeatures.js'

export default function Edu() {
  useEffect(() => {
    document.title = 'QUBION Edu | A platform for independent teachers'
  }, [])

  return (
    <>
      <Header />
      <main id="top" className="edu-page">
        <section className="edu-hero">
          <div className="wrap edu-hero-grid">
            <div>
              <span className="tag">QUBION products &middot; Building now</span>
              <h1>Teach your way. <em>All in one place.</em></h1>
              <p className="lead">QUBION Edu is being built for independent teachers who want to bring courses, daily practice, test series and payments together in one branded space.</p>
              <div className="cta">
                <a className="btn solid" href="/#contact">Talk to us about QUBION Edu</a>
                <a className="btn ghost" href="/#products">Back to products</a>
              </div>
            </div>
            <div className="edu-preview" aria-label="QUBION Edu platform features">
              <span className="edu-preview-label">ONE SPACE FOR LEARNING</span>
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

        <section className="section edu-features">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">Made for teachers</span>
              <h2>Everything learners need to keep moving.</h2>
              <p>One simple home for teaching, practice and course access, designed around the way independent teachers work.</p>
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
              <span className="tag">Early conversations welcome</span>
              <h2>Want QUBION Edu for your teaching?</h2>
              <p>Tell us what you teach and what your learners need. We’re shaping the platform now.</p>
            </div>
            <a className="btn solid" href="/#contact">Get in touch</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}