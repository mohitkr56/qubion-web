import { Copy, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { site } from '../data/site.js'
import { pricing } from '../data/pricing.js'
import { createNotesPaymentMessage, createUpiPaymentLink } from '../lib/notesPayment.js'
import { getWhatsAppLink } from '../lib/contact.js'

const paymentOptions = [
  { id: 'read', label: 'Read online', price: pricing.notesRead },
  { id: 'download', label: 'Download', price: pricing.notesDownload },
]

function hasTouchInput() {
  return typeof window !== 'undefined'
    && (navigator.maxTouchPoints > 0
      || 'ontouchstart' in window
      || window.matchMedia?.('(pointer: coarse)')?.matches)
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.append(field)
  field.select()
  const copied = document.execCommand('copy')
  field.remove()
  if (!copied) throw new Error('Copy failed')
}

export default function PaidNotesModal({ topic, program, onClose, returnFocusTo }) {
  const [selectedOption, setSelectedOption] = useState('read')
  const [isTouch, setIsTouch] = useState(hasTouchInput)
  const [qrCode, setQrCode] = useState('')
  const [qrError, setQrError] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  const dialogId = useId()
  const selectedPayment = paymentOptions.find((option) => option.id === selectedOption) ?? paymentOptions[0]
  const paymentLink = createUpiPaymentLink({ amount: selectedPayment.price, program, topic })
  const whatsappLink = getWhatsAppLink(createNotesPaymentMessage({
    amount: selectedPayment.price,
    format: selectedPayment.label,
    topic,
    program,
  }))

  useEffect(() => {
    setIsTouch(hasTouchInput())
  }, [])

  useEffect(() => {
    if (isTouch) return undefined

    let active = true
    setQrCode('')
    setQrError(false)
    import('qrcode').then(({ default: QRCode }) => QRCode.toDataURL(paymentLink, {
      width: 200,
      margin: 1,
      color: { dark: '#0B1530', light: '#FFFFFF' },
    })).then((dataUrl) => {
      if (active) setQrCode(dataUrl)
    }).catch(() => {
      if (active) setQrError(true)
    })

    return () => {
      active = false
    }
  }, [isTouch, paymentLink])

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    const closeButton = document.getElementById(`${dialogId}-close`)
    document.body.style.overflow = 'hidden'
    closeButton?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const dialog = document.getElementById(dialogId)
        const focusable = Array.from(dialog?.querySelectorAll('button:not([disabled]), a[href], input:not([disabled])') ?? [])
        if (!focusable.length) {
          event.preventDefault()
          dialog?.focus()
          return
        }

        const activeIndex = focusable.indexOf(document.activeElement)
        if (event.shiftKey && activeIndex <= 0) {
          event.preventDefault()
          focusable[focusable.length - 1].focus()
        } else if (!event.shiftKey && (activeIndex === -1 || activeIndex === focusable.length - 1)) {
          event.preventDefault()
          focusable[0].focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
      if (returnFocusTo?.isConnected) returnFocusTo.focus()
    }
  }, [dialogId, onClose, returnFocusTo])

  const handleCopyUpiId = async () => {
    try {
      await copyText(site.upiId)
      setCopyMessage('UPI ID copied.')
    } catch {
      setCopyMessage('Could not copy the UPI ID. You can select it above.')
    }
  }

  return (
    <div
      className="video-modal-backdrop paid-notes-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="video-modal-dialog paid-notes-dialog"
        id={dialogId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${dialogId}-title`}
        tabIndex={-1}
      >
        <header className="video-modal-header">
          <div>
            <h2 id={`${dialogId}-title`}>Notes: {topic.title}</h2>
            <p className="video-modal-meta">{program.name}</p>
          </div>
          <button
            className="video-modal-close"
            id={`${dialogId}-close`}
            type="button"
            onClick={onClose}
            aria-label="Close notes payment"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <div className="video-modal-content paid-notes-content">
          <fieldset className="paid-notes-options">
            <legend>Choose notes format</legend>
            {paymentOptions.map((option) => (
              <label className="paid-notes-option" key={option.id}>
                <input
                  type="radio"
                  name={`${dialogId}-format`}
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={() => setSelectedOption(option.id)}
                />
                <span>{option.label}: Rs {option.price}</span>
              </label>
            ))}
          </fieldset>

          <section className="paid-notes-step" aria-labelledby={`${dialogId}-pay-heading`}>
            <h3 id={`${dialogId}-pay-heading`}>Step 1 · Pay with UPI</h3>
            {isTouch ? (
              <a className="btn solid paid-notes-upi-button" href={paymentLink}>
                Pay Rs {selectedPayment.price} with UPI
              </a>
            ) : (
              <div className="paid-notes-desktop-payment">
                <div className="paid-notes-qr" aria-label={`UPI payment QR code for Rs ${selectedPayment.price}`}>
                  {qrCode && <img src={qrCode} alt={`Scan to pay Rs ${selectedPayment.price} for ${topic.title} notes`} />}
                  {!qrCode && !qrError && <span>Preparing QR code…</span>}
                  {qrError && <span>QR unavailable. Copy the UPI ID and enter payment details in your app.</span>}
                </div>
                <div className="paid-notes-upi-details">
                  <span className="paid-notes-upi-label">UPI ID</span>
                  <strong>{site.upiId}</strong>
                  <button className="btn ghost paid-notes-copy-button" type="button" onClick={handleCopyUpiId}>
                    <Copy aria-hidden="true" />Copy UPI ID
                  </button>
                  <span className="paid-notes-amount">Amount: Rs {selectedPayment.price}</span>
                  <span className="visually-hidden" role="status" aria-live="polite">{copyMessage}</span>
                </div>
              </div>
            )}
          </section>

          <section className="paid-notes-step" aria-labelledby={`${dialogId}-proof-heading`}>
            <h3 id={`${dialogId}-proof-heading`}>Step 2 · Send proof</h3>
            <a className="btn solid paid-notes-proof-button" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Send payment screenshot on WhatsApp
            </a>
          </section>

          <p className="paid-notes-disclaimer">
            Notes are sent to you on WhatsApp after the payment is confirmed. Digital notes cannot be returned once sent.
          </p>
        </div>
      </section>
    </div>
  )
}