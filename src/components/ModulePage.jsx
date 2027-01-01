import { Video } from 'lucide-react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { features, isProgramVisible } from '../config/rollout.js'
import { getModuleBySlug, modulePageCopy } from '../data/programs/index.js'
import { formatDuration } from '../lib/duration.js'
import { getTopicVideoDuration, getTopicVideos } from '../lib/topicVideos.js'
import { markNotesDownloaded } from '../lib/progress.js'
import NotFoundPage from './NotFoundPage.jsx'
import PageMetadata from './PageMetadata.jsx'
import VideoModal from './VideoModal.jsx'
import TrainerIdentity from './TrainerIdentity.jsx'
import TopicNotesAction from './TopicNotesAction.jsx'
import JavaTrademarkNotice from './JavaTrademarkNotice.jsx'

const CommentsSection = import.meta.env.QUBION_COMMENTS_ENABLED
  ? lazy(() => import('./CommentsSection.jsx'))
  : null

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function TopicAction({ topic, type, copy, onWatch }) {
  if (type === 'watch') {
    const hasVideo = getTopicVideos(topic).length > 0

    if (!hasVideo) {
      return (
        <button
          className="module-topic-action is-disabled"
          type="button"
          disabled
          aria-disabled="true"
          aria-label={`${formatCopy(copy.watchAria, { title: topic.title })}${copy.actionStatusSeparator}Video soon`}
        >
          <Video aria-hidden="true" />
          <span>Video soon</span>
        </button>
      )
    }

    return (
      <button className="module-topic-action" type="button" onClick={onWatch} aria-label={formatCopy(copy.watchAria, { title: topic.title })}>
        <Video aria-hidden="true" />
        <span>{copy.watch}</span>
      </button>
    )
  }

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
  const videoCount = module.topics.reduce((count, topic) => count + getTopicVideos(topic).length, 0)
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
            <span>{module.topics.length} topics, {videoCount} {videoCount === 1 ? 'video' : 'videos'}</span>
          </div>
        </div>
      </section>

      <section className="section module-topics-section">
        <div className="wrap">
          <header className="edu-course-heading module-topics-heading">
            <h2>{copy.topicsHeading}</h2>
            {videoCount > 0 && <p>{copy.accessNote}</p>}
          </header>
          <ol className="module-topic-list">
            {module.topics.map((topic, index) => {
              const isTopicLocked = topic.locked === true
              const videos = getTopicVideos(topic)
              const durationSeconds = videos.length ? getTopicVideoDuration(topic) : topic.durationSeconds

              return (
                <li className="module-topic-row" id={topic.id} key={topic.id}>
                  <span className="module-topic-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="module-topic-main">
                    <div className="module-topic-title-line">
                      <h3>{topic.title}</h3>
                      {durationSeconds != null && <span className="module-topic-duration">
                        {formatDuration(durationSeconds)}
                        {videos.length > 1 && <span className="module-topic-parts">{videos.length} parts</span>}
                      </span>}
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
                            ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free && getTopicVideos(candidate).length > 0)
                            : null,
                          opener: event.currentTarget,
                        })}
                      />
                      <TopicNotesAction
                        topic={topic}
                        topicIndex={index}
                        program={program}
                        onNotesOpened={() => features.progress && markNotesDownloaded(topic.id)}
                      />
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
      {program.id === 'java-developer' && <JavaTrademarkNotice />}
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