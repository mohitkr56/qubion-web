import { steps } from '../data/site.js'

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">How we work</span>
          <h2>Four simple steps from idea to launch.</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="yr">STEP {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
