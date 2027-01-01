import { useOutletContext } from 'react-router-dom'
import ListenPlayer from '../components/ListenPlayer.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import { getListen } from '../data/listen/index.js'

const EMPTY_STATE_DESCRIPTION = "We're preparing interview questions with clear audio explanations to help you prepare on the go."

export default function ListenPage() {
  const { program } = useOutletContext()
  const listen = getListen(program.slug)
  const playlists = (listen?.playlists ?? []).filter((playlist) => Array.isArray(playlist.episodes) && playlist.episodes.length > 0)
  const hasEpisodes = playlists.length > 0

  return (
    <>
      <PageMetadata metadata={{
        title: `${hasEpisodes ? `${program.name} interview audio` : 'Interview audio coming soon'} | QUBION Trainer`,
        exactTitle: true,
        description: hasEpisodes ? `Listen to ${program.name} interview questions and answers on the go.` : EMPTY_STATE_DESCRIPTION,
      }} />
      <section className="edu-feature-hero listen-hero">
        <div className="wrap">
          <span className="tag">{hasEpisodes ? `${program.shortName} · LISTEN` : 'QUBION LISTEN'}</span>
          <h1>{hasEpisodes ? `${program.name} interview audio` : 'Interview audio coming soon'}</h1>
          <p className="lead">{hasEpisodes ? 'Listen on the go. Each question is followed by a short pause, then the answer.' : EMPTY_STATE_DESCRIPTION}</p>
          {hasEpisodes && <p className="listen-narration">Narrated by Qubi, AI guide.</p>}
        </div>
      </section>
      {hasEpisodes && <ListenPlayer program={program} playlists={playlists} />}
    </>
  )
}