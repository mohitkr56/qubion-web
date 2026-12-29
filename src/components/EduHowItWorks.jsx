import { features } from '../config/rollout.js'
import { eduHowItWorks } from '../data/site.js'

export default function EduHowItWorks() {
  return (
    <section className="section edu-how-it-works" aria-labelledby="edu-how-it-works-heading">
      <div className="wrap">
        <header className="edu-course-heading">
          <h2 id="edu-how-it-works-heading">{eduHowItWorks.heading}</h2>
        </header>
        <ol className="grid edu-how-steps">
          {eduHowItWorks.steps.filter((step) => features.progress || step.number !== '5').map((step) => (
            <li className="card edu-how-step" key={step.number}>
              <span className="edu-how-step-number">{step.number}</span>
              <h3>{step.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}