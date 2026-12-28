import { useCallback, useEffect, useState } from 'react'
import { BookOpen, HelpCircle, Layers } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import EduFaq from '../components/EduFaq.jsx'
import EduHowItWorks from '../components/EduHowItWorks.jsx'
import IntroAudio from '../components/IntroAudio.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import VideoModal from '../components/VideoModal.jsx'
import WaitingListBanner from '../components/home/WaitingListBanner.jsx'
import TrainerIdentity from '../components/TrainerIdentity.jsx'
import { getPracticeTracks } from '../data/practice/index.js'
import { modulePageCopy } from '../data/programs/index.js'
import { eduSiteCopy } from '../data/site.js'
import { features, visiblePrograms } from '../config/rollout.js'
import NotFound from './NotFound.jsx'

const metadata = {
  title: 'Learn Java and Software Testing | QUBION Trainer',
  description: 'Free topics, notes and practice questions for beginners.',
}
const copy = eduSiteCopy.home
const codeEditor = copy.hero.codeEditor
const availablePrograms = visiblePrograms()
const questions = availablePrograms.flatMap((program) => getPracticeTracks(program.id)
  .flatMap((track) => Array.isArray(track?.questions) ? track.questions : []))
const validQuestions = questions.filter((question) => (
  typeof question?.prompt === 'string'
  && question.prompt.trim().length > 0
  && Array.isArray(question.options)
  && question.options.length === 4
  && question.options.every((option) => typeof option === 'string' && option.trim().length > 0)
  && new Set(question.options.map((option) => option.trim().replace(/\s+/g, ' ').toLowerCase())).size === 4
  && Number.isInteger(question.answer)
  && question.answer >= 0
  && question.answer < 4
))
const uniqueQuestions = [...new Map(validQuestions.map((question) => {
  const options = question.options.map((option) => option.trim().replace(/\s+/g, ' ').toLowerCase())
  const key = JSON.stringify([
    question.prompt.trim().replace(/\s+/g, ' ').toLowerCase(),
    [...options].sort(),
    options[question.answer],
  ])
  return [key, question]
})).values()]
const facts = [
  { value: availablePrograms.length, label: 'Programs', icon: Layers },
  { value: availablePrograms.reduce((total, program) => total + program.modules.length, 0), label: 'Program modules', icon: BookOpen },
  { value: uniqueQuestions.length, label: 'Practice questions', icon: HelpCircle },
].filter((fact) => Number.isFinite(fact.value) && fact.value > 0)
const freeTopics = availablePrograms.flatMap((program) => program.modules.flatMap((module, index) => module.topics
  .filter((topic) => topic.free)
  .map((topic) => ({ topic, module, moduleNumber: index + 1, program }))))
const firstVideoTopic = freeTopics.find(({ topic }) => typeof topic.videoId === 'string' && topic.videoId.trim())

