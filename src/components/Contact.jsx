import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { eduSiteCopy, site } from '../data/site.js'
import { getWhatsAppLink } from '../lib/contact.js'

const copy = eduSiteCopy.contactPage
const needs = copy.needs

export default function Contact() {
  const [searchParams] = useSearchParams()
  const prefilledMessage = (searchParams.get('message') || '').slice(0, 500)
  const [name, setName] = useState('')
  const [need, setNeed] = useState(needs[0])
  const [message, setMessage] = useState(prefilledMessage)

  // Backend ki zaroorat nahi: form WhatsApp mein ready message khol deta hai.
  function handleSubmit(e) {
    e.preventDefault()
    const text =
      `${copy.whatsappGreeting.replace('{name}', name || '(name)')}\n` +
      `${copy.whatsappNeed.replace('{need}', need)}\n` +
      (message ? `${message}` : '')
    const url = getWhatsAppLink(text)
    if (!url) return
    window.open(url, '_blank', 'noopener')
  }

  const whatsappAvailable = Boolean(getWhatsAppLink(''))

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact">
          <div>
            <span className="tag">{copy.tag}</span>
            <h2>{copy.heading}</h2>
            <p>{whatsappAvailable ? copy.description : 'Phone and email details are hidden on this page.'}</p>
            <ul className="ticks">
              <li><strong>{copy.phoneLabel}:</strong> {site.phoneDisplay}</li>
              <li><strong>{copy.emailLabel}:</strong> {site.email}</li>
              <li><strong>{copy.locationLabel}:</strong> {site.city}</li>
            </ul>
          </div>

          {whatsappAvailable ? (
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
          ) : prefilledMessage ? (
            <div className="form contact-prefill">
              <label htmlFor="contact-prefilled-message">Message</label>
              <textarea id="contact-prefilled-message" rows="4" value={prefilledMessage} readOnly />
              <p>Copy this message and send it through a contact option when available.</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
