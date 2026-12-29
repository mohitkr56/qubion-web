import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { features } from '../config/rollout.js'
import dailyMcqTracks from '../data/dailyMcqs.js'
import { eduSiteCopy } from '../data/site.js'
import { recordAnswer } from '../lib/progress.js'

const DAILY_MCQ_STORAGE_KEY = 'qubion-edu-daily-mcqs-progress'
const copy = eduSiteCopy.practiceUI

function fillCopy(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function isValidDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function getCompletionStorageKey(programId) {
  return programId && programId !== 'java-developer'
    ? `${DAILY_MCQ_STORAGE_KEY}-${programId}`
    : DAILY_MCQ_STORAGE_KEY
}

function readCompletionRecords(programId) {
  try {
    if (typeof window === 'undefined') return []
    const storedRecords = window.localStorage.getItem(getCompletionStorageKey(programId))
    if (!storedRecords) return []
    const parsedRecords = JSON.parse(storedRecords)
    if (!Array.isArray(parsedRecords)) return []

    return parsedRecords.flatMap((record) => (
      record &&
      isValidDateKey(record.date) &&
      Number.isInteger(record.score) &&
      Number.isInteger(record.total) &&
      record.score >= 0 &&
      record.total > 0 &&
      record.score <= record.total
        ? [{ date: record.date, score: record.score, total: record.total }]
        : []
    ))
  } catch {
    return []
  }
}

function saveCompletionRecords(records, programId) {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(getCompletionStorageKey(programId), JSON.stringify(records))
    }
  } catch {
    // Keep practice usable when browser storage is unavailable.
  }
}

function shiftDateKey(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10)
}

function getDailyStreak(records, today = getLocalDateKey()) {
  const completedDates = new Set(records.map((record) => record.date))
  let date = completedDates.has(today) ? today : shiftDateKey(today, -1)
  if (!completedDates.has(date)) return 0

  let streak = 0
  while (completedDates.has(date)) {
    streak += 1
    date = shiftDateKey(date, -1)
  }
  return streak
}

function formatCompletionDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString()
}

