import { Link } from 'react-router-dom'
import courseCatalog from '../data/courseCatalog.js'
import { eduSiteCopy } from '../data/site.js'
import PageMetadata from './PageMetadata.jsx'

export default function HomePage() {
  const copy = eduSiteCopy.home
  const modules = courseCatalog[0].courses

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.home} />
      <section className="edu-hero">
        <div className="wrap edu-hero-grid">
          <div>
            <span className="tag">{copy.hero.eyebrow}</span>
            <h1>{copy.hero.heading}</h1>
            <p className="lead">{copy.hero.description}</p>
            <div className="cta">
              <Link className="btn solid" to="/program">{copy.hero.programButton}</Link>
              <Link className="btn ghost" to="/practice">{copy.hero.practiceButton}</Link>
            </div>
          </div>
          <figure className="java-editor" aria-label={copy.hero.codeEditor.accessibleLabel}>
            <div className="java-editor-bar">
              <span className="java-editor-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="java-editor-file-name">{copy.hero.codeEditor.fileName}</span>
            </div>
            <pre className="java-editor-code"><code>{copy.hero.codeEditor.lines.map((line, index) => (
              <span className="java-code-line" key={index} style={{ animationDelay: `${index * 0.12}s` }}>
                {line.parts.map((part, partIndex) => (
                  part.kind
                    ? <span className={`syntax-${part.kind}`} key={partIndex}>{part.text}</span>
                    : <span key={partIndex}>{part.text}</span>
                ))}
              </span>
            ))}<span className="java-cursor" aria-hidden="true" /></code></pre>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="why-program-heading">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">{copy.highlights.eyebrow}</span>
            <h2 id="why-program-heading">{copy.highlights.heading}</h2>
          </div>
          <div className="grid">
            {copy.highlights.cards.map((card) => (
              <article className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section edu-course-catalog" aria-labelledby="program-preview-heading">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">{copy.modules.eyebrow}</span>
            <h2 id="program-preview-heading">{copy.modules.heading}</h2>
            <p>{copy.modules.description}</p>
          </div>
          <div className="grid edu-course-grid">
            {modules.map((module, index) => (
              <article className="card edu-course-card module-file-card" key={module.title}>
                <span className="module-file-tab">{eduSiteCopy.program.moduleFileLabel.replace('{number}', String(index + 1).padStart(2, '0'))}</span>
                <h3>{module.title}</h3>
                <ol className="module-code-lines">
                  {module.topics.slice(0, 3).map((topic, topicIndex) => (
                    <li key={topic}><span aria-hidden="true">{String(topicIndex + 1).padStart(2, '0')}</span><span>{topic}</span></li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <div className="cta">
            <Link className="btn solid" to="/program">{copy.modules.button}</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="practice-teaser-heading">
        <div className="wrap">
          <div className="card">
            <span className="tag">{copy.practice.eyebrow}</span>
            <h2 id="practice-teaser-heading">{copy.practice.heading}</h2>
            <p>{copy.practice.description}</p>
            <div className="cta">
              <Link className="btn solid" to="/practice">{copy.practice.button}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="edu-cta-section">
        <div className="wrap edu-cta">
          <div>
            <span className="tag">{copy.closing.eyebrow}</span>
            <h2>{copy.closing.heading}</h2>
            <p>{copy.closing.description}</p>
          </div>
          <Link className="btn solid" to="/contact">{copy.closing.button}</Link>
        </div>
      </section>
    </>
  )
}