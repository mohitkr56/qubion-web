import { Link } from 'react-router-dom'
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

function getSecureJoinLink(joinLink) {
  try {
    const url = new URL(joinLink)
    return url.protocol === 'https:' && url.hostname ? url.href : ''
  } catch {
    return ''
  }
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

  if (upcomingClasses.length === 0) return null

  return (
    <section className="section home-live-classes-section home-reveal" aria-labelledby="home-live-classes-heading">
      <div className="wrap">
        <div className="sec-head home-live-classes-heading">
          <h2 id="home-live-classes-heading">Upcoming live classes</h2>
        </div>
        <div className="home-live-classes-grid">
          {upcomingClasses.map(({ liveClass, program, module, moduleNumber, topic, topicNumber }) => {
            const formattedDate = formatClassDate(liveClass.date)
            const reminderMessage = `Hi, please remind me about the live class for ${program.name}, ${module.title}, Topic ${topicNumber}: ${topic.title} on ${formattedDate}.`
            const whatsappHref = getWhatsAppLink(reminderMessage)
            const joinHref = getSecureJoinLink(liveClass.joinLink)

            return (
              <article className="card home-live-class-card" key={liveClass.id}>
                <span className="home-live-class-chip">Live class</span>
                <time className="home-live-class-date" dateTime={liveClass.date}>{formattedDate}</time>
                <h3>{program.name}</h3>
                <div className="home-live-class-details">
                  <p>Time: {liveClass.time || 'Time to be announced'}</p>
                  <p>Module {moduleNumber}: {module.title}</p>
                  <p>Topic {topicNumber}: {topic.title}</p>
                  <p>Trainer: {program.trainer.name}</p>
                </div>
                <div className="home-live-class-actions">
                  <Link className="btn ghost sm" to={`/program/${liveClass.moduleSlug}`}>View module</Link>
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
      </div>
    </section>
  )
}