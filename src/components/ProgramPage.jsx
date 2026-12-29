import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, CircleCheck, Clock3, FileCode2, HelpCircle, Video } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { features, isProgramVisible, visiblePrograms } from '../config/rollout.js'
import { modulePageCopy } from '../data/programs/index.js'
import { getProgress } from '../lib/progress.js'
import { getSelectedProgram } from '../lib/programSelection.js'
import { buildWhatsAppHref } from '../utils/whatsapp.js'
import ProgramSwitcher from './ProgramSwitcher.jsx'
import PageMetadata from './PageMetadata.jsx'
import TrainerIdentity from './TrainerIdentity.jsx'

const howItWorks = [
  { label: 'Watch lectures', Icon: Video },
  { label: 'Read notes', Icon: BookOpen },
  { label: 'Practise MCQs', Icon: HelpCircle },
]

function parseDuration(duration) {
  const match = String(duration || '').trim().match(/^(?:(\d+)\s*(?:hours?|hrs?|h))?\s*(?:(\d+)\s*(?:minutes?|mins?|m))?$/i)
  if (!match || (!match[1] && !match[2])) return null
  return Number(match[1] || 0) * 60 + Number(match[2] || 0)
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return [hours ? `${hours} h` : '', remainingMinutes ? `${remainingMinutes} min` : '']
    .filter(Boolean)
    .join(' ')
}

function getModuleDuration(topics) {
  if (!topics.length) return ''
  const durations = topics.map((topic) => parseDuration(topic.duration))
  if (durations.some((duration) => duration === null)) return ''
  return formatDuration(durations.reduce((total, duration) => total + duration, 0))
}

function ProgressBar({ completed, total, label, compact = false }) {
  if (total < 1) return null

  return (
    <div className={`program-progress${compact ? ' is-compact' : ''}`}>
      <div
        className="program-progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
      >
        <span style={{ width: `${Math.min(100, (completed / total) * 100)}%` }} />
      </div>
      <p>{completed} of {total} free {compact ? 'completed' : 'topics completed'}</p>
    </div>
  )
}

