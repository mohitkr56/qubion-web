import {
  Activity,
  BookOpen,
  Check,
  Circle,
  Eye,
  FileText,
  Lock,
  Play,
  RotateCcw,
  TrendingUp,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import moduleContent, { modulePageCopy } from '../data/moduleContent.js'
import { site, eduSiteCopy } from '../data/site.js'
import { getProgress, markNotesDownloaded, resetProgress } from '../lib/progress.js'
import PageMetadata from './PageMetadata.jsx'
import VideoModal from './VideoModal.jsx'

const statusIcons = { completed: Check, opened: Eye, notStarted: Circle }

function getLastSevenDays(progress) {
  const today = new Date()
  const utcToday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(utcToday - (6 - index) * 86400000)
    const isoDate = date.toISOString().slice(0, 10)
    const count = Object.values(progress.completed).filter((completedAt) => completedAt.slice(0, 10) === isoDate).length

    return {
      date: isoDate,
      label: new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'UTC' }).format(date),
      count,
    }
  })
}

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function ProgressRing({ completed, total, percent, copy }) {
  const circumference = 2 * Math.PI * 45

  return (
    <svg
      className="dashboard-progress-ring"
      viewBox="0 0 120 120"
      role="img"
      aria-label={formatCopy(copy.ringAria, { completed, total, percent })}
    >
      <circle className="dashboard-ring-track" cx="60" cy="60" r="45" />
      <circle
        className="dashboard-ring-value"
        cx="60"
        cy="60"
        r="45"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={circumference * (1 - percent / 100)}
      />
      <text className="dashboard-ring-number" x="60" y="58" textAnchor="middle">{percent}%</text>
      <text className="dashboard-ring-caption" x="60" y="76" textAnchor="middle">{copy.completeLabel}</text>
    </svg>
  )
}

