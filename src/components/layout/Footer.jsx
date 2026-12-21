import { Facebook, Github, Globe, Instagram, Linkedin, Mail, Share2, Twitter, Youtube } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { sitePages } from '../../app/sitePages.js'
import { getHomeData } from '../../services/portfolioApi.js'
import './Footer.css'
import { useAuth } from '../auth/AuthProvider.jsx'

const socialIcons = {
  github: Github,
  mail: Mail,
  youtube: Youtube,
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  twitter: Twitter,
  x: Twitter,
  website: Globe,
}
const defaultSocials = ['github', 'mail', 'youtube', 'instagram', 'facebook'].map((platform) => ({ platform }))

export default function Footer() {
  const [socialLinks, setSocialLinks] = useState(defaultSocials)
  const { user } = useAuth()

  useEffect(() => {
    let active = true
    const load = () => {
      getHomeData()
        .then((data) => { if (active && Array.isArray(data.socialLinks)) setSocialLinks(data.socialLinks) })
        .catch(() => {})
    }
    load()
    const onUpdated = () => load()
    window.addEventListener('bhram:socials-updated', onUpdated)
    return () => { active = false; window.removeEventListener('bhram:socials-updated', onUpdated) }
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
          const key = String(platform || '').toLowerCase()
          const Icon = socialIcons[key] || Share2
          const isExternal = url && /^https?:\/\//i.test(url)
          return (
            <a
              key={platform}
              href={url || `#${key}`}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer' : undefined}
              aria-label={platform}
              title={username ? `${platform} (${username})` : platform}
            >
              <Icon size={17} />
            </a>
          )
        })}
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Bhram Dev. All rights reserved.</span><span>Designed & built with care <span className="heart">♥</span></span></div>
    </div>
  </footer>
}
