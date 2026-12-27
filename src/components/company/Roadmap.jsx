import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { roadmap } from '../../data/company.js'

export default function Roadmap({ compact = false }) {
  if (compact) {
    return (
      <div className="roadmap-compact" aria-labelledby="home-roadmap-heading">
        <div className="roadmap-compact-heading">
          <h3 id="home-roadmap-heading">Our roadmap</h3>
          <Link to="/about#roadmap">See our roadmap</Link>
        </div>
        <ol className="roadmap-stage-chips">
          {roadmap.map((stage) => (
            <li className={stage.status === 'now' ? 'is-now' : ''} key={stage.id} aria-label={`${stage.label}: ${stage.title}`}>
              <span>{stage.label}</span>
              <span>{stage.title}</span>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <section className="section roadmap-section" id="roadmap" aria-labelledby="roadmap-heading">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">QUBION Technology</span>
          <h2 id="roadmap-heading">Our roadmap</h2>
        </div>
        <ol className="roadmap-timeline">
          {roadmap.map((stage, index) => {
            const isNow = stage.status === 'now'

            return (
              <li className={`roadmap-stage${isNow ? ' is-now' : ''}`} key={stage.id} aria-label={`${stage.label} stage: ${stage.title}`}>
                <span className="roadmap-stage-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <article className="roadmap-stage-card">
                  <div className="roadmap-stage-labels">
                    <span className="roadmap-stage-label">{stage.label}</span>
                    {isNow && <span className="roadmap-live-badge">Live</span>}
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <ul className="roadmap-stage-items">
                    {stage.items.map((item) => (
                      <li key={item}><Check aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </article>
              </li>
            )
          })}
        </ol>
        <p className="roadmap-note">Plans can change. We build step by step and share only what is ready.</p>
      </div>
    </section>
  )
}