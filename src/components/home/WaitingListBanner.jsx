import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getWhatsAppLink } from '../../lib/contact.js'

export default function WaitingListBanner({ copy }) {
  const [whatsappNumber, setWhatsappNumber] = useState('')
  const message = whatsappNumber.trim()
    ? `${copy.message}\nMy WhatsApp number is ${whatsappNumber.trim()}.`
    : copy.message
  const href = getWhatsAppLink(message)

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
            <label className="visually-hidden" htmlFor="waiting-list-whatsapp">WhatsApp number</label>
            <input
              id="waiting-list-whatsapp"
              className="home-waiting-list-phone"
              type="tel"
              name="whatsappNumber"
              inputMode="tel"
              autoComplete="tel"
              maxLength={32}
              placeholder="Your WhatsApp number"
              value={whatsappNumber}
              onChange={(event) => setWhatsappNumber(event.target.value)}
            />
            <Link className="btn ghost" to="/practice">Start practice</Link>
            {href ? (
              <a className="btn solid home-waiting-list-cta" href={href} target="_blank" rel="noopener noreferrer">{copy.button}</a>
            ) : (
              <Link className="btn solid home-waiting-list-cta" to="/contact">Contact us</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}