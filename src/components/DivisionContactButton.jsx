import { Link } from 'react-router-dom'
import { getWhatsAppLink } from '../lib/contact.js'

export default function DivisionContactButton({ divisionName, message }) {
  const href = getWhatsAppLink(message)

  if (!href) {
    return (
      <div className="division-contact">
        <Link className="btn ghost" to="/contact">Contact us</Link>
      </div>
    )
  }

  return (
    <a className="btn ghost" href={href} target="_blank" rel="noopener noreferrer">
      Contact {divisionName}
    </a>
  )
}