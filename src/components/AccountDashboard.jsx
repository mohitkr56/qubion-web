import {
  Activity,
  BookOpen,
  Check,
  ChevronDown,
  Circle,
  Download,
  Eye,
  FileText,
  Flame,
  Play,
  RotateCcw,
} from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { authConfigured } from '../config/auth.js'
import { livePrograms } from '../config/rollout.js'
import { useAuth } from '../lib/authContext.js'
import { getPracticeTracks } from '../data/practice/index.js'
import { modulePageCopy } from '../data/programs/index.js'
import { eduSiteCopy } from '../data/site.js'
import {
  createProgressBackup,
  getPracticeStats,
  getProgress,
  markNotesDownloaded,
  resetProgress,
  restoreProgressBackup,
  validateProgressBackup,
} from '../lib/progress.js'
import PageMetadata from './PageMetadata.jsx'
import ProgramSwitcher from './ProgramSwitcher.jsx'
import VideoModal from './VideoModal.jsx'
import { getSelectedProgram } from '../lib/programSelection.js'

const ProfileAvatar = authConfigured ? lazy(() => import('./Avatar.jsx')) : null
const statusIcons = { completed: Check, opened: Eye, notStarted: Circle }

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function shiftLocalDate(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return localDateKey(new Date(year, month - 1, day + days))
}

function getActivityDates(progress) {
  return [
    ...Object.values(progress.opened),
    ...Object.values(progress.completed),
    ...Object.values(progress.notes),
    ...Object.values(progress.practice).map((result) => result.date),
  ].map((value) => new Date(value)).filter((date) => !Number.isNaN(date.getTime()))
}

function getStudyStreak(progress) {
  const activeDates = new Set(getActivityDates(progress).map(localDateKey))
  const today = localDateKey(new Date())
  let date = activeDates.has(today) ? today : shiftLocalDate(today, -1)
  if (!activeDates.has(date)) return 0

  let streak = 0
  while (activeDates.has(date)) {
    streak += 1
    date = shiftLocalDate(date, -1)
  }
  return streak
}

function getLastSevenDays(progress) {
  const today = new Date()
  const activityDates = getActivityDates(progress)

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - index))
    const key = localDateKey(date)

    return {
      date: key,
      label: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date),
      count: activityDates.filter((activityDate) => localDateKey(activityDate) === key).length,
    }
  })
}

function formatCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function getFreeContentTerm(topic, count = 1) {
  const hasVideos = Array.isArray(topic)
    ? topic.length > 0 && topic.every((item) => item.videoId?.trim())
    : topic?.videoId?.trim()
  const term = hasVideos ? 'lecture' : 'topic'
  return count === 1 ? term : `${term}s`
}

