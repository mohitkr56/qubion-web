import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import careers from '../data/careers.js'
import { site } from '../data/site.js'
import PageMetadata from '../components/PageMetadata.jsx'
import { getWhatsAppLink } from '../lib/contact.js'
import { buildCareerWhatsAppMessage, validateCareerApplication } from '../utils/careersApplication.js'

const metadata = {
  title: 'Teach Java with us | QUBION Trainer',
  description: 'Explore IT and non-IT teaching opportunities with QUBION Trainer.',
}

const detailSections = [
  { key: 'responsibilities', title: 'What you will do' },
  { key: 'requirements', title: 'What we look for' },
  { key: 'niceToHave', title: 'Nice to have' },
  { key: 'whatYouGet', title: 'What you get' },
]

const availableRoles = careers.filter((role) => role?.id && role?.title)
const backgrounds = [
  'IT professional',
  'Non-IT with teaching experience',
  'Student or fresher',
  'Career switcher',
]
const javaExperienceOptions = [
  'Less than 1 year',
  '1 to 3 years',
  'More than 3 years',
  'No Java experience yet',
]

function CareerRoleCard({ role, onApply }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = `careers-${role.id}-details`

  return (
    <article className="card careers-role-card">
      <header className="careers-role-header">
        <div>
          <span className="careers-audience-chip">{role.audience}</span>
          <h2>{role.title}</h2>
          <p>{role.summary}</p>
        </div>
        <div className="careers-role-facts" aria-label="Role details">
          <span>{role.type}</span>
          <span>{role.location}</span>
        </div>
      </header>
      <button className="btn solid careers-apply-button" type="button" onClick={() => onApply(role.id)}>
        Apply for this role
      </button>
      <div className="careers-details-disclosure">
        <button
          className="careers-details-toggle"
          type="button"
          aria-expanded={detailsOpen}
          aria-controls={detailsId}
          onClick={() => setDetailsOpen((open) => !open)}
        >
          {detailsOpen ? 'Hide role details' : 'Show role details'}
        </button>
        <div className="careers-detail-grid" id={detailsId} hidden={!detailsOpen}>
          {detailSections.map(({ key, title }) => (
            <section className="careers-detail-section" key={key}>
              <h3>{title}</h3>
              <ul className="ticks">
                {role[key].map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}

function CareersApplicationForm({ selectedRoleId, onRoleChange }) {
  const [values, setValues] = useState({
    name: '',
    background: '',
    yearsOfJavaExperience: '',
    resumeLink: '',
    agreed: false,
  })
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')
  const idPrefix = 'careers'
  const role = availableRoles.find((item) => item.id === selectedRoleId)
  const resumeHelpId = `${idPrefix}-resume-help`
  const resumeErrorId = `${idPrefix}-resume-error`
  const nameErrorId = `${idPrefix}-name-error`
  const agreementErrorId = `${idPrefix}-agreement-error`
  const roleErrorId = `${idPrefix}-role-error`
  const backgroundErrorId = `${idPrefix}-background-error`
  const email = String(site.email || '').trim()
  const emailParts = email.split(/[@.]/)
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    && !emailParts.some((part) => /^x+$/i.test(part))
  const whatsappAvailable = Boolean(getWhatsAppLink(''))

  const updateValue = (event) => {
    const { name, value, checked, type } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFeedback('')
  }

  const handleRoleChange = (event) => {
    onRoleChange(event.target.value)
    setErrors((current) => ({ ...current, roleId: '' }))
    setFeedback('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const application = { ...values, roleId: selectedRoleId }
    const nextErrors = validateCareerApplication(application, availableRoles)
    setErrors(nextErrors)

    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      const fieldIds = {
        roleId: 'role',
        background: 'background',
        name: 'name',
        resumeLink: 'resume-link',
        agreed: 'agreed',
      }
      document.getElementById(`${idPrefix}-${fieldIds[firstInvalidField]}`)?.focus()
      setFeedback('Please check the highlighted fields.')
      return
    }

    const whatsappUrl = getWhatsAppLink(buildCareerWhatsAppMessage({
      name: values.name,
      resumeLink: values.resumeLink,
      roleTitle: role?.title,
      background: values.background,
      yearsOfJavaExperience: values.yearsOfJavaExperience,
    }))

    if (!whatsappUrl) return

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setFeedback('Your application is ready to send in WhatsApp.')
  }

  const emailSubject = encodeURIComponent(`Application: ${role?.title || ''}`)
  const emailBody = encodeURIComponent(`Hello QUBION Trainer,\n\nI would like to apply for the ${role?.title || 'teaching'} role. Please find my resume attached as a PDF.\n\nThank you.`)
  const emailHref = `mailto:${email}?subject=${emailSubject}&body=${emailBody}`

  return (
    <div className="careers-application" aria-labelledby={`${idPrefix}-application-heading`}>
      <h3 id={`${idPrefix}-application-heading`}>Application details{role ? ` for ${role.title}` : ''}</h3>
      <aside className="careers-privacy" aria-labelledby={`${idPrefix}-privacy-heading`}>
        <h4 id={`${idPrefix}-privacy-heading`}>How we use your details</h4>
        <p>We use your details only to review your application.</p>
        <p>We do not sell or share them.</p>
        <p>Contact us to request deletion of your details at any time.</p>
      </aside>
      {whatsappAvailable ? <form className="form careers-application-form" noValidate onSubmit={handleSubmit}>
        <div className="careers-field">
          <label htmlFor={`${idPrefix}-role`}>Role you are applying for *</label>
          <select
            id={`${idPrefix}-role`}
            name="roleId"
            value={selectedRoleId}
            onChange={handleRoleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.roleId)}
            aria-describedby={roleErrorId}
          >
            <option value="">Select a role</option>
            {availableRoles.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <p className="careers-field-error" id={roleErrorId} aria-live="polite">{errors.roleId}</p>
        </div>

        <div className="careers-field">
          <label htmlFor={`${idPrefix}-background`}>Your background *</label>
          <select
            id={`${idPrefix}-background`}
            name="background"
            value={values.background}
            onChange={updateValue}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.background)}
            aria-describedby={backgroundErrorId}
          >
            <option value="">Select your background</option>
            {backgrounds.map((background) => <option key={background} value={background}>{background}</option>)}
          </select>
          <p className="careers-field-error" id={backgroundErrorId} aria-live="polite">{errors.background}</p>
        </div>

        <div className="careers-field">
          <label htmlFor={`${idPrefix}-java-experience`}>Years of Java experience (optional)</label>
          <select
            id={`${idPrefix}-java-experience`}
            name="yearsOfJavaExperience"
            value={values.yearsOfJavaExperience}
            onChange={updateValue}
          >
            <option value="">Choose if you wish</option>
            {javaExperienceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>

        <div className="careers-field">
          <label htmlFor={`${idPrefix}-name`}>Your name *</label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={updateValue}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={nameErrorId}
          />
          <p className="careers-field-error" id={nameErrorId} aria-live="polite">{errors.name}</p>
        </div>

        <div className="careers-field">
          <label htmlFor={`${idPrefix}-resume-link`}>Resume link *</label>
          <input
            id={`${idPrefix}-resume-link`}
            name="resumeLink"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="Google Drive, Dropbox or LinkedIn link"
            value={values.resumeLink}
            onChange={updateValue}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.resumeLink)}
            aria-describedby={`${resumeHelpId} ${resumeErrorId}`}
          />
          <p className="careers-field-help" id={resumeHelpId}>On Google Drive, set sharing to 'Anyone with the link can view' before pasting the link.</p>
          <p className="careers-field-error" id={resumeErrorId} aria-live="polite">{errors.resumeLink}</p>
        </div>

        <div className="careers-consent-field">
          <input
            id={`${idPrefix}-agreed`}
            name="agreed"
            type="checkbox"
            checked={values.agreed}
            onChange={updateValue}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.agreed)}
            aria-describedby={agreementErrorId}
          />
          <div>
            <label htmlFor={`${idPrefix}-agreed`}>I agree that QUBION Trainer may use these details only to review my application.</label>
            <p className="careers-field-error" id={agreementErrorId} aria-live="polite">{errors.agreed}</p>
          </div>
        </div>

        <button className="btn solid" type="submit">Send application</button>
        <p className="careers-form-note">Your details open in WhatsApp. We do not store them on this site. Please send resumes only as links or by email.</p>
        <p className="careers-submit-feedback" role="status" aria-live="polite">{feedback}</p>
      </form> : <Link className="btn solid" to="/contact">Contact us</Link>}
      {hasEmail && (
        <a className="btn ghost careers-email-button" href={emailHref}>
          <Mail aria-hidden="true" focusable="false" />
          <span>Prefer email? Send your resume by email</span>
        </a>
      )}
    </div>
  )
}

