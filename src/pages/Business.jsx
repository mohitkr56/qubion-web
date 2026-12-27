import DivisionContactButton from '../components/DivisionContactButton.jsx'
import { divisions } from '../data/divisions.js'
import PageMetadata from '../components/PageMetadata.jsx'

const metadata = {
  title: 'QUBION Business | Software and business solutions',
  description: 'Business websites and custom software from QUBION Business.',
}

const division = divisions.find((item) => item.id === 'business')

export default function Business() {
  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero business-hero">
        <div className="wrap">
          <span className="tag">QUBION division</span>
          <h1>{division.name}</h1>
          <p className="lead">{division.tagline}</p>
          <p className="division-description">{division.description}</p>
          <div className="cta">
            <DivisionContactButton
              divisionName="QUBION Business"
              message="Hello QUBION Business, I would like to know about your software and business solutions."
            />
          </div>
        </div>
      </section>

      <section className="section division-section" aria-labelledby="business-highlights-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="business-highlights-heading">What you will find here</h2></div>
          <ul className="division-highlights">
            {division.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      </section>

      <section className="section division-section">
        <div className="wrap">
          <article className="card division-coming-soon">
            <span className="pill later">Coming soon</span>
            <h2>More about our software work</h2>
            <p>More details about software and business projects will be shared when they are ready.</p>
          </article>
        </div>
      </section>
    </>
  )
}