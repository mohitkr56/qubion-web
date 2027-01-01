import { Link, Outlet, useLocation, useParams } from 'react-router-dom'
import { visiblePrograms } from '../config/rollout.js'
import { getProgramCategory, getProgramBySlug } from '../data/programs/index.js'
import { getListen } from '../data/listen/index.js'
import JavaTrademarkNotice from './JavaTrademarkNotice.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function TrainerProgramLayout() {
  const { programSlug } = useParams()
  const { pathname } = useLocation()
  const program = getProgramBySlug(programSlug)
  const isVisible = program && visiblePrograms().some(({ id }) => id === program.id)

  if (!isVisible) return <NotFound />

  const category = getProgramCategory(program.category)
  const accent = program.accent ?? category?.accent ?? 'var(--brand)'
  const basePath = `/trainer/${program.slug}`
  const hasListenEpisodes = getListen(program.slug)?.playlists?.some((playlist) => playlist.episodes?.length > 0) ?? false
  if (pathname === `${basePath}/listen` && !hasListenEpisodes) return <NotFound />
  const tabs = [
    { label: 'Overview', to: basePath, active: pathname === basePath },
    { label: 'Syllabus', to: `${basePath}/syllabus`, active: pathname === `${basePath}/syllabus` },
    { label: 'Practice', to: `${basePath}/practice`, active: pathname === `${basePath}/practice` },
    ...(hasListenEpisodes ? [{ label: 'Listen', to: `${basePath}/listen`, active: pathname === `${basePath}/listen` }] : []),
  ]

  return (
    <div className="trainer-program-shell" style={{ '--program-accent': accent }}>
      <div className="wrap">
        <div className="trainer-program-breadcrumb-row">
          <nav className="program-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/trainer">Trainer</Link></li>
              {category && <li>{category.title}</li>}
              <li aria-current={pathname === basePath ? 'page' : undefined}>
                {pathname === basePath ? program.shortName : <Link to={basePath}>{program.shortName}</Link>}
              </li>
            </ol>
          </nav>
          <Link className="trainer-switch-program" to="/trainer">Switch program</Link>
        </div>
        <nav className="trainer-program-tabs" aria-label={`${program.shortName} sections`}>
          <ul>
            {tabs.map(({ label, to, active }) => (
              <li key={to}>
                <Link to={to} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Outlet context={{ program, category }} />
      {program.id === 'java-developer' && <JavaTrademarkNotice />}
    </div>
  )
}