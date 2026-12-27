import { useEffect, useRef, useState } from 'react'
import { ArrowUp, BookOpen, Briefcase, Building2, Gift, GraduationCap, HelpCircle, Layers, Play, RefreshCw, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import courseCatalog from '../data/courseCatalog.js'
import { branches } from '../data/company.js'
import javaMcqTracks from '../data/javaMcqs.js'
import { eduSiteCopy, educator } from '../data/site.js'
import WaitingListBanner from './home/WaitingListBanner.jsx'
import PageMetadata from './PageMetadata.jsx'
import Roadmap from './company/Roadmap.jsx'

const audienceIcons = { GraduationCap, Briefcase, RefreshCw, TrendingUp }
const factIcons = [BookOpen, HelpCircle, Layers, Gift]
const branchIcons = {
  now: GraduationCap,
  future: Briefcase,
  later: Building2,
}

export default function HomePage() {
  const copy = eduSiteCopy.home
  const modules = courseCatalog[0].courses
  const questions = javaMcqTracks.flatMap((track) => track.questions ?? [])
  const practiceTopics = new Set(questions.map((question) => question.topic).filter(Boolean))
  const facts = [
    { value: modules.length, label: copy.facts.modulesLabel },
    { value: questions.length, label: copy.facts.questionsLabel },
    { value: practiceTopics.size, label: copy.facts.topicsLabel },
    { value: copy.facts.freeValue, label: copy.facts.freeLabel },
  ]
  const homeRef = useRef(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const home = homeRef.current
    if (!home || typeof window.IntersectionObserver !== 'function') return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const revealItems = home.querySelectorAll('.home-reveal')
    const observer = new window.IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })

    home.dataset.revealEnabled = 'true'
    revealItems.forEach((item) => observer.observe(item))

    return () => {
      observer.disconnect()
      delete home.dataset.revealEnabled
    }
  }, [])

  useEffect(() => {
    const updateBackToTop = () => {
      const footer = document.querySelector('.site-footer')
      const footerIsVisible = footer && footer.getBoundingClientRect().top < window.innerHeight
      setShowBackToTop(window.scrollY > 600 && !footerIsVisible)
    }

    updateBackToTop()
    window.addEventListener('scroll', updateBackToTop, { passive: true })
    return () => window.removeEventListener('scroll', updateBackToTop)
  }, [])

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="home-page" ref={homeRef}>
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
          <div className="home-hero-code-wrap">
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
        </div>
        <div className="wrap home-facts-wrap">
          <ul className="home-facts" aria-label={`${copy.facts.modulesLabel}, ${copy.facts.questionsLabel}, ${copy.facts.topicsLabel}, ${copy.facts.freeValue}`}>
            {facts.map((fact, index) => {
              const Icon = factIcons[index]
              return (
                <li className="home-fact" key={fact.label}>
                  <Icon aria-hidden="true" />
                  <span className="home-fact-copy">
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section home-reveal" aria-labelledby="home-audience-heading">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">{copy.audience.eyebrow}</span>
            <h2 id="home-audience-heading">{copy.audience.heading}</h2>
          </div>
          <div className="grid home-audience-grid">
            {copy.audience.cards.map((card) => {
              const Icon = audienceIcons[card.icon]
              return (
                <article className="card home-audience-card" key={card.title}>
                  <Icon className="home-audience-icon" aria-hidden="true" />
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section home-reveal" aria-labelledby="why-program-heading">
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

      <section className="section edu-course-catalog home-reveal" aria-labelledby="program-preview-heading">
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

      <section className="section home-reveal" aria-labelledby="practice-teaser-heading">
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

      <section className="section home-reveal" aria-labelledby="home-educator-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="home-educator-heading">{copy.educator.heading}</h2>
          </div>
          <article className="card home-educator-card">
            {educator.videoUrl ? (
              <iframe className="home-educator-video" src={educator.videoUrl} title={copy.educator.videoTitle} allowFullScreen />
            ) : (
              <div className="home-educator-video home-educator-video-placeholder" role="img" aria-label={copy.educator.videoPlaceholderAccessibleLabel}>
                <Play aria-hidden="true" />
                <span>{copy.educator.videoPlaceholderLabel}</span>
              </div>
            )}
            <div className="edu-educator-content">
              <h3>{educator.name}</h3>
              <p className="edu-educator-role">{educator.role}</p>
              <p>{educator.bio}</p>
              <ul className="ticks">
                {educator.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="edu-cta-section home-reveal">
        <div className="wrap edu-cta">
          <div>
            <span className="tag">{copy.closing.eyebrow}</span>
            <h2>{copy.closing.heading}</h2>
            <p>{copy.closing.description}</p>
          </div>
          <Link className="btn solid" to="/contact">{copy.closing.button}</Link>
        </div>
      </section>
      <section className="section home-company-section home-reveal" aria-labelledby="home-company-heading">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">The QUBION family</span>
            <h2 id="home-company-heading">QUBION Technology</h2>
            <p>QUBION Edu is live today. More branches are on the way.</p>
          </div>
          <div className="grid home-company-grid">
            {branches.map((branch) => {
              const Icon = branchIcons[branch.id]
              const isLive = branch.status === 'live'

              return (
                <article className={`card home-company-card${isLive ? '' : ' is-coming-soon'}`} key={branch.id}>
                  <Icon className="home-company-icon" aria-hidden="true" />
                  <span className={`home-company-status${isLive ? ' is-live' : ''}`}>
                    {isLive ? 'Live' : 'Coming soon'}
                  </span>
                  <h3>{branch.name}</h3>
                  <p>{branch.description}</p>
                  {isLive && branch.href && <Link className="card-action" to={branch.href}>Open</Link>}
                </article>
              )
            })}
          </div>
          <Roadmap compact />
        </div>
      </section>
      <WaitingListBanner copy={copy.waitingList} />
      {showBackToTop && (
        <button className="back-to-top" type="button" onClick={scrollToTop}>
          <ArrowUp aria-hidden="true" />
          <span>{copy.backToTop.label}</span>
        </button>
      )}
    </div>
  )
}