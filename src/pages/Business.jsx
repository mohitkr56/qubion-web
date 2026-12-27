import { useState } from 'react'
import { site } from '../data/site.js'
import { trainingOffers } from '../data/company.js'
import PageMetadata from '../components/PageMetadata.jsx'

const metadata = {
  title: 'For business and institutes | QUBION Edu',
  description: 'Practical Java training for colleges, institutes, and company teams.',
}

const steps = [
  'Enquiry',
  'Short call to understand your needs',
  'Proposal and schedule',
  'Training and follow-up practice',
]

const reasons = [
  'Hands-on Java content',
  'Practice MCQs after every module',
  'Flexible online or on-site format',
]

const initialValues = {
  name: '',
  organisation: '',
  organisationType: '',
  phone: '',
  email: '',
  learners: '',
  message: '',
}

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.organisation.trim()) errors.organisation = 'Please enter your organisation name.'
  if (!/^\d{10}$/.test(values.phone.trim())) errors.phone = 'Enter a 10-digit phone number.'
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address or leave this blank.'
  }

  return errors
}

export default function Business() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFeedback('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setWhatsappUrl('')

    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      document.getElementById(`business-${firstInvalidField}`)?.focus()
      setFeedback('Please check the highlighted fields.')
      return
    }

    const whatsappNumber = String(site.whatsapp || '').replace(/\D/g, '')
    if (!whatsappNumber) {
      setFeedback('Thanks for your enquiry. WhatsApp is not configured on this site, so your details were not sent or stored.')
      return
    }

    const message = [
      'Business training enquiry',
      `Name: ${values.name.trim()}`,
      `Organisation: ${values.organisation.trim()}`,
      `Organisation type: ${values.organisationType || 'Not specified'}`,
      `Phone/WhatsApp: ${values.phone.trim()}`,
      `Email: ${values.email.trim() || 'Not shared'}`,
      `Expected learners: ${values.learners || 'Not specified'}`,
      `Message: ${values.message.trim() || 'Not provided'}`,
    ].join('\n')
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setFeedback('Thanks. Your enquiry is ready to send in WhatsApp.')
  }

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero business-hero">
        <div className="wrap">
          <span className="tag">For business and institutes</span>
          <h1>Training for colleges and teams</h1>
          <p className="lead">Practical Java training, taught by working developers.</p>
          <div className="cta">
            <a className="btn solid" href="#business-enquiry">Send an enquiry</a>
          </div>
        </div>
      </section>

      <section className="section business-section" aria-labelledby="business-offers-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="business-offers-heading">Training options</h2>
          </div>
          <div className="grid business-offer-grid">
            {trainingOffers.map((offer) => (
              <article className="card business-offer-card" key={offer.id}>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section business-section" aria-labelledby="business-process-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="business-process-heading">How it works</h2>
          </div>
          <ol className="steps business-steps">
            {steps.map((step, index) => (
              <li key={step}>
                <span className="yr">0{index + 1}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section business-section" aria-labelledby="business-why-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="business-why-heading">Why QUBION Edu</h2>
          </div>
          <div className="grid business-reasons-grid">
            {reasons.map((reason) => (
              <article className="card business-reason-card" key={reason}>
                <h3>{reason}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section business-enquiry-section" id="business-enquiry" aria-labelledby="business-enquiry-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="business-enquiry-heading">Tell us what you need</h2>
            <p>Share a few details so we can understand your training needs.</p>
          </div>
          <form className="form business-form" noValidate onSubmit={handleSubmit}>
            <div className="business-field">
              <label htmlFor="business-name">Name *</label>
              <input
                id="business-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={updateValue}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby="business-name-error"
              />
              <p className="business-field-error" id="business-name-error" aria-live="polite">{errors.name}</p>
            </div>

            <div className="business-field">
              <label htmlFor="business-organisation">Organisation name *</label>
              <input
                id="business-organisation"
                name="organisation"
                type="text"
                autoComplete="organization"
                value={values.organisation}
                onChange={updateValue}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.organisation)}
                aria-describedby="business-organisation-error"
              />
              <p className="business-field-error" id="business-organisation-error" aria-live="polite">{errors.organisation}</p>
            </div>

            <div className="business-field">
              <label htmlFor="business-organisationType">Organisation type</label>
              <select id="business-organisationType" name="organisationType" value={values.organisationType} onChange={updateValue}>
                <option value="">Choose an organisation type</option>
                <option>College</option>
                <option>Company</option>
                <option>Training institute</option>
                <option>Other</option>
              </select>
            </div>

            <div className="business-field">
              <label htmlFor="business-phone">Phone/WhatsApp *</label>
              <input
                id="business-phone"
                name="phone"
                type="text"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={10}
                value={values.phone}
                onChange={updateValue}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby="business-phone-error"
              />
              <p className="business-field-error" id="business-phone-error" aria-live="polite">{errors.phone}</p>
            </div>

            <div className="business-field">
              <label htmlFor="business-email">Email (optional)</label>
              <input
                id="business-email"
                name="email"
                type="text"
                autoComplete="email"
                value={values.email}
                onChange={updateValue}
                aria-invalid={Boolean(errors.email)}
                aria-describedby="business-email-error"
              />
              <p className="business-field-error" id="business-email-error" aria-live="polite">{errors.email}</p>
            </div>

            <div className="business-field">
              <label htmlFor="business-learners">Expected number of learners</label>
              <select id="business-learners" name="learners" value={values.learners} onChange={updateValue}>
                <option value="">Choose a range</option>
                <option>Under 20</option>
                <option>20-50</option>
                <option>50-100</option>
                <option>100+</option>
              </select>
            </div>

            <div className="business-field business-field-wide">
              <label htmlFor="business-message">Message (optional)</label>
              <textarea
                id="business-message"
                name="message"
                rows="5"
                maxLength={500}
                value={values.message}
                onChange={updateValue}
                aria-describedby="business-message-count"
              />
              <span className="business-character-count" id="business-message-count">{values.message.length}/500 characters</span>
            </div>

            <button className="btn solid business-field-wide" type="submit">Send enquiry</button>
            <p className="business-form-note business-field-wide">
              {site.whatsapp
                ? 'Your details open in WhatsApp. We do not store them on this site.'
                : 'We do not store your details on this site. WhatsApp is not configured yet, so enquiries cannot open right now.'}
            </p>
            <p className="business-submit-feedback business-field-wide" aria-live="polite">{feedback}</p>
            {whatsappUrl && (
              <a className="business-open-whatsapp business-field-wide" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                If WhatsApp did not open, open the enquiry here.
              </a>
            )}
          </form>
        </div>
      </section>
    </>
  )
}