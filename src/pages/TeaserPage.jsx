import { Link } from 'react-router-dom'
import PageMetadata from '../components/PageMetadata.jsx'
import { getWhatsAppLink } from '../lib/contact.js'

export default function TeaserPage({ division }) {
  const message = `Hi, please notify me when ${division.name} starts.`
  const whatsappHref = getWhatsAppLink(message)
  const metadata = {
    title: `${division.name} | Coming soon`,
    description: division.description,
  }

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero division-hero">
        <div className="wrap">
          <span className="tag">Coming soon</span>
          <h1>{division.name}</h1>
          <p className="lead">{division.tagline}</p>
          <p className="division-description">{division.description}</p>
          <div className="cta">
            {whatsappHref ? (
              <a className="btn solid" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                Notify me on WhatsApp
              </a>
            ) : (
              <Link className="btn solid" to="/contact">Contact us</Link>
            )}
            <Link className="btn ghost" to="/">Back to Home</Link>
          </div>
        </div>
      </section>
    </>
  )
}