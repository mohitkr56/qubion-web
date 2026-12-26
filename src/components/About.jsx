import { eduSiteCopy } from '../data/site.js'

export default function About() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="card">
          <span className="tag">{eduSiteCopy.aboutPage.productHeading}</span>
          <p>{eduSiteCopy.aboutPage.productStatement}</p>
        </article>
      </div>
    </section>
  )
}