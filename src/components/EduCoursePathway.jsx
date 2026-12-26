import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function EduCoursePathway({ pathway }) {
  useEffect(() => {
    document.title = `${pathway.eyebrow} | QUBION Edu`
  }, [pathway])

  return (
    <>
      <Header />
      <main id="top" className="edu-page">
        <section className="edu-feature-hero">
          <div className="wrap">
            <a className="edu-back-link" href="/edu/courses">&larr; All course pathways</a>
            <span className="tag">QUBION Edu &middot; Pathway {pathway.number}</span>
            <h1>{pathway.title}</h1>
            <p className="lead">{pathway.description}</p>
            <div className="cta">
              <a className="btn solid" href="/#contact">Talk to us about this pathway</a>
              <a className="btn ghost" href="/edu/courses">Explore all courses</a>
            </div>
          </div>
        </section>

        <section className="section edu-course-catalog">
          <div className="wrap">
            <header className="edu-course-heading">
              <span className="edu-course-eyebrow">{pathway.eyebrow}</span>
              <h2>{pathway.semesters ? 'Representative B.Tech CSE syllabus' : 'Courses in this pathway'}</h2>
              <p>
                {pathway.semesters
                  ? 'This eight-semester outline is a general reference. Subject names, order, and electives vary by university, regulation, and specialization; follow your institution’s official syllabus.'
                  : 'Explore the programs designed to support your next learning goal.'}
              </p>
            </header>
            {pathway.semesters ? (
              <div className="grid edu-semester-grid">
                {pathway.semesters.map((semester, index) => (
                  <article className="card edu-semester-card" key={semester.name}>
                    <div className="edu-course-card-top">
                      <span className="edu-course-number">{pathway.number}.{String(index + 1).padStart(2, '0')}</span>
                      <span className="pill build">Semester outline</span>
                    </div>
                    <h3>{semester.name}</h3>
                    <ul>
                      {semester.subjects.map((subject) => <li key={subject}>{subject}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid edu-course-grid">
                {pathway.courses.map((course, index) => (
                  <article className="card edu-course-card" key={course.title}>
                    <div className="edu-course-card-top">
                      <span className="edu-course-number">{pathway.number}.{String(index + 1).padStart(2, '0')}</span>
                      <span className="pill build">Planned pathway</span>
                    </div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="edu-cta-section">
          <div className="wrap edu-cta">
            <div>
              <span className="tag">QUBION Edu is building now</span>
              <h2>Take the next step in your learning.</h2>
              <p>Tell us what you are working toward and what support you need.</p>
            </div>
            <a className="btn solid" href="/#contact">Get in touch</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}