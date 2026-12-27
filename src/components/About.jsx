import { Link } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'

export default function About() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="card">
          <picture>
            <source srcSet="/brand/logo-badge-512.webp" type="image/webp" />
            <img
              className="brand-badge about-brand-badge"
              src="/brand/logo-badge-512.png"
              width="512"
              height="512"
              alt="QUBION Technology logo"
              loading="lazy"
            />
          </picture>
          <span className="tag">{eduSiteCopy.aboutPage.productHeading}</span>
          <p>{eduSiteCopy.aboutPage.productStatement}</p>
        </article>
        <p className="about-careers-link"><Link to="/careers">Teach with us</Link></p>
      </div>
    </section>
  )
}