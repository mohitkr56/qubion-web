import { Link, useLocation } from 'react-router-dom'
import { features } from '../config/rollout.js'

export default function TrainerNavigation() {
  const { pathname } = useLocation()
  const links = [
    { label: 'Overview', to: '/trainer', match: (path) => path === '/trainer' },
    { label: 'Program', to: '/program', match: (path) => path === '/program' || path.startsWith('/program/') },
    { label: 'Practice', to: '/practice', match: (path) => path === '/practice' },
    ...(features.progress ? [{ label: 'My progress', to: '/account', match: (path) => path === '/account' }] : []),
    ...(features.teams ? [{ label: 'For teams', to: '/trainer/teams', match: (path) => path === '/trainer/teams' }] : []),
  ]

  return (
    <nav className="trainer-subnav" aria-label="Trainer pages">
      <div className="wrap">
        <ul>
          {links.map((link) => {
            const isActive = link.match(pathname)

            return (
              <li key={link.to}>
                <Link className={isActive ? 'active' : undefined} to={link.to} aria-current={isActive ? 'page' : undefined}>
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}