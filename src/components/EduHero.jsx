import { eduHero } from '../data/site.js'

export default function EduHero() {
  return (
    <section className="edu-hero">
      <div className="wrap">
        <div>
          <h1>{eduHero.headline}</h1>
          <p className="lead">{eduHero.subtext}</p>
          <div className="cta">
            <a className="btn solid" href={eduHero.primaryButton.href}>{eduHero.primaryButton.text}</a>
            <a className="btn ghost" href={eduHero.secondaryButton.href}>{eduHero.secondaryButton.text}</a>
          </div>
        </div>
      </div>
    </section>
  )
}