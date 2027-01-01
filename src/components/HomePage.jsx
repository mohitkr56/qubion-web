import { useEffect, useRef, useState } from 'react'
import { ArrowUp, BookOpen, BookOpenCheck, Briefcase, CircleCheck, Clock3, GraduationCap, Presentation, Route, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { about, approach, homeHero } from '../data/company.js'
import { divisions as divisionData } from '../data/divisions.js'
import { features, visibleDivisions } from '../config/rollout.js'
import PageMetadata from './PageMetadata.jsx'
import Roadmap from './company/Roadmap.jsx'
import UpcomingLiveClasses from './home/UpcomingLiveClasses.jsx'
import LearningBeyondScreens from './home/LearningBeyondScreens.jsx'
import QubiGuide from './QubiGuide.jsx'
import { getWhatsAppLink } from '../lib/contact.js'

const divisionIcons = { Briefcase, Presentation, BookOpen, GraduationCap }
const approachIcons = { ShieldCheck, Route, BookOpenCheck }
const visibleDivisionList = visibleDivisions(divisionData)
const homeMetadata = {
  title: 'QUBION Technology',
  description: `${homeHero.tagline} ${homeHero.subtext}`,
}

export default function HomePage() {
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
      <PageMetadata metadata={homeMetadata} />
      <section className="edu-hero company-home-hero">
        <div className="wrap edu-hero-grid">
          <div className="home-hero-copy">
            <span className="tag">{homeHero.eyebrow}</span>
            <h1>{homeHero.heading}</h1>
            <p className="lead">{homeHero.tagline}</p>
            <p className="home-hero-subtext">{homeHero.subtext}</p>
            <div className="cta">
              <Link className="btn solid" to={homeHero.primaryAction.href}>{homeHero.primaryAction.label}</Link>
              <Link className="btn ghost" to={homeHero.secondaryAction.href}>{homeHero.secondaryAction.label}</Link>
            </div>
            <section className="card home-hero-divisions" aria-labelledby="home-hero-divisions-heading">
              <h2 id="home-hero-divisions-heading">Our divisions</h2>
              <ul className="home-hero-division-list">
                {visibleDivisionList.map((division) => {
                  const isLive = division.status === 'live'
                  const StatusIcon = isLive ? CircleCheck : Clock3
                  return (
                    <li key={division.id}>
                      <Link to={division.path}>{division.name}</Link>
                      <span className={`home-division-status${isLive ? ' is-live' : ''}`}>
                        <StatusIcon aria-hidden="true" />{isLive ? 'Live' : 'Coming soon'}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>
          </div>
          <div className="home-hero-side">
            <QubiGuide />
          </div>
        </div>
      </section>

      <UpcomingLiveClasses />
      <LearningBeyondScreens />

      <section className="section home-about-section home-reveal" aria-labelledby="home-about-heading">
        <div className="wrap home-about-layout">
          <div className="sec-head">
            <span className="tag">QUBION Technology</span>
            <h2 id="home-about-heading">About QUBION</h2>
          </div>
          <div className="home-about-copy">
            {about.map((line) => <p key={line}>{line}</p>)}
          </div>
        </div>
      </section>

      {visibleDivisionList.length >= 2 && (
        <section className="section home-divisions-section home-reveal" id="home-divisions" aria-labelledby="home-divisions-heading">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="home-divisions-heading">Our divisions</h2>
            </div>
            <div className="grid home-divisions-grid">
              {visibleDivisionList.map((division) => {
                const Icon = divisionIcons[division.icon]
                const isLive = division.status === 'live'
                const StatusIcon = isLive ? CircleCheck : Clock3
                const notifyMessage = `Hi, please notify me when ${division.name} starts.`
                const notifyHref = isLive ? '' : getWhatsAppLink(notifyMessage)

                return (
                  <article className={`card home-division-card${isLive ? '' : ' is-coming-soon'}`} key={division.id}>
                    <Icon className="division-icon" aria-hidden="true" />
                    <span className={`home-division-status${isLive ? ' is-live' : ''}`}>
                      <StatusIcon aria-hidden="true" />{isLive ? 'Live' : 'Coming soon'}
                    </span>
                    <h3>{division.name}</h3>
                    <p>{division.tagline}</p>
                    <ul className="home-division-highlights">
                      {division.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    {isLive ? (
                      <Link className="card-action" to={division.path}>Explore</Link>
                    ) : notifyHref ? (
                      <a className="card-action" href={notifyHref} target="_blank" rel="noopener noreferrer">Get notified</a>
                    ) : (
                      <Link className="card-action" to="/contact">Contact us</Link>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {features.showRoadmap && visibleDivisionList.length >= 2 && (
        <section className="section home-roadmap-section home-reveal" aria-label="QUBION roadmap preview">
          <div className="wrap">
            <Roadmap compact />
          </div>
        </section>
      )}

      <section className="section home-approach-section home-reveal" aria-labelledby="home-approach-heading">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="home-approach-heading">Our approach</h2>
          </div>
          <div className="grid home-approach-grid">
            {approach.map((item) => {
              const Icon = approachIcons[item.icon]
              return (
                <article className="card home-approach-card" key={item.id}>
                  <Icon className="home-approach-icon" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {showBackToTop && (
        <button className="back-to-top" type="button" onClick={scrollToTop}>
          <ArrowUp aria-hidden="true" />
          <span>Back to top</span>
        </button>
      )}
    </div>
  )
}