function ActivityChart({ days, copy }) {
  const chartWidth = 350
  const chartHeight = 170
  const baseline = 127
  const maxValue = Math.max(1, ...days.map((day) => day.count))
  const barWidth = 25
  const gap = 23

  return (
    <div className="dashboard-activity-chart">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label={copy.chartAria}>
        <line className="dashboard-chart-baseline" x1="10" y1={baseline} x2="340" y2={baseline} />
        {days.map((day, index) => {
          const height = day.count ? Math.max(7, (day.count / maxValue) * 85) : 2
          const x = 20 + index * (barWidth + gap)
          const y = baseline - height

          return (
            <g key={day.date}>
              <rect className="dashboard-chart-bar" x={x} y={y} width={barWidth} height={height} rx="5" />
              <text className="dashboard-chart-count" x={x + barWidth / 2} y={Math.max(14, y - 7)} textAnchor="middle">{day.count}</text>
              <text className="dashboard-chart-label" x={x + barWidth / 2} y="151" textAnchor="middle">{day.label}</text>
            </g>
          )
        })}
      </svg>
      <table className="dashboard-visually-hidden">
        <caption>{copy.tableCaption}</caption>
        <thead><tr><th scope="col">{copy.dateColumn}</th><th scope="col">{copy.completedColumn}</th></tr></thead>
        <tbody>
          {days.map((day) => (
            <tr key={day.date}><th scope="row">{day.date} ({day.label})</th><td>{day.count}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TopicStatus({ topic, progress, copy }) {
  const status = progress.completed[topic.id] ? 'completed' : progress.opened[topic.id] ? 'opened' : 'notStarted'
  const Icon = statusIcons[status]

  return (
    <span className={`dashboard-status-chip is-${status}`}>
      <Icon aria-hidden="true" />
      {copy.status[status]}
    </span>
  )
}

export default function AccountDashboard() {
  const copy = eduSiteCopy.dashboard
  const [progress, setProgress] = useState(getProgress)
  const [activeVideo, setActiveVideo] = useState(null)
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const freeTopics = useMemo(() => moduleContent.flatMap((module, moduleIndex) => module.topics
    .filter((topic) => topic.free)
    .map((topic) => ({ topic, module, moduleNumber: moduleIndex + 1 }))), [])
  const totalFree = freeTopics.length
  const completedCount = freeTopics.filter(({ topic }) => progress.completed[topic.id]).length
  const percent = totalFree ? Math.round((completedCount / totalFree) * 100) : 0
  const notesCount = freeTopics.filter(({ topic }) => progress.notes[topic.id]).length
  const days = useMemo(() => getLastSevenDays(progress), [progress])
  const hasActivity = Object.keys(progress.completed).length > 0
    || Object.keys(progress.opened).length > 0
    || Object.keys(progress.notes).length > 0
  const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(copy.waitingListMessage)}` : ''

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

  const openTopic = (event, item) => {
    const { topic, module, moduleNumber } = item
    setActiveVideo({
      topic,
      moduleNumber,
      nextTopic: topic.nextTopicId
        ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free)
        : null,
      opener: event.currentTarget,
    })
  }

  const handleNextTopic = (topic) => {
    setActiveVideo((active) => {
      if (!active) return active
      const module = moduleContent[active.moduleNumber - 1]
      return {
        ...active,
        topic,
        nextTopic: topic.nextTopicId
          ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free)
          : null,
      }
    })
  }

  const handleReset = () => {
    if (window.confirm(copy.resetConfirm)) resetProgress()
  }

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.account} />
      <section className="edu-feature-hero dashboard-hero">
        <div className="wrap">
          <span className="tag">{copy.eyebrow}</span>
          <h1>{copy.heading}</h1>
          <p className="lead">{copy.description}</p>
          {!hasActivity && <p className="dashboard-empty-welcome">{copy.emptyWelcome}</p>}
        </div>
      </section>

      <section className="section dashboard-section">
        <div className="wrap dashboard-wrap">
          {!hasActivity && (
            <div className="dashboard-empty-card card">
              <div>
                <h2>{copy.emptyHeading}</h2>
                <p>{copy.emptyDescription}</p>
              </div>
              <Link className="btn solid" to="/program/java-foundations">{copy.startModule}</Link>
            </div>
          )}

          <div className="dashboard-stat-grid">
            <article className="dashboard-stat-card card">
              <BookOpen aria-hidden="true" />
              <span>{copy.stats.completed}</span>
              <strong>{completedCount} <small>{formatCopy(copy.outOf, { total: totalFree })}</small></strong>
            </article>
            <article className="dashboard-stat-card card">
              <TrendingUp aria-hidden="true" />
              <span>{copy.stats.progress}</span>
              <strong>{percent}%</strong>
            </article>
            <article className="dashboard-stat-card card">
              <FileText aria-hidden="true" />
              <span>{copy.stats.notes}</span>
              <strong>{notesCount}</strong>
            </article>
            <article className="dashboard-stat-card card">
              <Activity aria-hidden="true" />
              <span>{copy.stats.plan}</span>
              <strong>{copy.freePlan}</strong>
            </article>
          </div>

          <div className="dashboard-overview-grid">
            <section className="dashboard-panel card" aria-labelledby="dashboard-overall-heading">
              <h2 id="dashboard-overall-heading">{copy.overallHeading}</h2>
              <div className="dashboard-ring-layout">
                <ProgressRing completed={completedCount} total={totalFree} percent={percent} copy={copy.ring} />
                <p>{formatCopy(copy.overallSummary, { completed: completedCount, total: totalFree })}</p>
              </div>
            </section>

            <section className="dashboard-panel card" aria-labelledby="dashboard-modules-heading">
              <h2 id="dashboard-modules-heading">{copy.moduleProgressHeading}</h2>
              <div className="dashboard-module-progress-list">
                {moduleContent.map((module) => {
                  const moduleFree = module.topics.filter((topic) => topic.free)
                  const completed = moduleFree.filter((topic) => progress.completed[topic.id]).length
                  const modulePercent = moduleFree.length ? Math.round((completed / moduleFree.length) * 100) : 0

                  return (
                    <div className="dashboard-module-progress" key={module.slug}>
                      <div className="dashboard-module-progress-label">
                        <span>{module.title}</span>
                        <strong>{completed} {formatCopy(copy.outOf, { total: moduleFree.length })}</strong>
                      </div>
                      <div
                        className="dashboard-progress-track"
                        role="progressbar"
                        aria-label={formatCopy(copy.moduleProgressAria, { module: module.title })}
                        aria-valuemin="0"
                        aria-valuemax={moduleFree.length}
                        aria-valuenow={completed}
                      >
                        <span style={{ width: `${modulePercent}%` }} />
                      </div>
                      <span className="dashboard-module-percent">{modulePercent}%</span>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          <section className="dashboard-panel dashboard-activity-panel card" aria-labelledby="dashboard-activity-heading">
            <h2 id="dashboard-activity-heading">{copy.activityHeading}</h2>
            <p>{copy.activityDescription}</p>
            <ActivityChart days={days} copy={copy.activity} />
            {!days.some((day) => day.count > 0) && <p className="dashboard-no-activity">{copy.noActivity}</p>}
          </section>

          <section className="dashboard-panel dashboard-lectures-panel" aria-labelledby="dashboard-lectures-heading">
            <header className="dashboard-section-heading">
              <h2 id="dashboard-lectures-heading">{copy.lecturesHeading}</h2>
              <p>{copy.lecturesDescription}</p>
            </header>
            {moduleContent.map((module, moduleIndex) => (
              <section className="dashboard-module-group" key={module.slug} aria-labelledby={`dashboard-module-${module.slug}`}>
                <h3 id={`dashboard-module-${module.slug}`}>{module.title}</h3>
                <ul className="dashboard-lecture-list">
                  {module.topics.map((topic) => {
                    if (!topic.free) {
                      return (
                        <li className="dashboard-lecture-row is-locked" key={topic.id}>
                          <span className="dashboard-lock-label"><Lock aria-hidden="true" />{copy.lockedTopic}</span>
                          <span className="module-topic-badge is-locked">{modulePageCopy.detail.subscriptionBadge}</span>
                        </li>
                      )
                    }

                    const item = { topic, module, moduleNumber: moduleIndex + 1 }

                    return (
                      <li className="dashboard-lecture-row" key={topic.id}>
                        <div className="dashboard-lecture-info">
                          <h4>{topic.title}</h4>
                          <div className="dashboard-lecture-chips">
                            <TopicStatus topic={topic} progress={progress} copy={copy} />
                            {progress.notes[topic.id] && (
                              <span className="dashboard-notes-chip"><FileText aria-hidden="true" />{copy.notesDownloaded}</span>
                            )}
                          </div>
                        </div>
                        <div className="dashboard-lecture-actions">
                          <button
                            className="module-topic-action"
                            type="button"
                            onClick={(event) => openTopic(event, item)}
                            aria-label={formatCopy(copy.watchAria, { title: topic.title })}
                          >
                            <Play aria-hidden="true" /><span>{copy.watch}</span>
                          </button>
                          {topic.notesFile ? (
                            <a
                              className="module-topic-action"
                              href={`${import.meta.env.BASE_URL}notes/${topic.notesFile}`}
                              download
                              onClick={() => markNotesDownloaded(topic.id)}
                              aria-label={formatCopy(copy.notesAria, { title: topic.title })}
                            >
                              <FileText aria-hidden="true" /><span>{copy.notes}</span>
                            </a>
                          ) : (
                            <button className="module-topic-action is-disabled" type="button" disabled aria-disabled="true">
                              <FileText aria-hidden="true" /><span>{copy.notesComingSoon}</span>
                            </button>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </section>

          <section className="dashboard-plan-card card" aria-labelledby="dashboard-plan-heading">
            <div>
              <span className="module-topic-badge is-free">{copy.freePlan}</span>
              <h2 id="dashboard-plan-heading">{copy.planHeading}</h2>
              <p>{copy.freePlanDescription}</p>
            </div>
            <div className="dashboard-plan-subscription">
              <span className="module-topic-badge is-locked">{copy.subscriptionComingSoon}</span>
              <p>{site.subscription.text}</p>
              {site.whatsapp && (
                <a className="btn solid" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {copy.joinWaitingList}
                </a>
              )}
            </div>
          </section>

          <div className="dashboard-reset-row">
            <button type="button" className="dashboard-reset-button" onClick={handleReset}>
              <RotateCcw aria-hidden="true" />{copy.resetButton}
            </button>
          </div>
        </div>
      </section>

      {activeVideo && (
        <VideoModal
          topic={activeVideo.topic}
          moduleNumber={activeVideo.moduleNumber}
          nextTopic={activeVideo.nextTopic}
          onNextTopic={handleNextTopic}
          onClose={closeVideo}
          returnFocusTo={activeVideo.opener}
          copy={modulePageCopy.detail}
        />
      )}
    </>
  )
}