import { eduSiteCopy, educator } from '../data/site.js'

const initials = educator.name
  .trim()
  .split(/\s+/)
  .map((part) => part[0])
  .slice(0, 2)
  .join('')
  .toUpperCase()

export default function Educator() {
  return (
    <section className="section edu-educator-section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">{educator.sectionTag}</span>
          <h2>{educator.sectionHeading}</h2>
        </div>
        <article className="card edu-educator-card">
          <div className="edu-educator-avatar">
            {educator.photo ? (
              <img src={educator.photo} alt={educator.name} />
            ) : (
              <span role="img" aria-label={`${educator.name} initials`}>{initials}</span>
            )}
          </div>
          <div className="edu-educator-content">
            <h3>{educator.name}</h3>
            <p className="edu-educator-role">{educator.role}</p>
            <p>{educator.bio}</p>
            <ul className="ticks">
              {educator.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}