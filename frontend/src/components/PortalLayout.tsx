import { useEffect, useState } from 'react'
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
  const [health, setHealth] = useState<ApiHealth | null>(null)
  const [healthError, setHealthError] = useState('')
  const location = useLocation()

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

  const currentLabel = navigationGroups
    .flatMap((group) => group.items)
    .find((item) => item.path === location.pathname)?.label ?? 'Overview'

  return (
    <div className="portal-shell">
      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}

      <aside className={`portal-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="sidebar-brand">
          <Link to="/" className="brand-lockup" aria-label="UPZ home">
            <span className="brand-mark"><GraduationCap size={24} /></span>
            <span><strong>UPZ</strong><small>UNIVERSITY PORTAL</small></span>
          </Link>
          <button className="icon-button sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={19} /></button>
        </div>

        <div className="institution-switch">
          <span className="institution-seal">U</span>
          <span><strong>University of Prizren</strong><small>Academic workspace</small></span>
          <ChevronDown size={16} />
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-group-label">{group.label}</p>
              {group.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  to={path}
                  key={path}
                  onClick={() => setSidebarOpen(false)}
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

      <div className="portal-main">
        <header className="portal-topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
            <div className="breadcrumb"><span>University</span><span className="breadcrumb-slash">/</span><strong>{currentLabel}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className={`connection-pill ${health ? 'is-connected' : 'is-disconnected'}`} title={health ? `Database ${health.database}` : healthError || 'Checking API connection'}>
              <span className="connection-dot" />
              <span>{health ? 'API connected' : 'API offline'}</span>
            </div>
            <button className="icon-button topbar-search-button" aria-label="Search"><Search size={19} /></button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><span /></button>
            <div className="profile-menu-wrap">
              <button className="profile-trigger" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen}>
                <span className="avatar avatar-navy">AK</span>
                <span className="profile-label"><strong>Arben Kelmendi</strong><small>University administrator</small></span>
                <ChevronDown size={15} />
              </button>
              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="dropdown-user"><strong>Preview account</strong><span>Role-based UI preview</span></div>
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
