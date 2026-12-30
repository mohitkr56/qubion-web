import { Link } from 'react-router-dom'
import { getProgramCategory } from '../data/programs/index.js'

export default function ProgramSwitcher({ programs, selectedProgramId, basePath, label = 'Choose a program' }) {
  if (programs.length < 2) return null

  return (
    <nav className="program-switcher" aria-label={label}>
      <div className="wrap">
        <ul>
          {programs.map((program) => {
            const isSelected = program.id === selectedProgramId
            const categoryAccent = getProgramCategory(program.category)?.accent

            return (
              <li key={program.id}>
                <Link
                  to={`${basePath}?p=${encodeURIComponent(program.id)}`}
                  aria-current={isSelected ? 'page' : undefined}
                  className={isSelected ? 'is-selected' : undefined}
                  style={{ '--program-accent': program.accent ?? categoryAccent ?? 'var(--brand)' }}
                >
                  <span className="program-switcher-dot" aria-hidden="true" />
                  {program.shortName}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}