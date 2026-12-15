import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { fetchApiHealth, type ApiHealth } from '../lib/api'
import { navigationGroups } from '../data'

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileViewport, setMobileViewport] = useState(false)
  const [health, setHealth] = useState<ApiHealth | null>(null)
  const [healthError, setHealthError] = useState('')
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null)
  const sidebarRef = useRef<HTMLElement>(null)
  const profileButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()

  const closeNavigation = useCallback(() => {
    setSidebarOpen(false)
    if (mobileViewport) {
      window.requestAnimationFrame(() => mobileMenuButtonRef.current?.focus())
    }
  }, [mobileViewport])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 700px)')
    const updateViewport = () => {
      setMobileViewport(mediaQuery.matches)
      if (!mediaQuery.matches) setSidebarOpen(false)
    }

    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchApiHealth(controller.signal)
      .then(setHealth)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setHealthError(error instanceof Error ? error.message : 'The API is unavailable.')
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!mobileViewport || !sidebarOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    sidebarRef.current?.querySelector<HTMLAnchorElement>('.nav-link')?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileViewport, sidebarOpen])

  useEffect(() => {
    if (!sidebarOpen && !profileOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (sidebarOpen && mobileViewport && event.key === 'Tab') {
        const focusableElements = sidebarRef.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')
        const firstElement = focusableElements?.[0]
        const lastElement = focusableElements?.[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement?.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault()
          firstElement?.focus()
        }
        return
      }

      if (event.key !== 'Escape') return
      if (sidebarOpen) {
        closeNavigation()
      }
      if (profileOpen) {
        setProfileOpen(false)
        profileButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [closeNavigation, mobileViewport, profileOpen, sidebarOpen])

  const currentLabel = navigationGroups
    .flatMap((group) => group.items)
    .find((item) => item.path === location.pathname)?.label ?? 'Overview'

  const connectionState = health ? 'connected' : healthError ? 'disconnected' : 'checking'

  return (
    <div className="portal-shell">
      {mobileViewport && sidebarOpen && <button type="button" className="sidebar-backdrop" onClick={closeNavigation} aria-label="Close navigation" tabIndex={-1} />}

      <aside
        ref={sidebarRef}
        className={`portal-sidebar ${sidebarOpen ? 'is-open' : ''}`}
        role={mobileViewport && sidebarOpen ? 'dialog' : undefined}
        aria-label="Portal navigation"
        aria-modal={mobileViewport && sidebarOpen ? true : undefined}
        inert={mobileViewport && !sidebarOpen}
      >
        <div className="sidebar-brand">
          <Link to="/" className="brand-lockup" aria-label="UPZ home">
            <span className="brand-mark"><GraduationCap size={24} /></span>
            <span><strong>UPZ</strong><small>UNIVERSITY PORTAL</small></span>
          </Link>
          <button type="button" className="icon-button sidebar-close" onClick={closeNavigation} aria-label="Close navigation"><X size={19} /></button>
        </div>

        <div className="institution-switch">
          <span className="institution-seal">U</span>
          <span><strong>University of Prizren</strong><small>Academic workspace</small></span>
          <ChevronDown size={16} />
        </div>

        <nav id="portal-navigation" className="sidebar-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-group-label">{group.label}</p>
              {group.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  to={path}
                  key={path}
                  onClick={closeNavigation}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <span className="support-icon"><CircleHelp size={17} /></span>
            <div><strong>Need a hand?</strong><small>Visit the help center</small></div>
            <span className="support-arrow">↗</span>
          </div>
          <div className="sidebar-version"><span className="online-dot" /> Preview environment <span>v0.1</span></div>
        </div>
      </aside>

      <div className="portal-main" inert={mobileViewport && sidebarOpen}>
        <header className="portal-topbar">
          <div className="topbar-left">
            <button
              ref={mobileMenuButtonRef}
              type="button"
              className="icon-button mobile-menu-button"
              onClick={() => {
                setProfileOpen(false)
                setSidebarOpen(true)
              }}
              aria-label="Open navigation"
              aria-controls="portal-navigation"
              aria-expanded={sidebarOpen}
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb"><span>University</span><span className="breadcrumb-slash">/</span><strong>{currentLabel}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className={`connection-pill is-${connectionState}`} title={health ? `Database ${health.database}` : healthError || 'Checking API connection'} aria-live="polite">
              <span className="connection-dot" />
              <span>{health ? 'API connected' : healthError ? 'API offline' : 'Checking API…'}</span>
            </div>
            <button className="icon-button topbar-search-button" aria-label="Search"><Search size={19} /></button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><span /></button>
            <div className="profile-menu-wrap">
              <button
                ref={profileButtonRef}
                type="button"
                className="profile-trigger"
                onClick={() => setProfileOpen((open) => !open)}
                aria-controls={profileOpen ? 'preview-account-menu' : undefined}
                aria-expanded={profileOpen}
              >
                <span className="avatar avatar-navy">PA</span>
                <span className="profile-label"><strong>Preview account</strong><small>Demo environment</small></span>
                <ChevronDown size={15} />
              </button>
              {profileOpen && (
                <div className="profile-dropdown" id="preview-account-menu">
                  <div className="dropdown-user"><strong>Preview account</strong><span>Authentication is not connected.</span></div>
                  <Link to="/portal/settings" onClick={() => setProfileOpen(false)}>Account settings</Link>
                  <Link to="/login" onClick={() => setProfileOpen(false)}>Sign-in screen</Link>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="preview-banner">
          <ShieldCheck size={15} />
          <span><strong>Design preview.</strong> Sample records are illustrative; real user authentication and academic workflows are not enabled yet.</span>
          <Link to="/login">Preview sign-in <span aria-hidden="true">→</span></Link>
        </div>

        <main className="portal-content"><Outlet /></main>
        <footer className="portal-footer">
          <span>© 2026 University of Prizren · Management workspace preview</span>
          <span><span className="online-dot" /> Secure environment design</span>
        </footer>
      </div>
    </div>
  )
}
