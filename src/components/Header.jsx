import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { authConfigured } from '../config/auth.js'
import { useAuth } from '../lib/authContext.js'
import { features, visibleDivisions } from '../config/rollout.js'
import { divisions } from '../data/divisions.js'
import { eduSiteCopy } from '../data/site.js'

const Avatar = authConfigured || import.meta.env.DEV ? lazy(() => import('./Avatar.jsx')) : null

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const menuButtonRef = useRef(null)
  const accountMenuRef = useRef(null)
  const accountMenuButtonRef = useRef(null)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { session, user, profile, isPreview, previewHeader, signOut: authSignOut } = useAuth()
  const headerUser = isPreview ? previewHeader?.user : user
  const headerProfile = isPreview ? previewHeader?.profile : profile
  const copy = eduSiteCopy.navigation
  const isTrainerPath = pathname === '/trainer'
    || pathname.startsWith('/trainer/')
    || pathname === '/program'
    || pathname.startsWith('/program/')
    || pathname === '/practice'
    || pathname === '/account'
  const visibleDivisionPaths = new Set(visibleDivisions(divisions).map((division) => division.path))

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setAccountMenuOpen(false)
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

  useEffect(() => {
    if (!accountMenuOpen) return undefined

    accountMenuRef.current?.querySelector('[role="menuitem"]')?.focus()
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false)
        accountMenuButtonRef.current?.focus()
      }
    }
    const closeOutside = (event) => {
      if (!accountMenuRef.current?.contains(event.target)) setAccountMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [accountMenuOpen])

  const closeMenu = () => setMenuOpen(false)
  const handleSignOut = async () => {
    try {
      const result = await authSignOut()
      if (result?.previewOnly) {
        closeMenu()
        setAccountMenuOpen(false)
        return
      }
    } catch {
      return
    }
    closeMenu()
    setAccountMenuOpen(false)
    navigate('/', { replace: true })
  }
  const handleAccountMenuKeyDown = (event) => {
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
    if (!keys.includes(event.key)) return
    const items = [...(accountMenuRef.current?.querySelectorAll('[role="menuitem"]') ?? [])]
    if (!items.length) return
    event.preventDefault()
    const currentIndex = items.indexOf(document.activeElement)
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? items.length - 1
        : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    items[nextIndex]?.focus()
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
            <img src="/brand/logo-mark-256.png" width="40" height="40" alt="QUBION" />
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
            {copy.links.filter((item) => {
              if (item.authOnly === 'signed-out' && session) return false
              const division = divisions.find((entry) => entry.path === item.to)
              return !division || visibleDivisionPaths.has(item.to)
            }).map((item) => {
              const isActive = item.to === '/trainer'
                ? isTrainerPath
                : item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to

              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={isActive ? 'active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    <span className="nav-link-text">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
          {features.login && authConfigured && !session && (
            <Link className="nav-auth-link" to="/login" onClick={closeMenu}>Log in</Link>
          )}
          {(features.login && authConfigured && user || isPreview && headerUser) && Avatar && (
            <div className="nav-account-control" ref={accountMenuRef}>
              <button
                ref={accountMenuButtonRef}
                className="profile-menu-trigger"
                type="button"
                aria-label="Open account menu"
                aria-haspopup="menu"
                aria-expanded={accountMenuOpen}
                onClick={() => setAccountMenuOpen((open) => !open)}
              >
                <Suspense fallback={<span className="profile-avatar-fallback" aria-hidden="true" />}>
                  <Avatar id={headerProfile?.avatar_id} name={headerProfile?.display_name || headerUser.user_metadata?.full_name || headerUser.user_metadata?.name || headerUser.email || 'User'} size={34} />
                </Suspense>
              </button>
              {accountMenuOpen && (
                <div className="profile-menu" role="menu" aria-label="Account menu" onKeyDown={handleAccountMenuKeyDown}>
                  {features.progress && <Link role="menuitem" to="/account" onClick={() => setAccountMenuOpen(false)}>My progress</Link>}
                  <Link role="menuitem" to="/profile" onClick={() => setAccountMenuOpen(false)}>Profile</Link>
                  <button role="menuitem" type="button" onClick={handleSignOut}>Log out</button>
                </div>
              )}
            </div>
          )}
          <Link
            className="btn solid sm nav-action"
            to="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Contact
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
