import careers from '../data/careers.js'
import PageMetadata from '../components/PageMetadata.jsx'

const metadata = {
  title: 'Careers | QUBION Edu',
  description: 'Explore teaching opportunities with QUBION Edu.',
}

const detailSections = [
  { key: 'responsibilities', title: 'What you will do' },
  { key: 'requirements', title: 'What you will need' },
  { key: 'niceToHave', title: 'Nice to have' },
  { key: 'whatYouGet', title: 'What you get' },
]

export default function Careers() {
  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero careers-hero">
        <div className="wrap">
          <span className="tag">QUBION Edu · Careers</span>
          <h1>Teach Java with us.</h1>
          <p className="lead">Help beginners learn Java through clear lessons and useful practice.</p>
        </div>
      </section>

      <section className="section careers-section">
        <div className="wrap">
          <div className="careers-role-list">
            {careers.map((role) => (
              <article className="card careers-role-card" key={role.id}>
                <header className="careers-role-header">
                  <div>
                    <h2>{role.title}</h2>
                    <p>{role.summary}</p>
                  </div>
                  <div className="careers-role-facts" aria-label="Role details">
                    <span>{role.type}</span>
                    <span>{role.location}</span>
                  </div>
                </header>
                <div className="careers-detail-grid">
                  {detailSections.map(({ key, title }) => (
                    <section className="careers-detail-section" key={key}>
                      <h3>{title}</h3>
                      <ul className="ticks">
                        {role[key].map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </section>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}