import { getWhatsAppLink } from '../lib/contact.js'

const whatsappHref = getWhatsAppLink('Questions? Message us on WhatsApp')

const announcements = [
  {
    id: 'java-foundations-live',
    text: 'First Java lecture is live: What is Java and the JVM',
    href: '/program/java-foundations',
  },
  {
    id: 'ctet-program',
    text: 'New: CTET Preparation Program is now on QUBION Trainer',
    href: '/trainer/ctet-preparation',
  },
  {
    id: 'whatsapp-questions',
    text: 'Questions? Message us on WhatsApp',
    ...(whatsappHref ? { href: whatsappHref } : {}),
  },
]

export function getKolkataDate() {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`
}

export function getActiveAnnouncements(today = getKolkataDate()) {
  return announcements.filter(({ start, end }) => (!start || start <= today) && (!end || end >= today))
}

export default announcements