export default function Careers() {
  const [selectedRoleId, setSelectedRoleId] = useState(availableRoles[0]?.id || '')

  const handleApply = (roleId) => {
    setSelectedRoleId(roleId)
    document.getElementById('careers-application')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    document.getElementById('careers-role')?.focus({ preventScroll: true })
  }

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero careers-hero">
        <div className="wrap">
          <span className="tag">QUBION Trainer · Careers</span>
          <h1>Teach Java with us</h1>
          <p className="lead">Whether you come from IT or from teaching, there is a place to help beginners become Java developers.</p>
        </div>
      </section>

      <section className="section careers-section">
        <div className="wrap">
          <div className="careers-role-list">
            <div className="careers-audience-strip" aria-label="We welcome different backgrounds">
              <span>IT background welcome</span>
              <span>Non-IT background welcome</span>
            </div>
            {availableRoles.map((role) => (
              <CareerRoleCard key={role.id} role={role} onApply={handleApply} />
            ))}

            <section className="careers-hiring" aria-labelledby="careers-hiring-heading">
              <h2 id="careers-hiring-heading">How hiring works</h2>
              <ol className="careers-hiring-steps">
                <li>
                  <span className="careers-step-number">1</span>
                  <div><h3>Apply</h3><p>Choose a role and share your details.</p></div>
                </li>
                <li>
                  <span className="careers-step-number">2</span>
                  <div><h3>Short chat</h3><p>Talk about your experience and what you enjoy teaching.</p></div>
                </li>
                <li>
                  <span className="careers-step-number">3</span>
                  <div><h3>Demo round</h3><p>Instructor: explain one Java topic. Associate: explain any simple topic in your own words.</p></div>
                </li>
                <li>
                  <span className="careers-step-number">4</span>
                  <div><h3>Start</h3><p>Discuss the next steps with the team.</p></div>
                </li>
              </ol>
              <p className="careers-compensation-note">Compensation is discussed after the demo round.</p>
            </section>

            {availableRoles.length > 0 && (
              <section className="careers-application-section" id="careers-application" aria-labelledby="careers-application-title">
                <h2 id="careers-application-title">Apply to QUBION Trainer</h2>
                <CareersApplicationForm selectedRoleId={selectedRoleId} onRoleChange={setSelectedRoleId} />
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  )
}