export default function ProgramPage() {
  const [searchParams] = useSearchParams()
  const availablePrograms = visiblePrograms()
  const program = getSelectedProgram(searchParams.get('p'), availablePrograms)
  const isComingSoonProgram = program?.status === 'coming-soon'
  const notifyWhatsAppHref = isComingSoonProgram
    ? buildWhatsAppHref('Please tell me when the CTET Preparation Program starts.')
    : ''
  const moduleContent = program?.modules ?? []
  const copy = modulePageCopy.programIndex
  const moduleListingDescription = program
    ? `Explore the modules in the ${program.shortName} program.`
    : copy.description
  const allFreeTopics = moduleContent.flatMap((module) => module.topics
    .filter((topic) => topic.free)
    .map((topic) => ({ topic, module })))
  const [progress, setProgress] = useState(getProgress)
  const topicIds = new Set(moduleContent.flatMap((module) => module.topics.map((topic) => topic.id)))
  const isReturningStudent = features.progress && Object.keys(progress.opened || {}).some((topicId) => topicIds.has(topicId))
  const completedFreeTopics = allFreeTopics.filter(({ topic }) => Boolean(progress.completed?.[topic.id])).length
  const nextFreeTopic = allFreeTopics.find(({ topic }) => !progress.completed?.[topic.id])
  const metadata = useMemo(() => program ? ({
    title: `${program.name} | QUBION Trainer`,
    exactTitle: true,
    description: program.description,
  }) : null, [program])

  useEffect(() => {
    const updateProgress = () => setProgress(getProgress())
    const handleStorage = (event) => {
      if (!event || event.key === null || event.key === 'qubion-progress') updateProgress()
    }

    window.addEventListener('qubion-progress', updateProgress)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('qubion-progress', updateProgress)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  if (!program || !isProgramVisible(program.id)) return <section className="section"><div className="wrap">No programs are available right now.</div></section>

  return (
    <>
      <PageMetadata metadata={metadata} />
      <ProgramSwitcher programs={availablePrograms} selectedProgramId={program.id} basePath="/program" />
      <section className="edu-feature-hero">
        <div className="wrap">
          <nav className="program-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/trainer">Trainer</Link></li>
              <li aria-current="page">Program</li>
            </ol>
          </nav>
          <span className="tag">{program.category ? `${program.category} · ` : 'QUBION Trainer · '}{program.shortName} Program</span>
          <h1>{program.name}</h1>
          <p className="lead">{program.description}</p>
          {isComingSoonProgram && <p><small>CTET is conducted by CBSE. QUBION Trainer is not affiliated with CBSE or the Government of India.</small></p>}
          {notifyWhatsAppHref && <a className="btn solid" href={notifyWhatsAppHref} target="_blank" rel="noopener noreferrer">Notify me on WhatsApp</a>}
          <TrainerIdentity trainer={program.trainer} label="Taught by" showBio />
        </div>
      </section>

      {allFreeTopics.length > 0 && (
        <section className="section program-start-section" aria-labelledby="program-start-heading">
          <div className="wrap">
            <div className="program-start-bar">
              <div className="program-start-copy">
                <p className="program-section-kicker">Start here</p>
                <h2 id="program-start-heading">{isReturningStudent ? 'Continue learning' : 'Start with Module 01'}</h2>
                {isReturningStudent ? (
                  nextFreeTopic ? (
                    <p><strong>{nextFreeTopic.module.title}</strong><span> · {nextFreeTopic.topic.title}</span></p>
                  ) : <p>You have completed all free topics.</p>
                ) : <p>No signup needed.</p>}
              </div>
              {isReturningStudent ? (
                <div className="program-start-progress">
                  {nextFreeTopic ? (
                    <Link className="btn solid" to={`/program/${nextFreeTopic.module.slug}`}>
                      Continue <ArrowRight aria-hidden="true" />
                    </Link>
                  ) : null}
                  <ProgressBar
                    completed={completedFreeTopics}
                    total={allFreeTopics.length}
                    label="Free topics completed"
                  />
                </div>
              ) : (
                <Link className="btn solid" to={`/program/${moduleContent[0]?.slug || ''}`}>
                  Start with Module 01 <ArrowRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {!isComingSoonProgram && <section className="section program-how-section" aria-labelledby="program-how-heading">
        <div className="wrap">
          <h2 id="program-how-heading">How the program works</h2>
          <ul className="program-how-list">
            {howItWorks.map(({ label, Icon }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {!isComingSoonProgram && <section className="section program-free-section" aria-labelledby="program-free-heading">
        <div className="wrap">
          <div className="program-free-box">
            <div>
              <h2 id="program-free-heading">All learning is free</h2>
              <p>No subscription or sign-up is needed. Some videos and notes are still being added.</p>
            </div>
          </div>
        </div>
      </section>}

      <section className="section edu-course-catalog">
        <div className="wrap">
          <header className="edu-course-heading">
            <h2>{copy.heading}</h2>
            <p>{moduleListingDescription}</p>
          </header>
          <div className="grid edu-course-grid">
            {moduleContent.map((module, index) => {
              const number = String(index + 1).padStart(2, '0')
              const topics = Array.isArray(module.topics) ? module.topics : []
              const freeTopics = topics.filter((topic) => topic.free)
              const hasPreview = freeTopics.some((topic) => (
                (typeof topic.videoId === 'string' && topic.videoId.trim())
                || (typeof topic.notesFile === 'string' && topic.notesFile.trim())
              ))
              const duration = getModuleDuration(topics)
              const moduleCompleted = freeTopics.filter((topic) => Boolean(progress.completed?.[topic.id])).length
              const StatusIcon = hasPreview ? CircleCheck : Clock3

              return (
                <Link
                  className="card edu-course-card module-file-card module-index-card"
                  key={module.slug}
                  to={`/program/${module.slug}`}
                  aria-label={`Module ${number}: ${module.title}`}
                >
                  <div className="edu-course-card-top">
                    <span className="program-module-number">
                      <FileCode2 aria-hidden="true" />
                      <span>Module {number}</span>
                    </span>
                    <span className={`pill build program-status${hasPreview ? ' is-preview' : ''}`}>
                      <StatusIcon aria-hidden="true" />
                      <span>{hasPreview ? 'Preview available' : 'Coming soon'}</span>
                    </span>
                  </div>
                  <h3>{module.title}</h3>
                  {module.summary && <p>{module.summary}</p>}
                  <ul className="program-module-meta" aria-label={`${module.title} details`}>
                    {topics.length > 0 && <li>{topics.length} topics</li>}
                    {freeTopics.length > 0 && <li>{freeTopics.length} free</li>}
                    {duration && <li>{duration}</li>}
                  </ul>
                  {isReturningStudent && freeTopics.length > 0 && (
                    <ProgressBar
                      completed={moduleCompleted}
                      total={freeTopics.length}
                      label={`${module.title} free topics completed`}
                      compact
                    />
                  )}
                  <span className="edu-course-pathway-action">
                    <span>Open module</span>
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}