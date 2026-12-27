import { useState } from 'react'
import { Link } from 'react-router-dom'
import { eduFaq } from '../data/site.js'

export default function EduFaq() {
  const [expandedIndex, setExpandedIndex] = useState(0)

  return (
    <section className="section edu-faq" aria-labelledby="edu-faq-heading">
      <div className="wrap">
        <header className="edu-course-heading">
          <h2 id="edu-faq-heading">{eduFaq.heading}</h2>
        </header>
        <div className="edu-faq-list">
          {eduFaq.items.map((item, index) => {
            const isExpanded = expandedIndex === index
            const questionId = `edu-faq-question-${index}`
            const answerId = `edu-faq-answer-${index}`

            return (
              <article className="edu-faq-item" key={item.question}>
                <h3>
                  <button
                    className="edu-faq-question"
                    type="button"
                    id={questionId}
                    aria-expanded={isExpanded}
                    aria-controls={answerId}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="edu-faq-icon" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                  </button>
                </h3>
                <div
                  className="edu-faq-answer"
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isExpanded}
                >
                  <p>
                    {item.answer}
                    {item.link && <> <Link to={item.link.to}>{item.link.label}</Link></>}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}