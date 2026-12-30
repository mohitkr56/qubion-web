import { site } from '../data/site.js'

export function createUpiPaymentLink({ amount, program, topic }) {
  const note = `Notes ${program.shortName || program.name} ${topic.title}`
  const params = [
    ['pa', site.upiId],
    ['pn', site.upiName],
    ['am', amount],
    ['cu', 'INR'],
    ['tn', note],
  ]

  return `upi://pay?${params.map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`).join('&')}`
}

export function createNotesPaymentMessage({ amount, format, topic, program }) {
  return `Hi, I paid Rs ${amount} for ${format} notes: ${topic.title} (${program.name}). Transaction ID: `
}