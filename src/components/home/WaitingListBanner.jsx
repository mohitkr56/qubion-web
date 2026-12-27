import { Link } from 'react-router-dom'
import { getWhatsAppLink } from '../../lib/contact.js'

export default function WaitingListBanner({ copy }) {
  const href = getWhatsAppLink(copy.message)

  return (
    <section id="waiting-list" className="section home-waiting-list-section home-reveal" aria-labelledby="trainer-waiting-list-heading">
      <div className="wrap">
        <div className="home-waiting-list-banner trainer-final-banner">
          <div>
            <p className="division-source">From QUBION Trainer</p>
            <h2 id="trainer-waiting-list-heading">{copy.heading}</h2>
            <p>{copy.description}</p>
          </div>
          <div className="trainer-final-actions">
            <Link className="btn ghost" to="/practice">Start free practice</Link>
            {href ? (
              <a className="btn solid" href={href} target="_blank" rel="noopener noreferrer">{copy.button}</a>
            ) : (
              <Link className="btn solid" to="/contact">Contact us</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}