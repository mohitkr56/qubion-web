import { Link } from 'react-router-dom'

export default function ProgramSwitcher({ programs, selectedProgramId, basePath, label = 'Choose a program' }) {
  if (programs.length < 2) return null

  return (
    <nav className="program-switcher" aria-label={label}>
      <div className="wrap">
        <ul>
          {programs.map((program) => {
            const isSelected = program.id === selectedProgramId

            return (
              <li key={program.id}>
                <Link
                  to={`${basePath}?p=${encodeURIComponent(program.id)}`}
                  aria-current={isSelected ? 'page' : undefined}
                  className={isSelected ? 'is-selected' : undefined}
                >
                  {program.shortName}
                  {isSelected && <span className="program-switcher-check" aria-hidden="true">✓</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}