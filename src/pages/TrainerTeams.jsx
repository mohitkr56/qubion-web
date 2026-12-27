import { Link } from 'react-router-dom'
import PageMetadata from '../components/PageMetadata.jsx'

const metadata = {
  title: 'Java training for colleges and teams | QUBION Trainer',
  description: 'We are just getting started with Java training. Contact us to discuss what a college or team needs.',
}

export default function TrainerTeams() {
  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero business-hero">
        <div className="wrap">
          <h1>Java training for colleges and teams</h1>
          <p className="lead">We are just getting started with Java training. If your college or team is interested, tell us what you need and we will reply.</p>
          <h2>You can ask us about</h2>
          <ul className="division-highlights">
            <li>A short Java workshop</li>
            <li>Practice material for students</li>
            <li>A plan that fits your group</li>
          </ul>
          <Link className="btn solid" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  )
}