import { useState } from 'react'
import dailyMcqTracks from '../data/dailyMcqs.js'

export default function EduDailyMcqs() {
  const [selectedTrackId, setSelectedTrackId] = useState(dailyMcqTracks[0].id)
  const [selectedTopic, setSelectedTopic] = useState(dailyMcqTracks[0].questions[0].topic)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [answerChecked, setAnswerChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const track = dailyMcqTracks.find((item) => item.id === selectedTrackId) ?? dailyMcqTracks[0]
  const topics = [...new Set(track.questions.map((item) => item.topic))]
  const selectedQuestions = track.questions.filter((item) => item.topic === selectedTopic)
  const question = selectedQuestions[questionIndex]

  function resetPractice() {
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswerChecked(false)
    setScore(0)
    setCompleted(false)
  }

  function selectTrack(trackId) {
    const nextTrack = dailyMcqTracks.find((item) => item.id === trackId)
    setSelectedTrackId(trackId)
    setSelectedTopic(nextTrack.questions[0].topic)
    resetPractice()
  }

  function selectTopic(topic) {
    setSelectedTopic(topic)
    resetPractice()
  }

  function checkAnswer() {
    if (selectedOption === null || answerChecked) return
    if (selectedOption === question.answer) setScore((currentScore) => currentScore + 1)
    setAnswerChecked(true)
  }

  function moveToNextQuestion() {
    if (questionIndex === selectedQuestions.length - 1) {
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
          <span className="edu-course-eyebrow">A short practice session</span>
          <h2 id="daily-practice-heading">Choose a course and subject to practise</h2>
          <p>Select a learning pathway, then focus on a subject with a short MCQ set and clear explanations for every answer.</p>
        </header>

        <div className="daily-track-grid" role="group" aria-label="Choose a course area">
          {dailyMcqTracks.map((item, index) => (
            <button
              className="daily-track-card"
              type="button"
              aria-pressed={selectedTrackId === item.id}
              onClick={() => selectTrack(item.id)}
              key={item.id}
            >
              <span className="daily-track-index">0{index + 1}</span>
              <span className="daily-track-copy">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="daily-subject-picker" aria-labelledby="daily-subject-heading">
          <div className="daily-subject-heading">
            <h3 id="daily-subject-heading">Choose a subject</h3>
            <span>Subject-wise practice</span>
          </div>
          <div className="daily-subject-grid" role="group" aria-label={`${track.title} subjects`}>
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
                    <span>{questionCount} MCQs · Practice set</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <article className="card daily-quiz-panel" aria-labelledby="daily-quiz-title">
          <div className="daily-quiz-intro">
            <div>
              <span className="tag">{track.title} practice</span>
              <h3 id="daily-quiz-title">{selectedTopic} practice</h3>
            </div>
            <a className="daily-pathway-link" href={track.courseHref}>
              Explore this pathway <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          {completed ? (
            <div className="daily-result" aria-live="polite">
              <span className="pill build">Set complete</span>
              <h3>Your {selectedTopic} score</h3>
              <p className="daily-result-score">{score} <span>/ {selectedQuestions.length}</span></p>
              <p>
                {score === selectedQuestions.length
                  ? 'Excellent work. You answered every question correctly.'
                  : 'Review the explanations, then try the set again to reinforce what you learned.'}
              </p>
              <button className="btn solid" type="button" onClick={resetPractice}>Try this set again</button>
            </div>
          ) : (
            <>
              <div className="daily-quiz-progress">
                <div className="daily-progress-labels">
                  <span>Question {questionIndex + 1} of {selectedQuestions.length}</span>
                  <span>{score} correct</span>
                </div>
                <div
                  className="daily-progress-track"
                  role="progressbar"
                  aria-label="Practice progress"
                  aria-valuemin={0}
                  aria-valuemax={selectedQuestions.length}
                  aria-valuenow={questionIndex + (answerChecked ? 1 : 0)}
                >
                  <span style={{ width: `${((questionIndex + (answerChecked ? 1 : 0)) / selectedQuestions.length) * 100}%` }} />
                </div>
              </div>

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
                  <strong>{answerIsCorrect ? 'That’s right.' : 'Not quite — review the concept.'}</strong>
                  <p>{question.explanation}</p>
                </div>
              )}

              <div className="daily-quiz-actions">
                {answerChecked ? (
                  <button className="btn solid" type="button" onClick={moveToNextQuestion}>
                    {questionIndex === selectedQuestions.length - 1 ? 'See your result' : 'Next question'}
                  </button>
                ) : (
                  <button className="btn solid" type="button" onClick={checkAnswer} disabled={selectedOption === null}>
                    Check answer
                  </button>
                )}
              </div>
            </>
          )}
        </article>
        <p className="daily-practice-note">Starter practice set · Questions are for learning and revision; check the official syllabus for exam requirements.</p>
      </div>
    </section>
  )
}