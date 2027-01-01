import { useOutletContext } from 'react-router-dom'
import ListenPlayer from '../components/ListenPlayer.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import { getListen } from '../data/listen/index.js'
import NotFound from './NotFound.jsx'

export default function ListenPage() {
  const { program } = useOutletContext()
  const listen = getListen(program.slug)
  const playlists = (listen?.playlists ?? []).filter((playlist) => Array.isArray(playlist.episodes) && playlist.episodes.length > 0)

  if (playlists.length === 0) return <NotFound />

  return (
    <>
      <PageMetadata metadata={{
        title: `${program.name} interview audio | QUBION Trainer`,
        exactTitle: true,
        description: `Listen to ${program.name} interview questions and answers on the go.`,
      }} />
      <section className="edu-feature-hero listen-hero">
        <div className="wrap">
          <span className="tag">{program.shortName} · LISTEN</span>
          <h1>{program.name} interview audio</h1>
          <p className="lead">Listen on the go. Each question is followed by a short pause, then the answer.</p>
          <p className="listen-narration">Narrated by Qubi, AI guide.</p>
        </div>
      </section>
      <ListenPlayer program={program} playlists={playlists} />
    </>
  )
}