import { Link } from 'react-router-dom'
import { programCategories } from '../data/programs/index.js'

export default function ProgramSwitcher({ programs, selectedProgramId, basePath, label = 'Choose a program' }) {
  if (programs.length < 2) return null
  const groups = programCategories.map((category) => ({
    category,
    programs: programs.filter((program) => program.category === category.id),
  })).filter((group) => group.programs.length > 0)

  return (
    <nav className="program-switcher" aria-label={label}>
      <div className="wrap">
        <div className="program-switcher-groups">
          {groups.map(({ category, programs: categoryPrograms }) => (
            <div className="program-switcher-group" key={category.id}>
              <span className="program-switcher-label">{category.groupLabel}</span>
              <span className="program-switcher-divider" aria-hidden="true" />
              <ul aria-label={`${category.label} programs`}>
                {categoryPrograms.map((program, index) => {
                  const isSelected = program.id === selectedProgramId

                  return (
                    <li key={program.id}>
                      <Link
                        to={`${basePath}?p=${encodeURIComponent(program.id)}`}
                        aria-current={isSelected ? 'page' : undefined}
                        className={isSelected ? 'is-selected' : undefined}
                      >
                        {program.shortName}
                      </Link>
                      {index < categoryPrograms.length - 1 && <span className="program-switcher-separator" aria-hidden="true">·</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}