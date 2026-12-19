import { Facebook, Github, Instagram, Mail, Youtube } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { sitePages } from '../../app/sitePages.js'
import { getHomeData } from '../../services/portfolioApi.js'
import './Footer.css'
import { useAuth } from '../auth/AuthProvider.jsx'

const socialIcons = { github: Github, mail: Mail, youtube: Youtube, instagram: Instagram, facebook: Facebook }
const defaultSocials = ['github', 'mail', 'youtube', 'instagram', 'facebook'].map((platform) => ({ platform }))

export default function Footer() {
  const [socialLinks, setSocialLinks] = useState(defaultSocials)
  const { user } = useAuth()

  useEffect(() => {
    let active = true
    getHomeData().then((data) => { if (active && data.socialLinks?.length) setSocialLinks(data.socialLinks) }).catch(() => {})
    return () => { active = false }
  }, [])

  return <footer className="footer">
    <div className="shell footer-inner">
      <Link to="/" className="footer-brand">Bhram <b>Dev</b><span className="footer-dot">.</span></Link>
      <p>Building useful applications with care, one thoughtful detail at a time.</p>
      <nav className="footer-pages" aria-label="Footer navigation">
        {sitePages.map(({ label, path }) => <Link key={path} to={path}>{label}</Link>)}
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
      </nav>
      <div className="social-links" aria-label="Social accounts">
        {socialLinks.map(({ platform, url, username }) => {
          const Icon = socialIcons[platform]
          return Icon ? <a key={platform} href={url || `#${platform}`} aria-label={platform} title={username || platform}><Icon size={17} /></a> : null
        })}
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Bhram Dev. All rights reserved.</span><span>Designed & built with care <span className="heart">♥</span></span></div>
    </div>
  </footer>
}
