import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { getProgram } from '../../data/programs/index.js'
import { liveClasses } from '../../data/liveClasses.js'
import { getWhatsAppLink } from '../../lib/contact.js'

const dateTimeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

const dateTileFormat = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  day: '2-digit',
  month: 'short',
})

function getTodayInKolkata() {
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const date = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]))

  return `${date.year}-${date.month}-${date.day}`
}

function formatClassDate(date) {
  return dateTimeFormat.format(new Date(`${date}T12:00:00+05:30`))
}

function getDateTileParts(date) {
  const dateParts = dateTileFormat.formatToParts(new Date(`${date}T12:00:00+05:30`))
  return Object.fromEntries(dateParts.map(({ type, value }) => [type, value]))
}

function getDaysUntil(date, today) {
  return (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000
}

function getCountdownLabel(daysUntil) {
  if (daysUntil === 0) return 'Today'
  if (daysUntil === 1) return 'Tomorrow'
  return `In ${daysUntil} days`
}

function getSecureJoinLink(joinLink) {
  try {
    const url = new URL(joinLink)
    return url.protocol === 'https:' && url.hostname ? url.href : ''
  } catch {
    return ''
  }
}

function getCalendarLink(liveClass, program, module, moduleNumber, topic, topicNumber) {
  const startDate = liveClass.date.replaceAll('-', '')
  const endDate = new Date(Date.parse(`${liveClass.date}T00:00:00Z`) + 86400000).toISOString().slice(0, 10).replaceAll('-', '')
  const details = [
    `Module ${moduleNumber}: ${module.title}`,
    `Topic ${topicNumber}: ${topic.title}`,
    `Trainer: ${program.trainer.name}`,
    `Time: ${liveClass.time || 'Time to be announced'}`,
  ].join('\n')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Live class: ${program.name}`,
    dates: `${startDate}/${endDate}`,
    details,
  })

  return `https://calendar.google.com/calendar/render?${params}`
}

function getClassDetails(liveClass) {
  const program = getProgram(liveClass.programId)
  if (!program) return null

  const moduleIndex = program.modules.findIndex((module) => module.slug === liveClass.moduleSlug)
  if (moduleIndex < 0) return null

  const module = program.modules[moduleIndex]
  const topicIndex = module.topics.findIndex((topic) => topic.title === liveClass.topicTitle)
  if (topicIndex < 0) return null

  return {
    liveClass,
    program,
    module,
    moduleNumber: String(moduleIndex + 1).padStart(2, '0'),
    topic: module.topics[topicIndex],
    topicNumber: String(topicIndex + 1).padStart(2, '0'),
  }
}

export default function UpcomingLiveClasses() {
  const today = getTodayInKolkata()
  const upcomingClasses = liveClasses
    .map(getClassDetails)
    .filter((classDetails) => classDetails && classDetails.liveClass.date >= today)
    .sort((first, second) => first.liveClass.date.localeCompare(second.liveClass.date))
  const earliestDate = upcomingClasses[0]?.liveClass.date

  return (
    <section className="section home-live-classes-section home-reveal" aria-labelledby="home-live-classes-heading">
      <div className="wrap">
        <div className="sec-head home-live-classes-heading">
          <div className="home-live-classes-title-row">
            <span className="home-live-classes-live-label"><span className="home-live-classes-live-dot" aria-hidden="true" />LIVE</span>
            <h2 id="home-live-classes-heading">Upcoming live classes</h2>
          </div>
        </div>
        {upcomingClasses.length > 0 ? (
          <div className="home-live-classes-grid">
            {upcomingClasses.map(({ liveClass, program, module, moduleNumber, topic, topicNumber }) => {
              const formattedDate = formatClassDate(liveClass.date)
              const dateTileParts = getDateTileParts(liveClass.date)
              const countdownLabel = getCountdownLabel(getDaysUntil(liveClass.date, today))
              const reminderMessage = `Hi, please remind me about the live class for ${program.name}, ${module.title}, Topic ${topicNumber}: ${topic.title} on ${formattedDate}.`
              const whatsappHref = getWhatsAppLink(reminderMessage)
              const joinHref = getSecureJoinLink(liveClass.joinLink)
              const calendarHref = getCalendarLink(liveClass, program, module, moduleNumber, topic, topicNumber)
              const programTone = liveClass.programId === 'java-developer' ? 'java' : 'testing'

              return (
                <article className="card home-live-class-card" key={liveClass.id}>
                  <div className="home-live-class-date-tile" aria-hidden="true">
                    <span>{dateTileParts.weekday.toUpperCase()}</span>
                    <strong>{dateTileParts.day}</strong>
                    <span>{dateTileParts.month.toUpperCase()}</span>
                  </div>
                  <div className="home-live-class-summary">
                    <div className="home-live-class-badges">
                      <span className="home-live-class-chip">Live class</span>
                      {liveClass.date === earliestDate && <span className="home-live-class-chip home-live-class-next-chip">Next class</span>}
                      <span className="home-live-class-chip home-live-class-countdown"><Clock aria-hidden="true" />{countdownLabel}</span>
                    </div>
                    <time className="home-live-class-date" dateTime={liveClass.date}>{formattedDate}</time>
                    <span className={`home-live-class-program-tag home-live-class-program-tag--${programTone}`}>{program.shortName}</span>
                    <h3>{program.name}</h3>
                  </div>
                  <div className="home-live-class-details">
                    <p>Time: {liveClass.time || 'Time to be announced'}</p>
                    <p>Module {moduleNumber}: {module.title}</p>
                    <p>Topic {topicNumber}: {topic.title}</p>
                    <p>Trainer: {program.trainer.name}</p>
                  </div>
                  <div className="home-live-class-actions">
                    <Link className={`btn ${joinHref ? 'ghost' : 'solid'} sm`} to={`/program/${liveClass.moduleSlug}`}>View module</Link>
                    <a className="btn ghost sm" href={calendarHref} target="_blank" rel="noopener noreferrer">Add to calendar</a>
                    {whatsappHref ? (
                      <a className="btn ghost sm" href={whatsappHref} target="_blank" rel="noopener noreferrer">Remind me on WhatsApp</a>
                    ) : (
                      <Link className="btn ghost sm" to="/contact">Remind me on WhatsApp</Link>
                    )}
                    {joinHref && (
                      <a className="btn solid sm" href={joinHref} target="_blank" rel="noopener noreferrer">Join class</a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <p className="home-live-classes-empty">No upcoming live classes are scheduled right now.</p>
        )}
      </div>
    </section>
  )
}