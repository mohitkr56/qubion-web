import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import courseCatalog from '../data/courseCatalog.js'
import moduleContent, { modulePageCopy } from '../data/moduleContent.js'
import { eduSiteCopy } from '../data/site.js'
import PageMetadata from './PageMetadata.jsx'

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

export default function ProgramPage() {
  const pathway = courseCatalog[0]
  const copy = modulePageCopy.programIndex

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.program} />
      <section className="edu-feature-hero">
        <div className="wrap">
          <Link className="edu-back-link" to="/">&larr; {copy.backLink}</Link>
          <span className="tag">{copy.eyebrow}</span>
          <h1>{pathway.title}</h1>
          <p className="lead">{pathway.description}</p>
        </div>
      </section>

      <section className="section edu-course-catalog">
        <div className="wrap">
          <header className="edu-course-heading">
            <h2>{copy.heading}</h2>
            <p>{copy.description}</p>
          </header>
          <div className="grid edu-course-grid">
            {moduleContent.map((module, index) => (
              <Link
                className="card edu-course-card module-file-card module-index-card"
                key={module.slug}
                to={`/program/${module.slug}`}
                aria-label={formatCopy(copy.openModuleAria, { title: module.title })}
              >
                <div className="edu-course-card-top">
                  <span className="module-file-tab">
                    {formatCopy(copy.moduleFileLabel, { number: String(index + 1).padStart(2, '0') })}
                  </span>
                  <span className="pill build">{copy.plannedLabel}</span>
                </div>
                <h2>{module.title}</h2>
                <p>{module.summary}</p>
                <span className="edu-course-pathway-action">
                  <span>{copy.openModule}</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}