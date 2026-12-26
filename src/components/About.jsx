import { about } from '../data/site.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">About</span>
          <h2>Meet the person behind QUBION Technology.</h2>
        </div>
        <article className="card">
          <h3>{about.name}</h3>
          <p>{about.role}</p>
          <p>{about.bio}</p>
          <ul className="ticks">
            {about.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}