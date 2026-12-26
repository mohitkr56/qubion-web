import { useState } from 'react'
import { site } from '../data/site.js'

const needs = ['Business website', 'Custom software', 'Java training', 'Online presence setup', 'Something else']

export default function Contact() {
  const [name, setName] = useState('')
  const [need, setNeed] = useState(needs[0])
  const [message, setMessage] = useState('')

  // Backend ki zaroorat nahi: form WhatsApp mein ready message khol deta hai.
  function handleSubmit(e) {
    e.preventDefault()
    const text =
      `Hello ${site.name}, my name is ${name || '(name)'}.\n` +
      `I am interested in: ${need}.\n` +
      (message ? `${message}` : '')
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact">
          <div>
            <span className="tag">Contact</span>
            <h2>Tell us what you need. We reply on WhatsApp.</h2>
            <p>The first conversation is free. Share your idea and we will suggest the simplest way to start.</p>
            <ul className="details">
              <li><span>PHONE</span>{site.phoneDisplay}</li>
              <li><span>EMAIL</span>{site.email}</li>
              <li><span>LOCATION</span>{site.city}</li>
            </ul>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" />

            <label htmlFor="need">I need</label>
            <select id="need" value={need} onChange={(e) => setNeed(e.target.value)}>
              {needs.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>

            <label htmlFor="message">Details (optional)</label>
            <textarea id="message" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us a little about your business" />

            <button className="btn solid" type="submit">Send on WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  )
}
