import { Link } from 'react-router-dom'
import { packages, site } from '../data/site.js'
import { getWhatsAppLink } from '../lib/contact.js'

export default function Packages() {
  return (
    <section id="packages" className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">Packages</span>
          <h2>Choose a package to get started.</h2>
        </div>
        <div className="grid">
          {packages.map((pkg) => {
            const message = `Hello ${site.name}, I'm interested in the ${pkg.name} package.`
            const href = getWhatsAppLink(message)

            return (
              <article className="card" key={pkg.name}>
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <ul className="ticks">
                  {pkg.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p>{pkg.price}</p>
                {href ? (
                  <a className="btn solid" href={href} target="_blank" rel="noopener noreferrer">
                    Choose this
                  </a>
                ) : <Link className="btn solid" to="/contact">Contact us</Link>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}