export default function Trainer() {
  const { hash } = useLocation()
  const [activeVideo, setActiveVideo] = useState(null)
  const closeVideo = useCallback(() => setActiveVideo(null), [])

  const openFirstLecture = (event) => {
    if (!firstVideoTopic) return
    setActiveVideo({
      ...firstVideoTopic,
      nextTopic: firstVideoTopic.topic.nextTopicId
        ? firstVideoTopic.module.topics.find((topic) => topic.id === firstVideoTopic.topic.nextTopicId && topic.free)
        : null,
      opener: event.currentTarget,
    })
  }

  const advanceVideo = (topic) => setActiveVideo((active) => active && ({
    ...active,
    topic,
    nextTopic: topic.nextTopicId
      ? active.module.topics.find((candidate) => candidate.id === topic.nextTopicId && candidate.free)
      : null,
  }))

  useEffect(() => {
    if (hash !== '#free-lecture') return
    document.getElementById('free-lecture')?.scrollIntoView({
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [hash])

  if (hash === '#teams') return features.teams ? <Navigate to="/trainer/teams" replace /> : <NotFound />

  return (
    <div className="trainer-page">
      <PageMetadata metadata={metadata} />
      <section className="edu-hero trainer-overview-hero">
        <div className="wrap edu-hero-grid">
          <div>
            <span className="tag">QUBION Trainer</span>
            <h1>Learn Java and Software Testing, step by step</h1>
            <p className="lead">Free topics, notes and practice questions for beginners.</p>
            <div className="cta trainer-hero-actions">
              {firstVideoTopic ? (
                <button className="btn solid" type="button" onClick={openFirstLecture}>Watch a free lecture</button>
              ) : (
                <Link className="btn solid" to="/program">Explore free topics</Link>
              )}
              <Link className="btn ghost" to="/practice">Practise free questions</Link>
            </div>
          </div>
          <div className="trainer-code-wrap">
            <p className="division-source">From QUBION Trainer</p>
            <figure className="java-editor" aria-label={codeEditor.accessibleLabel}>
              <div className="java-editor-bar">
                <span className="java-editor-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="java-editor-file-name">{codeEditor.fileName}</span>
              </div>
              <pre className="java-editor-code"><code>{codeEditor.lines.map((line, index) => (
                <span className="java-code-line" key={index} style={{ animationDelay: `${index * 0.12}s` }}>
                  {line.parts.map((part, partIndex) => (
                    part.kind
                      ? <span className={`syntax-${part.kind}`} key={partIndex}>{part.text}</span>
                      : <span key={partIndex}>{part.text}</span>
                  ))}
                </span>
              ))}<span className="java-cursor" aria-hidden="true" /></code></pre>
            </figure>
          </div>
        </div>
      </section>

      <IntroAudio />

      {facts.length > 0 && (
        <section className="section trainer-facts-section" aria-label="QUBION Trainer statistics">
          <div className="wrap trainer-facts-wrap">
            <p className="division-source">From QUBION Trainer</p>
            <ul className="trainer-facts" aria-label={facts.map((fact) => fact.label).join(', ')}>
              {facts.map(({ value, label, icon: Icon }) => (
                <li className="trainer-fact" key={label}>
                  <Icon aria-hidden="true" />
                  <span className="home-fact-copy">
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section trainer-programs-section" aria-labelledby="trainer-programs-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="trainer-programs-heading">Our programs</h2>
          </div>
          <div className="grid trainer-program-grid">
            {availablePrograms.map((program) => {
              const hasPreview = program.modules.some((module) => module.topics.some((topic) => topic.free
                && ((typeof topic.videoId === 'string' && topic.videoId.trim())
                  || (typeof topic.notesFile === 'string' && topic.notesFile.trim()))))

              return (
                <article className="card trainer-program-card" key={program.id}>
                  <div className="trainer-program-card-heading">
                    <h3>{program.name}</h3>
                    <span className={`pill build program-status${hasPreview ? ' is-preview' : ''}`}>
                      {hasPreview ? 'Free preview' : 'Planned'}
                    </span>
                  </div>
                  <p>{program.tagline}</p>
                  <TrainerIdentity trainer={program.trainer} compact />
                  <ul className="trainer-program-audiences" aria-label={`${program.name} audience`}>
                    {program.audience.map((audience) => <li key={audience}>{audience}</li>)}
                  </ul>
                  <Link className="btn solid" to={`/program?p=${encodeURIComponent(program.id)}`}>View program</Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section trainer-outcomes-section" aria-labelledby="trainer-outcomes-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="trainer-outcomes-heading">What you will be able to do</h2>
          </div>
          <ul className="trainer-outcomes-list">
            {copy.highlights.cards.map(({ title, text }) => (
              <li className="card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EduHowItWorks />
      <section className="section trainer-free-lecture-section" id="free-lecture" aria-labelledby="trainer-lecture-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="trainer-lecture-heading">{firstVideoTopic ? 'Try before you decide' : 'Explore free topics'}</h2>
          </div>
          <article className="card trainer-free-lecture-card">
            <div>
              <span className="pill build">Free topics</span>
              {firstVideoTopic ? (
                <p>{firstVideoTopic.topic.summary || 'Open the free topic to view its lecture details.'}</p>
              ) : (
                <p>Lecture videos are being added.</p>
              )}
            </div>
            {firstVideoTopic ? (
              <button className="btn solid" type="button" onClick={openFirstLecture}>Watch a free lecture</button>
            ) : <Link className="btn solid" to="/program">Explore free topics</Link>}
          </article>
          <Link className="trainer-text-link" to="/practice">Practise free questions</Link>
        </div>
      </section>

      <EduFaq />
      <WaitingListBanner copy={copy.waitingList} />
      {activeVideo && (
        <VideoModal
          topic={activeVideo.topic}
          moduleNumber={activeVideo.moduleNumber}
          nextTopic={activeVideo.nextTopic}
          onNextTopic={advanceVideo}
          onClose={closeVideo}
          returnFocusTo={activeVideo.opener}
          copy={modulePageCopy.detail}
          program={activeVideo.program}
        />
      )}
    </div>
  )
}