import DivisionContactButton from '../components/DivisionContactButton.jsx'
import PageMetadata from '../components/PageMetadata.jsx'
import { divisions } from '../data/divisions.js'
import { reading, writing } from '../data/books.js'

const division = divisions.find((item) => item.id === 'books')
const metadata = {
  title: 'QUBION Books | Stories, writing and reading',
  description: 'Follow book writing projects and novel reading at QUBION Books.',
}

function BookList({ items, emptyMessage }) {
  if (!items.length) return <p className="division-empty">{emptyMessage}</p>

  return (
    <div className="grid division-content-grid">
      {items.map((item) => (
        <article className="card division-content-card" key={item.title}>
          <h3>{item.title}</h3>
          {item.author && <p>By {item.author}</p>}
          {item.type && <p>{item.type}</p>}
          {item.summary && <p>{item.summary}</p>}
          {item.review && <p>{item.review}</p>}
          <span className="pill later">{item.status}</span>
          {item.link && <a className="card-action" href={item.link} target="_blank" rel="noopener noreferrer">Read more</a>}
        </article>
      ))}
    </div>
  )
}

export default function Books() {
  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero division-hero">
        <div className="wrap">
          <span className="tag">QUBION division</span>
          <h1>{division.name}</h1>
          <p className="lead">{division.tagline}</p>
          <p className="division-description">{division.description}</p>
          <div className="cta">
            <DivisionContactButton
              divisionName="QUBION Books"
              message="Hello QUBION Books, I would like to know about your writing and reading updates."
            />
          </div>
        </div>
      </section>

      <section className="section division-section" aria-labelledby="books-highlights-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="books-highlights-heading">What you will find here</h2></div>
          <ul className="division-highlights">
            {division.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      </section>

      <section className="section division-section" aria-labelledby="books-writing-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="books-writing-heading">Writing</h2></div>
          <BookList items={writing} emptyMessage="Coming soon." />
        </div>
      </section>

      <section className="section division-section" aria-labelledby="books-reading-heading">
        <div className="wrap">
          <div className="sec-head"><h2 id="books-reading-heading">Reading</h2></div>
          <BookList items={reading} emptyMessage="Coming soon." />
        </div>
      </section>

      <section className="section division-section">
        <div className="wrap">
          <article className="card division-coming-soon">
            <span className="pill later">Coming soon</span>
            <h2>Book updates</h2>
            <p>Writing and reading updates will appear here when they are ready.</p>
          </article>
        </div>
      </section>
    </>
  )
}