import { FileText, Lock, Video } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import moduleContent, { modulePageCopy } from '../data/moduleContent.js'
import { site } from '../data/site.js'
import { markNotesDownloaded } from '../lib/progress.js'
import NotFoundPage from './NotFoundPage.jsx'
import PageMetadata from './PageMetadata.jsx'
import VideoModal from './VideoModal.jsx'

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function TopicAction({ topic, type, copy, onWatch, onNotesDownloaded, waitingListUrl }) {
  if (!topic.free) {
    return (
      <button
        className="module-topic-action is-locked-action"
        type="button"
        aria-disabled="true"
        disabled={!waitingListUrl}
        aria-label={formatCopy(copy.lockedActionAria, { title: topic.title })}
        onClick={() => waitingListUrl && window.open(waitingListUrl, '_blank', 'noopener,noreferrer')}
      >
        <Lock aria-hidden="true" />
        <span>{copy.subscribersOnly}</span>
      </button>
    )
  }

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
  const moduleIndex = moduleContent.findIndex((item) => item.slug === slug)

  if (moduleIndex < 0) return <NotFoundPage />

  const module = moduleContent[moduleIndex]
  const copy = modulePageCopy.detail
  const freeTopicCount = module.topics.filter((topic) => topic.free).length
  const previousModule = moduleContent[moduleIndex - 1]
  const nextModule = moduleContent[moduleIndex + 1]
  const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(copy.waitingListMessage)}` : ''
  const lockedWaitingListUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(copy.lockedWaitingListMessage)}` : ''

  return (
    <>
      <PageMetadata metadata={module.metadata} />
      <section className="edu-feature-hero module-feature-hero">
        <div className="wrap">
          <nav className="module-breadcrumb" aria-label={copy.breadcrumbLabel}>
            <ol>
              <li><Link to="/program">{copy.programBreadcrumb}</Link></li>
              <li aria-current="page">{module.title}</li>
            </ol>
          </nav>
          <span className="tag">{modulePageCopy.programIndex.eyebrow}</span>
          <h1>{module.title}</h1>
          <p className="lead">{module.summary}</p>
          <div className="module-page-facts">
            <span>{formatCopy(copy.factsTopics, { count: module.topics.length })}</span>
            <span>{formatCopy(copy.factsFreeTopics, { count: freeTopicCount })}</span>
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
            {module.topics.map((topic, index) => (
              <li className="module-topic-row" key={topic.id}>
                <span className="module-topic-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="module-topic-main">
                  <div className="module-topic-title-line">
                    <h3>{topic.title}</h3>
                    {topic.duration && <span className="module-topic-duration">{topic.duration}</span>}
                  </div>
                  {topic.free ? (
                    <span className="module-topic-badge is-free">{copy.freeBadge}</span>
                  ) : (
                    <div className="module-topic-locked">
                      <span className="module-topic-badge is-locked">{copy.subscriptionBadge}</span>
                      <span className="module-topic-lock-text">
                        <Lock aria-hidden="true" />
                        {copy.lockedNotice}
                      </span>
                    </div>
                  )}
                </div>
                <div className={`module-topic-actions${topic.free ? '' : ' is-locked-actions'}`}>
                  {topic.free ? (
                    <>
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
                      <TopicAction topic={topic} type="notes" copy={copy} onNotesDownloaded={() => markNotesDownloaded(topic.id)} />
                    </>
                  ) : (
                    <TopicAction topic={topic} copy={copy} waitingListUrl={lockedWaitingListUrl} />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section module-subscription-section">
        <div className="wrap">
          <div className="module-subscription-banner">
            <div>
              <span className="tag">{copy.subscriptionStatus}</span>
              <h2>{site.subscription.headline}</h2>
              <p>{site.subscription.text}</p>
              {site.subscription.priceText && (
                <p className="module-subscription-price">
                  <span>{copy.priceLabel}</span> {site.subscription.priceText}
                </p>
              )}
            </div>
            {site.whatsapp && (
              <a
                className="btn solid"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.waitingListAria}
              >
                {copy.waitingListButton}
              </a>
            )}
          </div>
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
        />
      )}
    </>
  )
}