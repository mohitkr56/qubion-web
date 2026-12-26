import { services } from '../data/site.js'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">Services</span>
          <h2>What we can build or teach you.</h2>
          <p>Clear scope, clear price, and work you can see early.</p>
        </div>
        <div className="grid">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="ticks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
