import { Bell, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { sitePages } from '../../app/sitePages.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import { logoutAccount } from '../../services/portfolioApi.js'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const links = user?.role === 'admin' ? [...sitePages, { label: 'Admin', path: '/admin' }] : sitePages

  async function handleLogout() {
    try { await logoutAccount() } catch { /* Clear the local view even if the session expired. */ }
    setUser(null)
    navigate('/login', { replace: true })
  }

  return (
    <header className="nav-wrap">
      <nav className="navbar shell" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="Bhram Dev home"><span className="brand-mark">B</span><span>Bhram <b>Dev</b></span></NavLink>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(({ label, path }) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>)}
        </div>
        <div className="nav-actions">
          <NavLink to="/notifications" className={({ isActive }) => `icon-button notification-button ${isActive ? 'active' : ''}`} aria-label="Notifications" title="Notifications"><Bell size={18} /><span className="notification-dot" /></NavLink>
          <button className="icon-button logout-button" aria-label="Log out" title="Log out" onClick={handleLogout}><LogOut size={17} /></button>
          <button className="icon-button mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
    </header>
  )
}
