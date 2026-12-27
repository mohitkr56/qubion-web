import DivisionContactButton from '../components/DivisionContactButton.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import { divisions } from '../data/divisions.js'
import { batches, subjects, teacher } from '../data/teaching.js'

const division = divisions.find((item) => item.id === 'teaching')
const metadata = {
  title: 'QUBION Teaching | Classroom-style learning',
  description: 'Learn about classroom-style teaching at QUBION. Subject and batch details are coming soon.',
}

function TeachingList({ items }) {
  if (!items.length) return <p className="division-empty">Details coming soon.</p>

  return (
    <ul className="division-item-list">
      {items.map((item) => <li key={typeof item === 'string' ? item : item.id}>{typeof item === 'string' ? item : item.title}</li>)}
    </ul>
  )
}

export default function Teaching() {
  const hasTeacherDetails = Object.values(teacher).some((value) => value.trim())

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero division-hero">
        <div className="wrap">
          <span className="tag">QUBION division</span>
          <h1>{division.name}</h1>
          <p className="lead">{division.tagline}</p>
          <p className="division-description">{division.description}</p>
          <div className="cta">
            <DivisionContactButton
              divisionName="QUBION Teaching"
              message="Hello QUBION Teaching, I would like to know when teaching details are available."
            />
          </div>
        </div>
      </section>

      <section className="section division-section" aria-labelledby="teaching-highlights-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="teaching-highlights-heading">What you will find here</h2>
          </div>
          <ul className="division-highlights">
            {division.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      </section>

      <section className="section division-section" aria-labelledby="teaching-teacher-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="teaching-teacher-heading">Teacher</h2></div>
          {hasTeacherDetails ? (
            <article className="card division-content-card">
              {teacher.name && <h3>{teacher.name}</h3>}
              {teacher.role && <p>{teacher.role}</p>}
              {teacher.bio && <p>{teacher.bio}</p>}
            </article>
          ) : <p className="division-empty">Details coming soon.</p>}
        </div>
      </section>

      <section className="section division-section" aria-labelledby="teaching-subjects-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="teaching-subjects-heading">Subjects</h2></div>
          <TeachingList items={subjects} />
        </div>
      </section>

      <section className="section division-section" aria-labelledby="teaching-batches-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="teaching-batches-heading">Batches</h2></div>
          <TeachingList items={batches} />
        </div>
      </section>

      <section className="section division-section">
        <div className="wrap">
          <article className="card division-coming-soon">
            <span className="pill later">Coming soon</span>
            <h2>Teaching details</h2>
            <p>Subjects, batches and other details will be shared when they are ready.</p>
          </article>
        </div>
      </section>
    </>
  )
}