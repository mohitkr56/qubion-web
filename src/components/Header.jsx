import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BookOpen, ClipboardList, Home, Info, Mail, Moon, Sun, UserRound } from 'lucide-react'
import { useAuth } from '../auth/AuthContext.jsx'
import { eduSiteCopy } from '../data/site.js'
import supabase from '../lib/supabase.js'

const navigationIcons = {
  '/': Home,
  '/program': BookOpen,
  '/practice': ClipboardList,
  '/about': Info,
  '/contact': Mail,
  '/account': UserRound,
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const menuButtonRef = useRef(null)
  const { pathname } = useLocation()
  const { session } = useAuth()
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
  const signOut = async () => {
    if (!supabase) return
    try {
      const { error } = await supabase.auth.signOut()
      if (error) return
    } catch {
      return
    }
    closeMenu()
  }
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.dataset.theme = nextTheme
    root.dataset.themeTransition = 'true'
    window.setTimeout(() => delete root.dataset.themeTransition, 200)

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = window.getComputedStyle(root).getPropertyValue('--color-background').trim()

    try {
      window.localStorage.setItem('qubion-theme', nextTheme)
    } catch {}

    setTheme(nextTheme)
  }

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="nav">
        <Link className="brand" to="/" aria-label={copy.brandLabel} onClick={closeMenu}>
          <span className="brand-mark">
            <img src="/brand/logo-mark-256.png" width="40" height="40" alt="QUBION logo" />
          </span>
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
            {copy.links.filter((item) => item.authOnly !== 'signed-out' || !session).map((item) => {
              const Icon = navigationIcons[item.to]

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => (isActive ? 'active' : undefined)}
                    onClick={closeMenu}
                  >
                    <Icon className="nav-link-icon" aria-hidden="true" />
                    <span className="nav-link-text">{item.label}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
          {session && (
            <button className="nav-signout" type="button" onClick={signOut}>
              {copy.signOut}
            </button>
          )}
          <Link className="btn solid sm nav-action" to="/practice" onClick={closeMenu}>
            {copy.action}
          </Link>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  )
}
