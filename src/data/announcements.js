import { getWhatsAppLink } from '../lib/contact.js'

const whatsappHref = getWhatsAppLink('Questions? Message us on WhatsApp')

const announcements = [
  {
    id: 'qubion-technology',
    text: 'QUBION Technology: building technology step by step',
  },
  {
    id: 'java-developer-program',
    text: 'QUBION Trainer is live: Java Developer Program is now open',
    href: '/trainer/java-developer',
  },
  {
    id: 'java-interview-audio',
    text: 'New: interview questions and answers in audio. Listen anywhere',
    href: '/trainer/java-developer/listen',
  },
  {
    id: 'practice-mcqs',
    text: 'Practise MCQs for Java, Software Testing and CTET',
    href: '/trainer',
  },
  {
    id: 'ctet-program',
    text: 'CTET Preparation Program is now on QUBION Trainer',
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