export default function EduDailyMcqs({ heading = copy.heading, description = copy.description, tracks = dailyMcqTracks, programId }) {
  const track = tracks[0]
  const topics = [...new Set(track.questions.map((item) => item.topic))]
  const [searchParams] = useSearchParams()
  const requestedTopic = searchParams.get('topic')
  const [selectedTopic, setSelectedTopic] = useState(() => (
    topics.includes(requestedTopic) ? requestedTopic : track.questions[0].topic
  ))
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [answerChecked, setAnswerChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [completionRecords, setCompletionRecords] = useState(() => features.progress ? readCompletionRecords(programId) : [])
  const selectedQuestions = track.questions.filter((item) => item.topic === selectedTopic)
  const question = selectedQuestions[questionIndex]
  const dailyStreak = getDailyStreak(completionRecords)
  const recentScores = completionRecords.slice(0, 5)

  function resetPractice() {
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswerChecked(false)
    setScore(0)
    setCompleted(false)
  }

  function selectTopic(topic) {
    setSelectedTopic(topic)
    resetPractice()
  }

  function checkAnswer() {
    if (selectedOption === null || answerChecked) return
    if (features.progress) recordAnswer(question, programId ?? 'java-developer', selectedOption === question.answer)
    if (selectedOption === question.answer) setScore((currentScore) => currentScore + 1)
    setAnswerChecked(true)
  }

  function moveToNextQuestion() {
    if (questionIndex === selectedQuestions.length - 1) {
      if (features.progress) {
        const nextRecords = [
          { date: getLocalDateKey(), score, total: selectedQuestions.length },
          ...completionRecords,
        ]
        setCompletionRecords(nextRecords)
        saveCompletionRecords(nextRecords, programId)
      }
      setCompleted(true)
      return
    }
    setQuestionIndex((currentIndex) => currentIndex + 1)
    setSelectedOption(null)
    setAnswerChecked(false)
  }

  const answerIsCorrect = selectedOption === question.answer

  return (
    <section id="daily-practice" className="section edu-course-catalog daily-mcqs-section" aria-labelledby="daily-practice-heading">
      <div className="wrap">
        <header className="edu-course-heading">
          <span className="edu-course-eyebrow">{copy.eyebrow}</span>
          <h2 id="daily-practice-heading">{heading}</h2>
          <p>{description}</p>
        </header>

        <div className="daily-subject-picker" aria-labelledby="daily-subject-heading">
          <div className="daily-subject-heading">
            <h3 id="daily-subject-heading">{copy.chooseSubject}</h3>
            <span>{copy.subjectWise}</span>
          </div>
          <div className="daily-subject-grid" role="group" aria-label={fillCopy(copy.subjectGroupLabel, { track: track.title })}>
            {topics.map((topic, index) => {
              const questionCount = track.questions.filter((item) => item.topic === topic).length
              return (
                <button
                  className="daily-subject-card"
                  type="button"
                  aria-pressed={selectedTopic === topic}
                  onClick={() => selectTopic(topic)}
                  key={topic}
                >
                  <span className="daily-track-index">0{index + 1}</span>
                  <span className="daily-subject-copy">
                    <strong>{topic}</strong>
                    <span>{fillCopy(copy.subjectCountLabel, { count: questionCount })}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {features.progress && <section className="card daily-history-summary" aria-labelledby="daily-history-heading">
          <div className="daily-history-streak">
            <span className="daily-history-label">{copy.dailyStreak}</span>
            <strong>{dailyStreak} {dailyStreak === 1 ? copy.day : copy.days}</strong>
          </div>
          <div className="daily-history-scores">
            <h3 id="daily-history-heading">{copy.lastScores}</h3>
            {recentScores.length > 0 ? (
              <ol>
                {recentScores.map((record, index) => (
                  <li key={`${record.date}-${index}`}>
                    <time dateTime={record.date}>{formatCompletionDate(record.date)}</time>
                    <span>{record.score}/{record.total}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p>{copy.noCompletedSets}</p>
            )}
          </div>
        </section>}

        <article className="card daily-quiz-panel" aria-labelledby="daily-quiz-title">
          <div className="daily-quiz-intro">
            <div>
              <span className="tag">{track.title} {copy.practiceLabel}</span>
              <h3 id="daily-quiz-title">{selectedTopic} {copy.practiceLabel}</h3>
            </div>
            <Link className="daily-pathway-link" to={track.courseHref}>
              {copy.explorePathway} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {completed ? (
            <div className="daily-result" aria-live="polite">
              <span className="pill build">{copy.setComplete}</span>
              <h3>{fillCopy(copy.scoreHeading, { subject: selectedTopic })}</h3>
              <p className="daily-result-score">{score} <span>/ {selectedQuestions.length}</span></p>
              <p>
                {score === selectedQuestions.length
                  ? copy.perfectResult
                  : copy.reviewResult}
              </p>
              <button className="btn solid" type="button" onClick={resetPractice}>{copy.tryAgain}</button>
            </div>
          ) : (
            <>
              {features.progress && <div className="daily-quiz-progress">
                <div className="daily-progress-labels">
                  <span>{fillCopy(copy.questionProgress, { current: questionIndex + 1, total: selectedQuestions.length })}</span>
                  <span>{fillCopy(copy.correctCount, { score })}</span>
                </div>
                <div
                  className="daily-progress-track"
                  role="progressbar"
                  aria-label={copy.progressLabel}
                  aria-valuemin={0}
                  aria-valuemax={selectedQuestions.length}
                  aria-valuenow={questionIndex + (answerChecked ? 1 : 0)}
                >
                  <span style={{ width: `${((questionIndex + (answerChecked ? 1 : 0)) / selectedQuestions.length) * 100}%` }} />
                </div>
              </div>}

              <div className="daily-question-meta">
                <span className="pill">{question.topic}</span>
                <span className="daily-question-level">{question.level}</span>
              </div>
              <h4 className="daily-question" id="daily-question">{question.prompt}</h4>
              <div className="daily-options" role="group" aria-labelledby="daily-question">
                {question.options.map((option, index) => {
                  const isCorrectOption = answerChecked && index === question.answer
                  const isIncorrectSelection = answerChecked && selectedOption === index && !answerIsCorrect
                  const optionClass = [
                    'daily-option',
                    selectedOption === index ? 'is-selected' : '',
                    isCorrectOption ? 'is-correct' : '',
                    isIncorrectSelection ? 'is-incorrect' : '',
                    answerChecked ? 'is-locked' : '',
                  ].filter(Boolean).join(' ')

                  return (
                    <label className={optionClass} key={option}>
                      <input
                        type="radio"
                        name={`${track.id}-question-${questionIndex}`}
                        value={index}
                        checked={selectedOption === index}
                        disabled={answerChecked}
                        onChange={() => setSelectedOption(index)}
                      />
                      <span className="daily-option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                    </label>
                  )
                })}
              </div>

              {answerChecked && (
                <div className={`daily-feedback ${answerIsCorrect ? 'is-correct' : 'is-incorrect'}`} role="status">
                  <div className="daily-feedback-heading">
                    <span className="feedback-status">{answerIsCorrect ? copy.passLabel : copy.failLabel}</span>
                    <strong>{answerIsCorrect ? copy.correctFeedback : copy.incorrectFeedback}</strong>
                  </div>
                  <p>{question.explanation}</p>
                </div>
              )}

              <div className="daily-quiz-actions">
                {answerChecked ? (
                  <button className="btn solid" type="button" onClick={moveToNextQuestion}>
                    {questionIndex === selectedQuestions.length - 1 ? copy.showResult : copy.nextQuestion}
                  </button>
                ) : (
                  <button className="btn solid" type="button" onClick={checkAnswer} disabled={selectedOption === null}>
                    {copy.checkAnswer}
                  </button>
                )}
              </div>
            </>
          )}
        </article>
        <p className="daily-practice-note">{copy.practiceNote}</p>
      </div>
    </section>
  )
}