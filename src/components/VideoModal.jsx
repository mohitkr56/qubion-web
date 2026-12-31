import { Check, Headphones, Video, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { features } from '../config/rollout.js'
import { eduSiteCopy } from '../data/site.js'
import { formatDuration } from '../lib/duration.js'
import { getTopicVideoDuration, getTopicVideos } from '../lib/topicVideos.js'
import { getProgress, markCompleted, markOpened, markNotesDownloaded, unmarkCompleted } from '../lib/progress.js'

export default function VideoModal({ topic, moduleNumber, nextTopic, onNextTopic, onClose, returnFocusTo, copy, program }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const partButtonRefs = useRef([])
  const previousTopicIdRef = useRef(topic.id)
  const [videoSelection, setVideoSelection] = useState({ topicId: topic.id, index: 0 })
  const [isCompleted, setIsCompleted] = useState(() => features.progress && Boolean(getProgress().completed[topic.id]))
  const videos = getTopicVideos(topic)
  const activeVideoIndex = videoSelection.topicId === topic.id
    ? Math.min(videoSelection.index, Math.max(0, videos.length - 1))
    : 0
  const activeVideo = videos[activeVideoIndex]
  const durationSeconds = videos.length ? getTopicVideoDuration(topic) : topic.durationSeconds
  const completionCopy = eduSiteCopy.dashboard

  useEffect(() => {
    setVideoSelection({ topicId: topic.id, index: 0 })
  }, [topic.id])

  useEffect(() => {
    if (!features.progress) return undefined
    const syncCompletion = () => setIsCompleted(Boolean(getProgress().completed[topic.id]))
    const handleStorage = (event) => {
      if (!event || event.key === null || event.key === 'qubion-progress') syncCompletion()
    }

    window.addEventListener('qubion-progress', syncCompletion)
    window.addEventListener('storage', handleStorage)
    if (topic.free) markOpened(topic.id)
    syncCompletion()
    return () => {
      window.removeEventListener('qubion-progress', syncCompletion)
      window.removeEventListener('storage', handleStorage)
    }
  }, [topic.id, topic.free])

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const focusable = Array.from(dialogRef.current?.querySelectorAll('button:not([disabled]):not([aria-disabled="true"]), a[href], iframe, [tabindex]:not([tabindex="-1"])') ?? [])
        if (!focusable.length) {
          event.preventDefault()
          dialogRef.current?.focus()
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
  }, [onClose, returnFocusTo])

  useEffect(() => {
    if (previousTopicIdRef.current !== topic.id) {
      previousTopicIdRef.current = topic.id
      closeButtonRef.current?.focus()
    }
  }, [topic.id])

  const handleNextTopic = () => {
    onNextTopic(nextTopic)
    closeButtonRef.current?.focus()
  }

  const handlePartKeyDown = (event, index) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + videos.length) % videos.length
    setVideoSelection({ topicId: topic.id, index: nextIndex })
    partButtonRefs.current[nextIndex]?.focus()
  }

  const selectPart = (index) => setVideoSelection({ topicId: topic.id, index })

  return (
    <div
      className="video-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="video-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={topic.title}
        tabIndex={-1}
        ref={dialogRef}
      >
        <header className="video-modal-header">
          <div>
            <h2>{topic.title}</h2>
            <p className="video-modal-meta">
              {copy.moduleLabel} {String(moduleNumber).padStart(2, '0')}
              {durationSeconds != null && ` · ${formatDuration(durationSeconds)}`}
              {program?.trainer?.name && ` · Trainer: ${program.trainer.name}`}
            </p>
          </div>
          <button className="video-modal-close" type="button" onClick={onClose} aria-label={copy.closeVideo} ref={closeButtonRef}>
            <X aria-hidden="true" />
          </button>
        </header>
        <div className="video-modal-content">
          {activeVideo ? (
            <div className="video-modal-player">
              {videos.length > 1 && (
                <div className="video-modal-parts" role="group" aria-label="Video parts">
                  {videos.map((video, index) => {
                    const partDuration = formatDuration(video.seconds).replace(/ min$/, '')
                    return (
                      <button
                        className={`video-modal-part-button${index === activeVideoIndex ? ' is-active' : ''}`}
                        type="button"
                        key={`${video.id}-${index}`}
                        aria-pressed={index === activeVideoIndex}
                        onClick={() => selectPart(index)}
                        onKeyDown={(event) => handlePartKeyDown(event, index)}
                        ref={(element) => { partButtonRefs.current[index] = element }}
                      >
                        {video.title}{partDuration ? ` · ${partDuration}` : ''}
                      </button>
                    )
                  })}
                </div>
              )}
              <div className="video-modal-media">
                <iframe
                  key={`${topic.id}-${activeVideo.id}`}
                  className="video-modal-iframe"
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0&modestbranding=1`}
                  title={`${topic.title}${activeVideo.title ? ` · ${activeVideo.title}` : ''}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="video-modal-video-caption">
                <strong>{topic.title}</strong>
                {activeVideo.title && <span>{activeVideo.title}</span>}
              </div>
            </div>
          ) : (
            <div className="video-modal-placeholder">
              <Video aria-hidden="true" />
              <p>{copy.videoComingSoon}</p>
              <span>This lecture will be uploaded soon. You can read the summary below.</span>
            </div>
          )}
          {topic.free && (
            <p className="video-modal-tip">
              <Headphones aria-hidden="true" />
              <span>Use headphones for a better experience.</span>
            </p>
          )}
          {topic.summary && (
            <section className="video-modal-section" aria-labelledby="video-modal-about">
              <h3 id="video-modal-about">{copy.aboutLecture}</h3>
              <p>{topic.summary}</p>
            </section>
          )}
          {topic.points?.length > 0 && (
            <section className="video-modal-section" aria-labelledby="video-modal-learn">
              <h3 id="video-modal-learn">{copy.whatYouWillLearn}</h3>
              <ul className="video-modal-points">
                {topic.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {topic.prerequisites && (
            <section className="video-modal-section" aria-labelledby="video-modal-prerequisites">
              <h3 id="video-modal-prerequisites">{copy.beforeYouStart}</h3>
              <p>{topic.prerequisites}</p>
            </section>
          )}
        </div>
        <footer className="video-modal-footer">
          {features.progress && topic.free && (
            <button
              className={`module-topic-action video-modal-completion${isCompleted ? ' is-completed' : ''}`}
              type="button"
              aria-pressed={isCompleted}
              aria-label={`${isCompleted ? completionCopy.markIncompleteAria : completionCopy.markCompletedAria}`.replace('{title}', topic.title)}
              onClick={() => {
                if (isCompleted) unmarkCompleted(topic.id)
                else markCompleted(topic.id)
              }}
            >
              {isCompleted && <Check aria-hidden="true" />}
              <span>{isCompleted ? completionCopy.completed : completionCopy.markCompleted}</span>
            </button>
          )}
          {topic.notesFile ? (
            <a
              className="module-topic-action"
              href={`${import.meta.env.BASE_URL}notes/${topic.notesFile}`}
              target="_blank"
              rel="noopener"
              onClick={() => features.progress && markNotesDownloaded(topic.id)}
              aria-label={copy.downloadNotesAria.replace('{title}', topic.title)}
            >
              <span>{copy.downloadNotes}</span>
            </a>
          ) : (
            <button
              className="module-topic-action is-disabled"
              type="button"
              disabled
              aria-disabled="true"
              aria-label={`${copy.downloadNotesAria.replace('{title}', topic.title)} — ${copy.notesComingSoon}`}
            >
              <span>{copy.notesComingSoon}</span>
            </button>
          )}
          {nextTopic?.free && (
            <button
              className="module-topic-action video-modal-next"
              type="button"
              onClick={handleNextTopic}
              aria-label={copy.nextTopicAria.replace('{title}', nextTopic.title)}
            >
              <span>{copy.nextTopic}</span>
            </button>
          )}
        </footer>
      </section>
    </div>
  )
}