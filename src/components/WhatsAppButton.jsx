import { site } from '../data/site.js'

export default function WhatsAppButton() {
  const message = 'Hello QUBION Technology, I would like to know more.'
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <a
      className="btn solid whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with QUBION Technology on WhatsApp"
    >
      WhatsApp
    </a>
  )
}