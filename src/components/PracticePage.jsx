import { eduSiteCopy } from '../data/site.js'
import EduDailyMcqs from './EduDailyMcqs.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function PracticePage() {
  const copy = eduSiteCopy.practicePage

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.practice} />
      <section className="edu-feature-hero">
        <div className="wrap">
          <span className="tag">{copy.eyebrow}</span>
          <h1>{copy.heading}</h1>
          <p className="lead">{copy.description}</p>
        </div>
      </section>
      <EduDailyMcqs />
    </>
  )
}