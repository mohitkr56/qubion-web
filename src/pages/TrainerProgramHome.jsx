import { ArrowRight, Headphones } from 'lucide-react'
import { Link, useOutletContext } from 'react-router-dom'
import PageMetadata from '../components/PageMetadata.jsx'
import TrainerIdentity from '../components/TrainerIdentity.jsx'
import { getListen } from '../data/listen/index.js'
import { getTopicVideos } from '../lib/topicVideos.js'

export default function TrainerProgramHome() {
  const { program, category } = useOutletContext()
  const modules = program.modules.slice(0, 3)
  const hasListenEpisodes = getListen(program.slug)?.playlists?.some((playlist) => playlist.episodes?.length > 0) ?? false
  const firstVideoTopic = program.modules.flatMap((module) => module.topics
    .map((topic) => ({ module, topic })))
    .find(({ topic }) => getTopicVideos(topic).length > 0)

  return (
    <>
      <PageMetadata metadata={{
        title: `${program.name} | QUBION Trainer`,
        exactTitle: true,
        description: program.description,
      }} />
      <section className="edu-feature-hero trainer-program-home-hero">
        <div className="wrap">
          <span className="tag">{category?.title} · PROGRAM OVERVIEW</span>
          <h1>{program.name}</h1>
          <p className="lead">{program.tagline}</p>
          {program.id === 'ctet-preparation' && (
            <p><small>CTET is conducted by CBSE. QUBION Trainer is not affiliated with CBSE or the Government of India.</small></p>
          )}
          {program.trainer?.name && <TrainerIdentity trainer={program.trainer} label="Trainer:" compact />}
          {Array.isArray(program.audience) && program.audience.length > 0 && (
            <section className="trainer-program-audience" aria-labelledby="trainer-program-audience-heading">
              <h2 id="trainer-program-audience-heading">Who it is for</h2>
              <ul>
                {program.audience.map((audience) => <li key={audience}>{audience}</li>)}
              </ul>
            </section>
          )}
        </div>
      </section>

      {hasListenEpisodes && (
        <section className="listen-overview-section">
          <div className="wrap">
            <Link className="listen-overview-card" to={`/trainer/${program.slug}/listen`}>
              <span className="listen-overview-icon"><Headphones aria-hidden="true" /></span>
              <span className="listen-overview-copy">
                <strong>Listen to interview questions</strong>
                <span>Take your interview preparation with you.</span>
              </span>
              <ArrowRight className="listen-overview-arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section className="section trainer-program-preview" aria-labelledby="trainer-program-preview-heading">
        <div className="wrap">
          <header className="edu-course-heading">
            <span className="edu-course-eyebrow">A look inside</span>
            <h2 id="trainer-program-preview-heading">Start with the first modules</h2>
          </header>
          <ol className="trainer-module-preview-list">
            {modules.map((module, index) => (
              <li key={module.slug}>
                <Link to={`/program/${module.slug}`}>
                  <span>Module {String(index + 1).padStart(2, '0')}</span>
                  <strong>{module.title}</strong>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="cta trainer-program-home-actions">
            {firstVideoTopic && (
              <Link className="btn solid" to={`/program/${firstVideoTopic.module.slug}#${firstVideoTopic.topic.id}`}>
                Start first topic
              </Link>
            )}
            <Link className="btn ghost" to={`/trainer/${program.slug}/practice`}>Practise questions</Link>
          </div>
        </div>
      </section>
    </>
  )
}