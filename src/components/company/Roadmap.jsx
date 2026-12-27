import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { features, getStatus, isVisible } from '../../config/rollout.js'
import { roadmap } from '../../data/company.js'

export default function Roadmap({ compact = false }) {
  if (!features.showRoadmap) return null

  const visibleStages = roadmap.filter((stage) => isVisible(stage.id))
  if (visibleStages.length < 2) return null

  if (compact) {
    return (
      <div className="roadmap-compact" aria-labelledby="home-roadmap-heading">
        <div className="roadmap-compact-heading">
          <h3 id="home-roadmap-heading">Our roadmap</h3>
          <Link to="/about#roadmap">See our roadmap</Link>
        </div>
        <ol className="roadmap-stage-chips">
          {visibleStages.map((stage) => {
            const isLive = getStatus(stage.id) === 'live'
            const label = isLive ? 'Now' : stage.label
            const statusText = isLive ? 'Live' : 'Coming soon'

            return (
              <li className={isLive ? 'is-now' : ''} key={stage.id} aria-label={`${label}: ${stage.title}, ${statusText}`}>
                <span>{label}</span>
                <span>{stage.title}</span>
                <span className="roadmap-stage-status">{statusText}</span>
              </li>
            )
          })}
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
          {visibleStages.map((stage, index) => {
            const isLive = getStatus(stage.id) === 'live'
            const label = isLive ? 'Now' : stage.label
            const statusText = isLive ? 'Live' : 'Coming soon'
            const items = stage.items.filter((item) => item !== 'Student dashboard' || features.login)

            return (
              <li className={`roadmap-stage${isLive ? ' is-now' : ''}`} key={stage.id} aria-label={`${label} stage, ${statusText}: ${stage.title}`}>
                <span className="roadmap-stage-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <article className="roadmap-stage-card">
                  <div className="roadmap-stage-labels">
                    <span className="roadmap-stage-label">{label}</span>
                    <span className={`roadmap-live-badge${isLive ? '' : ' is-coming-soon'}`}>{statusText}</span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <ul className="roadmap-stage-items">
                    {items.map((item) => (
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