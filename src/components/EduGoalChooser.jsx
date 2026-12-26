import { useState } from 'react'
import courseCatalog from '../data/courseCatalog.js'

const goalCards = courseCatalog.flatMap((group) => (
  (group.courses ?? []).map((course) => ({
    id: course.goal,
    title: course.goal,
    tagline: course.tagline,
    searchText: `${course.title} ${course.description}`,
    href: group.path ?? '/edu/courses',
  }))
))

export default function EduGoalChooser() {
  const [searchTerm, setSearchTerm] = useState('')
  const query = searchTerm.trim().toLowerCase()
  const filteredGoals = goalCards.filter((goal) => (
    `${goal.title} ${goal.tagline} ${goal.searchText}`.toLowerCase().includes(query)
  ))

  return (
    <section className="section edu-goals" aria-labelledby="edu-goals-heading">
      <div className="wrap">
        <header className="edu-course-heading">
          <span className="edu-course-eyebrow">Find your pathway</span>
          <h2 id="edu-goals-heading">Choose your goal</h2>
          <p>Explore practical learning paths for roles and skills across the IT industry.</p>
        </header>
        <div className="edu-goal-search">
          <label htmlFor="edu-goal-search">Search goals</label>
          <input
            id="edu-goal-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Try Java or Front-End Web Developer"
          />
        </div>
        {filteredGoals.length > 0 ? (
          <div className="grid edu-goal-grid">
            {filteredGoals.map((goal) => (
              <a className="card edu-course-pathway edu-goal-card" href={goal.href} key={goal.id}>
                <h3>{goal.title}</h3>
                <p>{goal.tagline}</p>
                <span className="edu-course-pathway-action">Explore pathway <span aria-hidden="true">&rarr;</span></span>
              </a>
            ))}
          </div>
        ) : (
          <p className="edu-goal-no-results" role="status">No results</p>
        )}
      </div>
    </section>
  )
}