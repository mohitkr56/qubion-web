import courseCatalog from '../data/courseCatalog.js'

export default function EduCourseCatalog() {
  return (
    <section className="section edu-course-catalog" aria-label="QUBION Edu course pathways">
      <div className="wrap">
        <div className="grid edu-course-pathways">
          {courseCatalog.filter((group) => group.path).map((group) => (
            <a className="card edu-course-pathway" href={group.path} aria-labelledby={`course-group-${group.id}`} key={group.id}>
              <span className="edu-course-eyebrow">Pathway {group.number} &middot; {group.eyebrow}</span>
              <h2 id={`course-group-${group.id}`}>{group.title}</h2>
              <p>{group.description}</p>
              <span className="edu-course-pathway-action">Explore pathway <span aria-hidden="true">&rarr;</span></span>
            </a>
          ))}
        </div>
        {courseCatalog.filter((group) => !group.path).map((group) => (
          <section className="edu-course-group" aria-labelledby={`course-group-${group.id}`} key={group.id}>
            <header className="edu-course-heading">
              <span className="edu-course-eyebrow">Pathway {group.number} &middot; {group.eyebrow}</span>
              <h2 id={`course-group-${group.id}`}>{group.title}</h2>
              <p>{group.description}</p>
            </header>
            <div className="grid edu-course-grid">
              {group.courses.map((course, index) => (
                <article className="card edu-course-card" key={course.title}>
                  <div className="edu-course-card-top">
                    <span className="edu-course-number">{group.number}.{String(index + 1).padStart(2, '0')}</span>
                    <span className="pill build">Planned pathway</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}