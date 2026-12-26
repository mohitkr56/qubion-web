import { Link } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'
import PageMetadata from './PageMetadata.jsx'

export default function NotFoundPage() {
  const copy = eduSiteCopy.notFound

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.notFound} />
      <section className="section">
        <div className="wrap">
          <h1>{copy.heading}</h1>
          <p>{copy.description}</p>
          <div className="cta">
            <Link className="btn solid" to="/">{copy.homeButton}</Link>
          </div>
        </div>
      </section>
    </>
  )
}