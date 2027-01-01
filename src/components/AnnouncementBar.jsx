import { Pause, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getActiveAnnouncements, getKolkataDate } from '../data/announcements.js'

const DISMISSED_KEY = 'qubion-announcement-dismissed'

function AnnouncementItems({ items, tabIndex }) {
  return items.map((item, index) => (
    <span className="announcement-item" key={item.id}>
      {index > 0 && <span className="announcement-separator" aria-hidden="true">✦</span>}
      {item.href ? <a href={item.href} tabIndex={tabIndex}>{item.text}</a> : <span>{item.text}</span>}
    </span>
  ))
}

export default function AnnouncementBar() {
  const [today, setToday] = useState(getKolkataDate)
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISSED_KEY) === 'true'
    } catch {
      return false
    }
  })
  const [manuallyPaused, setManuallyPaused] = useState(false)
  const [linkFocused, setLinkFocused] = useState(false)
  const [distance, setDistance] = useState(0)
  const [speed, setSpeed] = useState(() => window.matchMedia('(max-width: 600px)').matches ? 34 : 50)
  const segmentRef = useRef(null)
  const items = getActiveAnnouncements(today)

  useEffect(() => {
    const timer = window.setInterval(() => setToday(getKolkataDate()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const segment = segmentRef.current
    if (!segment) return undefined

    const updateDistance = () => setDistance(segment.scrollWidth)
    updateDistance()
    const observer = new ResizeObserver(updateDistance)
    observer.observe(segment)
    return () => observer.disconnect()
  }, [items.length])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 600px)')
    const updateSpeed = () => setSpeed(mediaQuery.matches ? 34 : 50)
    updateSpeed()
    mediaQuery.addEventListener('change', updateSpeed)
    return () => mediaQuery.removeEventListener('change', updateSpeed)
  }, [])

  if (!items.length || dismissed) return null

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, 'true')
    } catch {}
    setDismissed(true)
  }

  const handleBlur = (event) => {
    const nextTarget = event.relatedTarget
    if (!nextTarget || !event.currentTarget.contains(nextTarget) || !nextTarget.closest?.('a')) {
      setLinkFocused(false)
    }
  }

  return (
    <aside
      className="announcement-bar"
      aria-label="Announcements"
      onFocusCapture={(event) => {
        if (event.target.closest?.('a')) setLinkFocused(true)
      }}
      onBlurCapture={handleBlur}
    >
      <div className="announcement-marquee">
        <div
          className={`announcement-track${manuallyPaused || linkFocused ? ' is-paused' : ''}`}
          style={{
            '--announcement-distance': `${distance}px`,
            '--announcement-duration': `${distance / speed}s`,
          }}
        >
          <div className="announcement-segment" ref={segmentRef} aria-hidden="true">
            <AnnouncementItems items={items} tabIndex={-1} />
          </div>
          <div className="announcement-segment announcement-segment-duplicate" aria-hidden="true">
            <AnnouncementItems items={items} tabIndex={-1} />
          </div>
        </div>
      </div>

      <div className="announcement-controls">
        <button
          className="announcement-control announcement-pause"
          type="button"
          aria-label={manuallyPaused ? 'Play announcements' : 'Pause announcements'}
          aria-pressed={manuallyPaused}
          onClick={() => setManuallyPaused((paused) => !paused)}
        >
          {manuallyPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
        <button className="announcement-control" type="button" aria-label="Close announcements" onClick={dismiss}>
          <X aria-hidden="true" />
        </button>
      </div>

      <ul className="announcement-accessible-list visually-hidden" aria-label="Current announcements">
        {items.map((item) => (
          <li key={item.id}>
            {item.href ? <a href={item.href}>{item.text}</a> : item.text}
          </li>
        ))}
      </ul>
    </aside>
  )
}