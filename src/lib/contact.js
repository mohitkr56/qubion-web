import { site } from '../data/site.js'

export function getWhatsAppLink(message) {
  const number = String(site.whatsapp || '').replace(/\D/g, '')
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : ''
}