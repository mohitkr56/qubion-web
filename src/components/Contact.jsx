import { useState } from 'react'
import { eduSiteCopy, site } from '../data/site.js'

const copy = eduSiteCopy.contactPage
const needs = copy.needs

export default function Contact() {
  const [name, setName] = useState('')
  const [need, setNeed] = useState(needs[0])
  const [message, setMessage] = useState('')

  // Backend ki zaroorat nahi: form WhatsApp mein ready message khol deta hai.
  function handleSubmit(e) {
    e.preventDefault()
    const text =
      `${copy.whatsappGreeting.replace('{name}', name || '(name)')}\n` +
      `${copy.whatsappNeed.replace('{need}', need)}\n` +
      (message ? `${message}` : '')
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact">
          <div>
            <span className="tag">{copy.tag}</span>
            <h2>{copy.heading}</h2>
            <p>{copy.description}</p>
            <ul className="ticks">
              <li><strong>{copy.phoneLabel}:</strong> <a href={`tel:${site.phoneDisplay.replace(/[^\d+]/g, '')}`}>{site.phoneDisplay}</a></li>
              <li><strong>{copy.emailLabel}:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><strong>{copy.locationLabel}:</strong> {site.city}</li>
            </ul>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label htmlFor="name">{copy.yourName}</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={copy.namePlaceholder} autoComplete="name" />

            <label htmlFor="need">{copy.needLabel}</label>
            <select id="need" value={need} onChange={(e) => setNeed(e.target.value)}>
              {needs.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>

            <label htmlFor="message">{copy.messageLabel}</label>
            <textarea id="message" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={copy.messagePlaceholder} />

            <button className="btn solid" type="submit">{copy.sendButton}</button>
          </form>
        </div>
      </div>
    </section>
  )
}
