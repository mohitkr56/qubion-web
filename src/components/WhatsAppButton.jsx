import { eduSiteCopy } from '../data/site.js'
import { getWhatsAppLink } from '../lib/contact.js'

export default function WhatsAppButton() {
  const { message, label, button } = eduSiteCopy.whatsapp
  const href = getWhatsAppLink(message)
  if (!href) return null

  return (
    <a
      className="btn solid whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {button}
    </a>
  )
}