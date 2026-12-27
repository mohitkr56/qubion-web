import { eduSiteCopy, site } from '../data/site.js'

export default function WhatsAppButton() {
  const { message, label, button } = eduSiteCopy.whatsapp
  if (!site.whatsapp) return null

  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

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