function normalizeTopicTitle(title) {
  return /^[a-z]/.test(title) ? `${title[0].toUpperCase()}${title.slice(1)}` : title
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
  const [searchParams] = useSearchParams()
  const availablePrograms = livePrograms()
  const selectedProgram = getSelectedProgram(searchParams.get('p'), availablePrograms)
  const moduleContent = selectedProgram?.modules ?? []
  const { user, profile } = useAuth()
  const [progress, setProgress] = useState(getProgress)
  const [activeVideo, setActiveVideo] = useState(null)
  const [backupMessage, setBackupMessage] = useState(null)
  const [openModuleSlug, setOpenModuleSlug] = useState(() => {
    const initialProgress = getProgress()
    const firstUnfinished = moduleContent.flatMap((module) => module.topics
      .filter((topic) => topic.free)
      .map((topic) => ({ topic, module })))
      .find(({ topic }) => !initialProgress.completed[topic.id])
    return firstUnfinished?.module.slug ?? null
  })
  const fileInputRef = useRef(null)
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const freeTopics = useMemo(() => moduleContent.flatMap((module, moduleIndex) => module.topics
    .filter((topic) => topic.free)
    .map((topic) => ({ topic, module, moduleNumber: moduleIndex + 1 }))), [moduleContent])
  const scopedProgress = useMemo(() => {
    const topicIds = new Set(moduleContent.flatMap((module) => module.topics.map((topic) => topic.id)))
    const filterTopicMap = (map) => Object.fromEntries(Object.entries(map).filter(([topicId]) => topicIds.has(topicId)))

    return {
      ...progress,
      completed: filterTopicMap(progress.completed),
      opened: filterTopicMap(progress.opened),
      notes: filterTopicMap(progress.notes),
      practice: Object.fromEntries(Object.entries(progress.practice)
        .filter(([, answer]) => (answer.program ?? 'java-developer') === selectedProgram?.id)),
    }
  }, [moduleContent, progress, selectedProgram])
  const programSummaries = availablePrograms.map((program) => {
    const topics = program.modules.flatMap((module) => module.topics.filter((topic) => topic.free))
    const completed = topics.filter((topic) => progress.completed[topic.id]).length
    const practice = getPracticeStats(program.id, progress.practice)
    const practiceTotal = getPracticeTracks(program.id).reduce((total, track) => total + track.questions.length, 0)
    return {
      program,
      completed,
      total: topics.length,
      percent: topics.length ? Math.round((completed / topics.length) * 100) : 0,
      practiceAttempted: practice.attempted,
      practiceTotal,
    }
  })
  const totalFree = freeTopics.length
  const nextIncompleteTopic = freeTopics.find(({ topic }) => !scopedProgress.completed[topic.id])
  const nextVideoTopic = freeTopics.find(({ topic }) => typeof topic.videoId === 'string' && topic.videoId.trim() && !scopedProgress.completed[topic.id])
  const nextDashboardTopic = nextVideoTopic ?? nextIncompleteTopic
  const completedCount = freeTopics.filter(({ topic }) => scopedProgress.completed[topic.id]).length
  const percent = totalFree ? Math.round((completedCount / totalFree) * 100) : 0
  const notesCount = freeTopics.filter(({ topic }) => scopedProgress.notes[topic.id]).length
  const days = useMemo(() => getLastSevenDays(scopedProgress), [scopedProgress])
  const studyStreak = useMemo(() => getStudyStreak(scopedProgress), [scopedProgress])
  const practiceStats = useMemo(
    () => getPracticeStats(selectedProgram?.id, progress.practice),
    [selectedProgram, progress.practice],
  )
  const hasChartActivity = days.some((day) => day.count > 0)
  const hasOpenedTopic = Object.keys(scopedProgress.opened).length > 0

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

  useEffect(() => {
    setOpenModuleSlug(nextDashboardTopic?.module.slug ?? null)
  }, [nextDashboardTopic?.topic.id])

  const openTopic = (event, item) => {
    const { topic, module, moduleNumber } = item
    if (typeof topic.videoId !== 'string' || !topic.videoId.trim()) return
    const nextTopic = topic.nextTopicId
      ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free && typeof candidate.videoId === 'string' && candidate.videoId.trim())
      : null
    setActiveVideo({
      topic: { ...topic, title: normalizeTopicTitle(topic.title) },
      moduleNumber,
      nextTopic: nextTopic ? { ...nextTopic, title: normalizeTopicTitle(nextTopic.title) } : null,
      opener: event.currentTarget,
    })
  }

  const handleNextTopic = (topic) => {
    setActiveVideo((active) => {
      if (!active) return active
      const module = moduleContent[active.moduleNumber - 1]
      const nextTopic = topic.nextTopicId
        ? module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free && typeof candidate.videoId === 'string' && candidate.videoId.trim())
        : null
      return {
        ...active,
        topic: { ...topic, title: normalizeTopicTitle(topic.title) },
        nextTopic: nextTopic ? { ...nextTopic, title: normalizeTopicTitle(nextTopic.title) } : null,
      }
    })
  }

  const handleReset = () => {
    if (window.confirm(copy.resetConfirm)) resetProgress()
  }

  const handleDownloadBackup = () => {
    const file = new Blob([JSON.stringify(createProgressBackup(), null, 2)], { type: 'application/json' })
    const url = window.URL.createObjectURL(file)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'qubion-progress.json'
    anchor.hidden = true
    document.body.append(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => window.URL.revokeObjectURL(url), 0)
  }

  const handleRestoreBackup = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (file.size > 200 * 1024) {
      setBackupMessage({ type: 'error', text: copy.backup.tooLarge })
      return
    }

    try {
      const parsed = JSON.parse(await file.text())
      const validation = validateProgressBackup(parsed)
      if (!validation.valid) {
        setBackupMessage({ type: 'error', text: validation.error })
        return
      }

      if (!window.confirm(copy.backup.confirm)) {
        setBackupMessage({ type: 'success', text: copy.backup.cancelled })
        return
      }

      const result = restoreProgressBackup(parsed)
      setBackupMessage(result.valid
        ? { type: 'success', text: copy.backup.success }
        : { type: 'error', text: result.error })
    } catch {
      setBackupMessage({ type: 'error', text: copy.backup.invalidFile })
    }
  }

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.account} />
      <section className="edu-feature-hero dashboard-hero">
        <div className="wrap">
          {authConfigured && user && profile && ProfileAvatar && (
            <Suspense fallback={null}>
              <div className="dashboard-profile-greeting">
                <ProfileAvatar id={profile.avatar_id} name={profile.display_name} size={48} />
                <div>
                  <p>Hi, <strong>{profile.display_name}</strong></p>
                  <span>Your progress is saved in this browser. Syncing across devices is coming later.</span>
                </div>
              </div>
            </Suspense>
          )}
          <h1>{copy.heading}</h1>
          <p className="lead">{copy.description}</p>
        </div>
      </section>

      <section className="section dashboard-section">
        <div className="wrap dashboard-wrap">
          {!hasOpenedTopic && (
            <div className="dashboard-empty-card card">
              <div>
                <h2>{copy.emptyHeading}</h2>
                <p>{copy.emptyDescription}</p>
              </div>
              {moduleContent[0] && <Link className="btn solid" to={`/program/${moduleContent[0].slug}`}>{copy.startModule}</Link>}
            </div>
          )}

          <section className="dashboard-programs" aria-labelledby="dashboard-programs-heading">
            <h2 id="dashboard-programs-heading">Your program progress</h2>
            <div className="dashboard-program-card-list">
              {programSummaries.map(({ program, completed, total, percent: programPercent, practiceAttempted, practiceTotal }) => (
                <Link
                  className={`dashboard-program-card card${selectedProgram?.id === program.id ? ' is-selected' : ''}`}
                  key={program.id}
                  to={`/account?p=${encodeURIComponent(program.id)}`}
                  aria-current={selectedProgram?.id === program.id ? 'page' : undefined}
                >
                  <span className="dashboard-program-percent">{programPercent}%</span>
                  <strong>{program.name}</strong>
                  <span>{completed} of {total} topics</span>
                  <span>Practice: {practiceAttempted} of {practiceTotal} questions tried</span>
                </Link>
              ))}
            </div>
          </section>
          <ProgramSwitcher
            programs={availablePrograms}
            selectedProgramId={selectedProgram?.id}
            basePath="/account"
            label="Choose a program for progress details"
          />

          <div className="dashboard-stat-grid">
            <article className="dashboard-stat-card card">
              <BookOpen aria-hidden="true" />
              <span>{copy.stats.completed}</span>
              <strong>{completedCount} <small>{formatCopy(copy.outOf, { total: totalFree, unit: getFreeContentTerm(freeTopics.map(({ topic }) => topic), totalFree) })}</small></strong>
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
            <article className="dashboard-stat-card card">
              <Flame aria-hidden="true" />
              <span>{copy.stats.streak}</span>
              <strong>{studyStreak} {studyStreak === 1 ? copy.streakDay : copy.streakDays}</strong>
              {studyStreak === 0 && <small className="dashboard-stat-note">{copy.streakStart}</small>}
            </article>
          </div>

          <section className="dashboard-continue-card card" aria-labelledby="dashboard-continue-heading">
            <div>
              <h2 id="dashboard-continue-heading">{copy.continueHeading}</h2>
              {nextDashboardTopic ? (
                <p><strong>{nextDashboardTopic.module.title}</strong><span> · {normalizeTopicTitle(nextDashboardTopic.topic.title)}</span></p>
              ) : <p>{copy.allTopicsComplete}</p>}
            </div>
            {nextDashboardTopic ? (
              <div className="dashboard-continue-actions">
                {nextVideoTopic && (
                  <button
                    className="btn solid"
                    type="button"
                    onClick={(event) => openTopic(event, nextVideoTopic)}
                  >
                    <Play aria-hidden="true" />Continue
                  </button>
                )}
                <Link to={`/program/${nextDashboardTopic.module.slug}`}>{copy.openModule}</Link>
              </div>
            ) : <Link className="btn solid" to={`/practice?p=${encodeURIComponent(selectedProgram?.id ?? '')}`}>{copy.practice.startPractice}</Link>}
          </section>

          <div className="dashboard-overview-grid">
            <section className="dashboard-panel card" aria-labelledby="dashboard-overall-heading">
              <h2 id="dashboard-overall-heading">{copy.overallHeading}</h2>
              <div className="dashboard-ring-layout">
                <ProgressRing
                  completed={completedCount}
                  total={totalFree}
                  percent={percent}
                  copy={{ ...copy.ring, unit: getFreeContentTerm(freeTopics.map(({ topic }) => topic), totalFree) }}
                />
              </div>
            </section>

            <section className="dashboard-panel card" aria-labelledby="dashboard-modules-heading">
              <h2 id="dashboard-modules-heading">{copy.moduleProgressHeading}</h2>
              <div className="dashboard-module-progress-list">
                {moduleContent.map((module) => {
                  const moduleFree = module.topics.filter((topic) => topic.free)
                  const completed = moduleFree.filter((topic) => scopedProgress.completed[topic.id]).length
                  const modulePercent = moduleFree.length ? Math.round((completed / moduleFree.length) * 100) : 0
                  const unit = getFreeContentTerm(moduleFree, moduleFree.length)

                  return (
                    <div className="dashboard-module-progress" key={module.slug}>
                      <div className="dashboard-module-progress-label">
                        <span>{module.title}</span>
                        <strong>{completed} {formatCopy(copy.outOf, { total: moduleFree.length, unit })}</strong>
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

          <section className="dashboard-panel dashboard-activity-panel card" aria-label={copy.activityHeading}>
            {hasChartActivity ? (
              <>
                <h2 id="dashboard-activity-heading">{copy.activityHeading}</h2>
                <p>{copy.activityDescription}</p>
                <ActivityChart days={days} copy={copy.activity} />
              </>
            ) : <p className="dashboard-no-activity">{copy.noActivity}</p>}
          </section>

          <section className="dashboard-panel dashboard-lectures-panel" aria-labelledby="dashboard-lectures-heading">
            <header className="dashboard-section-heading">
              <h2 id="dashboard-lectures-heading">{copy.lecturesHeading}</h2>
              <p>{copy.lecturesDescription}</p>
            </header>
            {moduleContent.map((module, moduleIndex) => {
              const moduleFree = module.topics.filter((topic) => topic.free)
              const completed = moduleFree.filter((topic) => scopedProgress.completed[topic.id]).length
              const expanded = openModuleSlug === module.slug
              const panelId = `dashboard-module-panel-${module.slug}`
              const headingId = `dashboard-module-toggle-${module.slug}`

              return (
                <section className="dashboard-module-group" key={module.slug}>
                  <h3>
                    <button
                      className="dashboard-accordion-trigger"
                      id={headingId}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpenModuleSlug(expanded ? null : module.slug)}
                    >
                      <span>{module.title}</span>
                      <span className="dashboard-accordion-count">{completed} of {moduleFree.length} completed</span>
                      <ChevronDown aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="dashboard-module-content" id={panelId} aria-labelledby={headingId} hidden={!expanded}>
                    <ul className="dashboard-lecture-list">
                      {moduleFree.map((topic) => {
                        const item = { topic, module, moduleNumber: moduleIndex + 1 }
                        const title = normalizeTopicTitle(topic.title)

                        return (
                          <li className="dashboard-lecture-row" key={topic.id}>
                            <div className="dashboard-lecture-info">
                              <h4>{title}</h4>
                              <div className="dashboard-lecture-chips">
                                <TopicStatus topic={topic} progress={scopedProgress} copy={copy} />
                                {scopedProgress.notes[topic.id] && (
                                  <span className="dashboard-notes-chip"><FileText aria-hidden="true" />{copy.notesDownloaded}</span>
                                )}
                              </div>
                            </div>
                            <div className="dashboard-lecture-actions">
                              {typeof topic.videoId === 'string' && topic.videoId.trim() ? (
                                <button
                                  className="module-topic-action"
                                  type="button"
                                  onClick={(event) => openTopic(event, item)}
                                  aria-label={formatCopy(copy.watchAria, { title })}
                                >
                                  <Play aria-hidden="true" /><span>{copy.watch}</span>
                                </button>
                              ) : (
                                <button
                                  className="module-topic-action is-disabled"
                                  type="button"
                                  disabled
                                  aria-disabled="true"
                                  aria-label={`${formatCopy(copy.watchAria, { title })} — Video soon`}
                                >
                                  <Play aria-hidden="true" /><span>Video soon</span>
                                </button>
                              )}
                              {topic.notesFile ? (
                                <a
                                  className="module-topic-action"
                                  href={`${import.meta.env.BASE_URL}notes/${topic.notesFile}`}
                                  download
                                  onClick={() => markNotesDownloaded(topic.id)}
                                  aria-label={formatCopy(copy.notesAria, { title })}
                                >
                                  <FileText aria-hidden="true" /><span>{copy.notes}</span>
                                </a>
                              ) : (
                                <span className="dashboard-notes-coming-chip">{copy.notesComingSoon}</span>
                              )}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </section>
              )
            })}
          </section>

          <section className="dashboard-practice-panel dashboard-panel card" aria-labelledby="dashboard-practice-heading">
            <h2 id="dashboard-practice-heading">{copy.practice.heading}</h2>
            <div className="dashboard-practice-stats">
              <article>
                <span>{copy.practice.attempted}</span>
                <strong>{practiceStats.attempted} of {getPracticeTracks(selectedProgram?.id).reduce((total, track) => total + track.questions.length, 0)}</strong>
              </article>
              <article>
                <span>{copy.practice.accuracy}</span>
                <strong>{practiceStats.accuracy}%</strong>
              </article>
            </div>
            {practiceStats.attempted > 0 ? (
              <>
                <h3>{copy.practice.byTopic}</h3>
                <ul className="dashboard-practice-topic-list">
                  {practiceStats.topics.map((topic) => (
                    <li key={topic.topicId}>
                      <div className="dashboard-practice-topic-label">
                        <strong>{topic.topic}</strong>
                        <span>{formatCopy(copy.practice.correctCount, { correct: topic.correct, attempted: topic.attempted })}</span>
                      </div>
                      <div className="dashboard-practice-topic-bar-wrap">
                        <div
                          className="dashboard-progress-track"
                          role="progressbar"
                          aria-label={formatCopy(copy.practice.accuracyAria, { topic: topic.topic })}
                          aria-valuemin="0"
                          aria-valuemax="100"
                          aria-valuenow={topic.accuracy}
                        >
                          <span style={{ width: `${topic.accuracy}%` }} />
                        </div>
                        <span>{topic.accuracy}%</span>
                      </div>
                    </li>
                  ))}
                </ul>
                {practiceStats.topics.some((topic) => topic.attempted >= 3) && (
                  <div className="dashboard-revise-topics">
                    <h3>{copy.practice.revise}</h3>
                    <ul>
                      {practiceStats.topics
                        .filter((topic) => topic.attempted >= 3)
                        .sort((first, second) => first.accuracy - second.accuracy || second.attempted - first.attempted)
                        .slice(0, 3)
                        .map((topic) => (
                          <li key={topic.topicId}>
                            <Link to={`/practice?p=${encodeURIComponent(selectedProgram?.id ?? '')}&topic=${encodeURIComponent(topic.topic)}`}>{topic.topic}</Link>
                            <span>{topic.accuracy}%</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="dashboard-no-practice">
                <p>{copy.practice.noPractice}</p>
                <Link className="btn solid" to={`/practice?p=${encodeURIComponent(selectedProgram?.id ?? '')}`}>{copy.practice.startPractice}</Link>
              </div>
            )}
          </section>


          <section className="dashboard-backup-card card" aria-labelledby="dashboard-backup-heading">
            <div>
              <h2 id="dashboard-backup-heading">{copy.backup.heading}</h2>
              <p>{copy.backup.description}</p>
            </div>
            <div className="dashboard-backup-controls">
              <button className="btn solid" type="button" onClick={handleDownloadBackup}>
                <Download aria-hidden="true" />{copy.backup.download}
              </button>
              <label className="dashboard-file-label" htmlFor="dashboard-progress-backup">
                {copy.backup.restore}
                <input
                  ref={fileInputRef}
                  id="dashboard-progress-backup"
                  type="file"
                  accept=".json,application/json"
                  onChange={handleRestoreBackup}
                />
              </label>
            </div>
            <p className={`dashboard-backup-message${backupMessage?.type === 'error' ? ' is-error' : ''}`} role="status" aria-live="polite">
              {backupMessage?.text || ''}
            </p>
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
          program={selectedProgram}
        />
      )}
    </>
  )
}