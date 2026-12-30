import { useCallback, useEffect, useState } from 'react'
import { BookOpen, HelpCircle, Layers } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import EduFaq from '../components/EduFaq.jsx'
import EduHowItWorks from '../components/EduHowItWorks.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import VideoModal from '../components/VideoModal.jsx'
import WaitingListBanner from '../components/home/WaitingListBanner.jsx'
import TrainerIdentity from '../components/TrainerIdentity.jsx'
import { getPracticeTracks } from '../data/practice/index.js'
import { modulePageCopy, programCategories } from '../data/programs/index.js'
import { eduSiteCopy } from '../data/site.js'
import { features, livePrograms } from '../config/rollout.js'
import NotFound from './NotFound.jsx'

const metadata = {
  title: 'QUBION Trainer programs and practice',
  description: 'Explore learning programs and practice topics on QUBION Trainer.',
}
const copy = eduSiteCopy.home
const availablePrograms = livePrograms()
function isValidQuestion(question) {
  return typeof question?.prompt === 'string'
    && question.prompt.trim().length > 0
    && Array.isArray(question.options)
    && question.options.length === 4
    && question.options.every((option) => typeof option === 'string' && option.trim().length > 0)
    && new Set(question.options.map((option) => option.trim().replace(/\s+/g, ' ').toLowerCase())).size === 4
    && Number.isInteger(question.answer)
    && question.answer >= 0
    && question.answer < 4
}

function getQuestionKey(question) {
  const options = question.options.map((option) => option.trim().replace(/\s+/g, ' ').toLowerCase())
  return JSON.stringify([
    question.prompt.trim().replace(/\s+/g, ' ').toLowerCase(),
    [...options].sort(),
    options[question.answer],
  ])
}

const categoryCounts = Object.fromEntries(programCategories.map(({ id }) => [id, {
  programs: availablePrograms.filter((program) => program.category === id).length,
  modules: availablePrograms
    .filter((program) => program.category === id)
    .reduce((total, program) => total + program.modules.length, 0),
  questions: new Set(availablePrograms
    .filter((program) => program.category === id)
    .flatMap((program) => getPracticeTracks(program.id)
      .flatMap((track) => (Array.isArray(track?.questions) ? track.questions : []))
      .filter(isValidQuestion)
      .map(getQuestionKey))),
}]))

const facts = [
  { key: 'programs', label: 'Programs', icon: Layers },
  { key: 'modules', label: 'Modules', icon: BookOpen },
  { key: 'questions', label: 'Practice questions', icon: HelpCircle },
].map((fact) => {
  const counts = Object.fromEntries(programCategories.map(({ id }) => [
    id,
    fact.key === 'questions' ? categoryCounts[id][fact.key].size : categoryCounts[id][fact.key],
  ]))
  return {
    ...fact,
    value: Object.values(counts).reduce((total, value) => total + value, 0),
    categoryCaption: programCategories.map(({ id, groupLabel }) => `${counts[id]} ${groupLabel}`).join(', '),
  }
}).filter((fact) => Number.isFinite(fact.value) && fact.value > 0)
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
        <div className="wrap edu-hero-grid trainer-overview-hero-grid">
          <div>
            <span className="tag">QUBION Trainer</span>
            <h1>Explore learning programs, step by step</h1>
            <p className="lead">Explore programs and practice topics across different subjects.</p>
            <p><small>Free to start.</small></p>
            <div className="cta trainer-hero-actions">
              <Link className="btn solid" to="/program">Explore topics</Link>
              <Link className="btn ghost" to="/practice">Practise questions</Link>
            </div>
          </div>
        </div>
      </section>

      {facts.length > 0 && (
        <section className="section trainer-facts-section" aria-label="QUBION Trainer statistics">
          <div className="wrap trainer-facts-wrap">
            <p className="division-source">From QUBION Trainer</p>
            <ul className="trainer-facts" aria-label={facts.map((fact) => fact.label).join(', ')}>
              {facts.map(({ value, label, icon: Icon, categoryCaption }) => (
                <li className="trainer-fact" key={label}>
                  <Icon aria-hidden="true" />
                  <span className="home-fact-copy">
                    <strong>{value}</strong>
                    <span>{label}</span>
                    <small className="trainer-fact-caption">{categoryCaption}</small>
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
          <div className="trainer-program-groups">
            {programCategories.map((category) => {
              const categoryPrograms = availablePrograms.filter((program) => program.category === category.id)
              if (!categoryPrograms.length) return null

              return (
                <section className="trainer-program-group" key={category.id} aria-labelledby={`trainer-program-${category.id}-heading`}>
                  <h3 id={`trainer-program-${category.id}-heading`}>{category.label}</h3>
                  <div className="grid trainer-program-grid">
                    {categoryPrograms.map((program) => {
                      const audiences = Array.isArray(program.audience) ? program.audience.slice(0, 2) : []

                      return (
                        <article className={`card trainer-program-card trainer-program-card--${program.id}`} key={program.id}>
                          <span className="trainer-program-category" style={{ '--category-accent': category.accent }}>{category.chipLabel}</span>
                          <div className="trainer-program-card-heading">
                            <h4>{program.name}</h4>
                          </div>
                          <p>{program.tagline}</p>
                          <div className="trainer-program-trainer-row" aria-hidden={!program.trainer?.name}>
                            <TrainerIdentity trainer={program.trainer} compact />
                          </div>
                          <ul className="trainer-program-audiences" aria-label={`${program.name} audience`}>
                            {audiences.map((audience) => <li key={audience}>{audience}</li>)}
                          </ul>
                          <Link className="btn solid" to={`/program?p=${encodeURIComponent(program.id)}`}>View program</Link>
                        </article>
                      )
                    })}
                  </div>
                </section>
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
            <h2 id="trainer-lecture-heading">Explore topics</h2>
          </div>
          <article className="card trainer-free-lecture-card">
            <div>
              <span className="pill build">Program topics</span>
              {firstVideoTopic ? (
                <p>{firstVideoTopic.topic.summary || 'Open the topic to view its lecture details.'}</p>
              ) : (
                <p>Lecture videos are being added.</p>
              )}
            </div>
            {firstVideoTopic ? (
              <button className="btn solid" type="button" onClick={openFirstLecture}>Watch a lecture</button>
            ) : <Link className="btn solid" to="/program">Explore topics</Link>}
          </article>
          <Link className="trainer-text-link" to="/practice">Practise questions</Link>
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