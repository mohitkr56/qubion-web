import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'
import Logo from './Logo.jsx'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef(null)
  const { pathname } = useLocation()
  const copy = eduSiteCopy.navigation

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="nav">
        <Link className="brand" to="/" aria-label={copy.brandLabel} onClick={closeMenu}>
          <Logo size={34} />
          <span>
            {copy.brandName}<small>{copy.brandSubtext}</small>
          </span>
        </Link>

        <button
          ref={menuButtonRef}
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle-icon" aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          aria-label={copy.menuLabel}
        >
          <ul>
            {copy.links.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  onClick={closeMenu}
                >
                  <span className="file-tab-label">{item.fileLabel}</span>
                  <span className="nav-link-text">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <Link className="btn solid sm nav-action" to="/practice" onClick={closeMenu}>
            {copy.action}
          </Link>
        </nav>
      </div>
    </header>
  )
}
