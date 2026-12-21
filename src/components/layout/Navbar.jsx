import { Bell, Lock, LogOut, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { sitePages } from '../../app/sitePages.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import { getUnreadCounts, logoutAccount } from '../../services/portfolioApi.js'
import { confirmSignOut, toast } from '../../utils/alerts.js'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [badge, setBadge] = useState({ unreadCount: 0, chatUnlocked: false, chatUnreadCount: 0 })
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!user) return undefined
    let active = true
    const load = () => {
      getUnreadCounts()
        .then((data) => { if (active) setBadge(data) })
        .catch(() => {})
    }
    load()
    const timer = window.setInterval(load, 10000)
    return () => { active = false; window.clearInterval(timer) }
  }, [user, location.pathname])

  const links = user?.role === 'admin'
    ? [...sitePages, { label: 'Admin', path: '/admin' }]
    : [...sitePages, { label: 'Chat with Bhram', path: '/chat', isChat: true }]

  async function handleLogout() {
    const confirmed = await confirmSignOut()
    if (!confirmed) return
    try { await logoutAccount() } catch { /* Clear the local view even if the session expired. */ }
    setUser(null)
    toast.success('Signed out successfully.')
    navigate('/login', { replace: true })
  }

  return (
    <header className="nav-wrap">
      <nav className="navbar shell" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="Bhram Dev home"><span className="brand-mark">B</span><span>Bhram <b>Dev</b></span></NavLink>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(({ label, path, isChat }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''} ${isChat ? 'nav-link-chat' : ''}`}
            >
              {isChat && !badge.chatUnlocked && <Lock size={12} aria-hidden="true" />}
              <span>{label}</span>
              {isChat && badge.chatUnreadCount > 0 && <span className="nav-mini-badge">{badge.chatUnreadCount > 9 ? '9+' : badge.chatUnreadCount}</span>}
            </NavLink>
          ))}
        </div>
        <div className="nav-actions">
          <NavLink
            to="/notifications"
            className={({ isActive }) => `icon-button notification-button ${isActive ? 'active' : ''}`}
            aria-label={`Notifications${badge.unreadCount ? ` (${badge.unreadCount} unread)` : ''}`}
            title="Notifications"
          >
            <Bell size={18} />
            {badge.unreadCount > 0 && <span className="notification-badge">{badge.unreadCount > 99 ? '99+' : badge.unreadCount}</span>}
          </NavLink>
          <button className="icon-button logout-button" aria-label="Log out" title="Log out" onClick={handleLogout}><LogOut size={17} /></button>
          <button className="icon-button mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
    </header>
  )
}
