import { ArrowUpRight, FileText, Video } from 'lucide-react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { features, isProgramVisible } from '../config/rollout.js'
import { getModuleBySlug, modulePageCopy } from '../data/programs/index.js'
import { markNotesDownloaded } from '../lib/progress.js'
import NotFoundPage from './NotFoundPage.jsx'
import PageMetadata from './PageMetadata.jsx'
import VideoModal from './VideoModal.jsx'
import TrainerIdentity from './TrainerIdentity.jsx'

const CommentsSection = import.meta.env.QUBION_COMMENTS_ENABLED
  ? lazy(() => import('./CommentsSection.jsx'))
  : null

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function TopicAction({ topic, type, copy, onWatch, onNotesDownloaded }) {
  if (type === 'watch') {
    return (
      <button className="module-topic-action" type="button" onClick={onWatch} aria-label={formatCopy(copy.watchAria, { title: topic.title })}>
        <Video aria-hidden="true" />
        <span>{copy.watch}</span>
      </button>
    )
  }

  const topicLabel = formatCopy(copy.notesAria, { title: topic.title })

  if (!topic.notesFile) {
    return (
      <button
        className="module-topic-action is-disabled"
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${topicLabel}${copy.actionStatusSeparator}${copy.notesComingSoon}`}
      >
        <FileText aria-hidden="true" />
        <span>{copy.notesComingSoon}</span>
      </button>
    )
  }

  return (
    <a
      className="module-topic-action"
      href={`${import.meta.env.BASE_URL}notes/${topic.notesFile}`}
      download
      onClick={onNotesDownloaded}
      aria-label={topicLabel}
    >
      <FileText aria-hidden="true" />
      <span>{copy.notes}</span>
    </a>
  )
}

export default function ModulePage() {
  const [activeVideo, setActiveVideo] = useState(null)
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const { slug } = useParams()
  const result = getModuleBySlug(slug)

  if (!result || !isProgramVisible(result.program.id)) return <NotFoundPage />

  const { program, module } = result
  const moduleIndex = program.modules.findIndex((item) => item.slug === slug)
  const copy = modulePageCopy.detail
  const metadata = module.metadata ?? {
    title: `${module.title} | ${program.name} | QUBION Trainer`,
    description: program.description,
  }
  const freeTopicCount = module.topics.filter((topic) => topic.free).length
  const previousModule = program.modules[moduleIndex - 1]
  const nextModule = program.modules[moduleIndex + 1]

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero module-feature-hero">
        <div className="wrap">
          <nav className="module-breadcrumb" aria-label={copy.breadcrumbLabel}>
            <ol>
              <li><Link to="/trainer">Trainer</Link></li>
              <li><Link to={`/trainer/${program.slug}/syllabus`}>{copy.programBreadcrumb}</Link></li>
              <li>{program.shortName}</li>
              <li aria-current="page">{module.title}</li>
            </ol>
          </nav>
          <span className="tag">QUBION Trainer · {program.shortName}</span>
          <h1>{module.title}</h1>
          {module.summary && <p className="lead">{module.summary}</p>}
          <TrainerIdentity trainer={program.trainer} compact />
          <div className="module-page-facts">
            <span>{formatCopy(copy.factsTopics, { count: module.topics.length })}</span>
          </div>
        </div>
      </section>

      <section
        className="section edu-course-catalog module-syllabus-section"
        style={{ '--program-accent': program.accent ?? 'var(--brand)' }}
        aria-labelledby="module-syllabus-heading"
      >
        <div className="wrap">
          <header className="edu-course-heading module-topics-heading">
            <h2 id="module-syllabus-heading">Program syllabus</h2>
            <p>Select a module to view its topics. The current module is highlighted.</p>
          </header>
          <div className="grid edu-course-grid">
            {program.modules.map((item, index) => {
              const isCurrentModule = item.slug === module.slug
              const number = String(index + 1).padStart(2, '0')

              return (
                <Link
                  className={`card edu-course-card module-file-card module-index-card${isCurrentModule ? ' is-active' : ''}`}
                  key={item.slug}
                  to={`/program/${item.slug}`}
                  aria-current={isCurrentModule ? 'page' : undefined}
                  aria-label={`Module ${number}: ${item.title}${isCurrentModule ? ', current module' : ''}`}
                >
                  <div className="edu-course-card-top">
                    <span className="program-module-number">Module {number}</span>
                    {isCurrentModule && <span className="module-current-label">Current module</span>}
                  </div>
                  <h3>{item.title}</h3>
                  {item.summary && <p>{item.summary}</p>}
                  <ul className="program-module-meta" aria-label={`${item.title} details`}>
                    {item.topics.length > 0 && <li>{item.topics.length} topics</li>}
                  </ul>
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

      <section className="section module-topics-section">
        <div className="wrap">
          <header className="edu-course-heading module-topics-heading">
            <h2>{copy.topicsHeading}</h2>
            <p>{copy.accessNote}</p>
          </header>
          <ol className="module-topic-list">
            {module.topics.map((topic, index) => {
              const isTopicLocked = topic.locked === true

              return (
                <li className="module-topic-row" id={topic.id} key={topic.id}>
                  <span className="module-topic-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="module-topic-main">
                    <div className="module-topic-title-line">
                      <h3>{topic.title}</h3>
                      {topic.duration && <span className="module-topic-duration">{topic.duration}</span>}
                    </div>
                    {isTopicLocked && <span className="module-topic-badge is-locked">Not available yet</span>}
                  </div>
                  {!isTopicLocked && (
                    <div className="module-topic-actions">
                      <TopicAction
                        topic={topic}
                        type="watch"
                        copy={copy}
                        onWatch={(event) => setActiveVideo({
                          topic,
                          moduleNumber: moduleIndex + 1,
                          nextTopic: topic.nextTopicId
                            ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free)
                            : null,
                          opener: event.currentTarget,
                        })}
                      />
                      <TopicAction topic={topic} type="notes" copy={copy} onNotesDownloaded={() => features.progress && markNotesDownloaded(topic.id)} />
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </section>


      <nav className="section module-navigation" aria-label={copy.moduleNavigationLabel}>
        <div className="wrap">
          {previousModule && (
            <Link
              className="module-navigation-link previous"
              to={`/program/${previousModule.slug}`}
              aria-label={formatCopy(copy.previousModuleAria, { title: previousModule.title })}
            >
              <span>{copy.previousModule}</span>
              <strong>{previousModule.title}</strong>
            </Link>
          )}
          {nextModule && (
            <Link
              className="module-navigation-link next"
              to={`/program/${nextModule.slug}`}
              aria-label={formatCopy(copy.nextModuleAria, { title: nextModule.title })}
            >
              <span>{copy.nextModule}</span>
              <strong>{nextModule.title}</strong>
            </Link>
          )}
        </div>
      </nav>
      {features.comments && freeTopicCount > 0 && CommentsSection && (
        <Suspense fallback={null}>
          <CommentsSection term={module.slug} title={module.title} />
        </Suspense>
      )}
      {activeVideo && (
        <VideoModal
          topic={activeVideo.topic}
          moduleNumber={activeVideo.moduleNumber}
          nextTopic={activeVideo.nextTopic}
          onNextTopic={(topic) => setActiveVideo((active) => active && ({
            ...active,
            topic,
            nextTopic: topic.nextTopicId
              ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free)
              : null,
          }))}
          onClose={closeVideo}
          returnFocusTo={activeVideo.opener}
          copy={copy}
          program={program}
        />
      )}
    </>
  )
}