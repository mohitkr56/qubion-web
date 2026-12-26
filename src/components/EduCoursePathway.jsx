import { Link } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'

export default function EduCoursePathway({ pathway }) {
  const copy = eduSiteCopy.program

  return (
    <>
      <section className="edu-feature-hero">
        <div className="wrap">
          <Link className="edu-back-link" to="/">&larr; {copy.homeLink}</Link>
          <span className="tag">{copy.eyebrow}</span>
          <h1>{pathway.title}</h1>
          <p className="lead">{pathway.description}</p>
          <div className="cta">
            <Link className="btn solid" to="/contact">{copy.askButton}</Link>
            <Link className="btn ghost" to="/practice">{copy.practiceButton}</Link>
          </div>
        </div>
      </section>

      <section className="section edu-course-catalog">
        <div className="wrap">
          <header className="edu-course-heading">
            <span className="edu-course-eyebrow">{pathway.eyebrow}</span>
            <h2>{copy.modulesHeading}</h2>
            <p>{copy.modulesDescription}</p>
          </header>
          <div className="grid edu-course-grid">
            {pathway.courses.map((course, index) => (
              <article className="card edu-course-card module-file-card" key={course.title}>
                <div className="edu-course-card-top">
                  <span className="module-file-tab">{copy.moduleFileLabel.replace('{number}', String(index + 1).padStart(2, '0'))}</span>
                  <span className="pill build">{copy.plannedLabel}</span>
                </div>
                <h3>{course.title}</h3>
                <ol className="module-code-lines">
                  {course.topics.map((topic, topicIndex) => (
                    <li key={topic}><span aria-hidden="true">{String(topicIndex + 1).padStart(2, '0')}</span><span>{topic}</span></li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edu-cta-section">
        <div className="wrap edu-cta">
          <div>
            <span className="tag">{copy.closingEyebrow}</span>
            <h2>{copy.closingHeading}</h2>
            <p>{copy.closingDescription}</p>
          </div>
          <Link className="btn solid" to="/contact">{copy.contactButton}</Link>
        </div>
      </section>
    </>
  )
}