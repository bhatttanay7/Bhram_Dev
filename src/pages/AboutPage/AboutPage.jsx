import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Globe2,
  Layers3,
  Lightbulb,
  Server,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { getHomeData, getProjects } from '../../services/portfolioApi.js'
import { confirmVisitWebsite } from '../../utils/alerts.js'
import './about.css'

const stackDetails = [
  { title: 'PFRN', subtitle: 'PostgreSQL · Fastify · React · Node.js', description: 'A relational database and a fast JavaScript API paired with React for building end-to-end applications such as Bhram Dev and the Library Management System.', icon: Database },
  { title: 'PERN & MERN', subtitle: 'PostgreSQL / MySQL · Express · React · Node.js', description: 'Flexible Express and Node.js APIs backed by relational databases — powering multi-role products like Bhram Gaming Mini Games and T4U Navsari.', icon: Layers3 },
]

const engineeringHighlights = [
  {
    icon: ShieldCheck,
    title: 'Multi-Role Auth & Security',
    body: 'Built JWT + HTTP-only cookie and bcryptjs flows across User, Owner, Admin, and Master Admin tiers with security alerts and audit trails.',
    projects: 'T4U Navsari · LMS · Bhram Gaming',
  },
  {
    icon: Database,
    title: 'Relational Schema Design',
    body: 'Designed normalized PostgreSQL schemas ranging from 9 to 19 tables covering games, chats, loans, audit logs, themes, and dynamic menus.',
    projects: 'Bhram Gaming · T4U Navsari · LMS',
  },
  {
    icon: Sparkles,
    title: 'Interactive UI & Theme Systems',
    body: 'Crafted live color theme masters, Leaflet city maps, drag-and-drop loan boards, infinite draggable galleries, and responsive light/dark palettes.',
    projects: 'T4U Navsari · LMS · Task Flow',
  },
  {
    icon: Globe2,
    title: 'API Integration & Static SPAs',
    body: 'Combined fast client-side Vite + React SPAs with external REST APIs like PokeAPI, smart localStorage persistence, and clean Netlify deployments.',
    projects: 'Poke World · Digifarm · Task Flow',
  },
]

const toolIcons = {
  PostgreSQL: Database,
  MySQL: Database,
  Fastify: Server,
  Express: Server,
  'Express.js': Server,
  React: Braces,
  'React Router': Braces,
  'Node.js': Server,
  JavaScript: Code2,
  GitHub: Code2,
  'Tailwind CSS': Code2,
}

export default function AboutPage() {
  const [homeData, setHomeData] = useState(null)
  const [projects, setProjects] = useState([])

  useEffect(() => {
    let active = true
    getHomeData().then((data) => { if (active) setHomeData(data) }).catch(() => {})
    getProjects().then((rows) => { if (active) setProjects(Array.isArray(rows) ? rows : []) }).catch(() => {})
    return () => { active = false }
  }, [])

  const profile = homeData?.profile
  const skills = homeData?.skills?.length ? homeData.skills : [
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Fastify', category: 'Backend' },
    { name: 'React', category: 'Frontend' },
    { name: 'React Router', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'JavaScript', category: 'Language' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'MySQL', category: 'Database' },
    { name: 'GitHub', category: 'Tools' },
  ]

  const totalScreenshots = useMemo(
    () => projects.reduce((sum, p) => sum + (Array.isArray(p.screenshots) ? p.screenshots.length : 0), 0),
    [projects],
  )
  const uniqueTechCount = useMemo(() => {
    const set = new Set()
    projects.forEach((p) => (p.technologies || []).forEach((t) => set.add(t)))
    return set.size
  }, [projects])

  return <div className="about-page">
    <section className="about-hero shell">
      <Reveal from="left" immediate className="about-hero-copy">
        <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
        <h1>Hi, I’m <span className="gradient-text">{profile?.display_name || 'Bhram'}.</span><br />I build applications.</h1>
        <p className="about-lede">I’m a full-stack developer who enjoys taking an idea and shaping it into a clear, useful application — from its relational database model to its final animated interaction.</p>
        <a className="text-link" href="#my-story">A bit more about me <ArrowDown size={16} /></a>
      </Reveal>
      <Reveal from="right" immediate delay={100} className="about-hero-card">
        <div className="about-avatar"><UserRound size={40} strokeWidth={1.4} /></div>
        <span className="about-card-label">FULL-STACK DEVELOPER</span>
        <strong>{profile?.display_name || 'Bhram'} <span className="gradient-text">Dev</span></strong>
        <span className="about-card-line" />
        <div className="about-card-stack"><span>PFRN</span><span>PERN</span><span>MERN</span></div>
        <div className="about-card-glow" />
      </Reveal>
    </section>

    <section className="about-facts shell" aria-label="A few facts">
      <Reveal from="left" as="article" className="about-fact">
        <span className="fact-number"><CountUp value={profile?.age ?? 21} duration={900} /></span>
        <span className="fact-label">years old</span>
      </Reveal>
      <Reveal from="up" delay={70} as="article" className="about-fact">
        <span className="fact-number"><CountUp value={profile?.projects_completed ?? 25} duration={1100} /><span className="fact-plus">+</span></span>
        <span className="fact-label">projects completed</span>
      </Reveal>
      <Reveal from="up" delay={140} as="article" className="about-fact">
        <span className="fact-number"><CountUp value={projects.length || 6} duration={800} /></span>
        <span className="fact-label">live showcased apps</span>
      </Reveal>
      <Reveal from="right" delay={200} as="article" className="about-fact">
        <span className="fact-number"><CountUp value={totalScreenshots || 68} duration={1200} /></span>
        <span className="fact-label">captured UI screens</span>
      </Reveal>
    </section>

    <section className="about-story" id="my-story"><div className="shell about-story-grid">
      <Reveal from="left">
        <div className="section-kicker"><span>02</span> THE PERSON BEHIND THE CODE</div>
        <h2>Curiosity is where<br /><span className="muted-heading">I start.</span></h2>
      </Reveal>
      <Reveal from="right" delay={80} className="about-story-copy">
        <p>Every project has been a chance to take an idea, work through the real engineering details, and make something people can actually open in a browser and use.</p>
        <p>I’m drawn to the full picture of application development: how information is stored in PostgreSQL or MySQL, how Fastify or Express enforces security and rules, and how React brings everything together smoothly on desktop and mobile.</p>
        <p>Across the live sites featured in my Projects section — from a 12-game multiplayer arcade and a hyper-local Navsari tea discovery platform to a 900-book library management portal — I focus on practical features, role-based workflows, clean UI polish, and end-to-end deployment on Render and Netlify.</p>
      </Reveal>
    </div></section>

    <section className="about-stacks shell">
      <Reveal from="left">
        <div className="section-kicker"><span>03</span> HOW I BUILD</div>
        <div className="about-section-heading">
          <h2>Two ecosystems.<br /><span className="muted-heading">One goal: make it useful.</span></h2>
          <p>I work across the frontend and backend, picking the right stack, storage layer, and hosting setup for each project.</p>
        </div>
      </Reveal>
      <div className="stack-cards">
        {stackDetails.map(({ title, subtitle, description, icon: Icon }, idx) => (
          <Reveal from={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 90} as="article" className="stack-card" key={title}>
            <div className="stack-card-top"><span className="stack-card-icon"><Icon size={20} /></span><span className="stack-card-index">0{idx + 1}</span></div>
            <h3>{title}</h3>
            <span className="stack-card-subtitle">{subtitle}</span>
            <p>{description}</p>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="about-review shell" aria-label="Review of live showcased projects">
      <Reveal from="left">
        <div className="section-kicker"><span>04</span> PROJECT REVIEW</div>
        <div className="about-section-heading">
          <h2>What I’ve built <span className="gradient-text">&amp; learned.</span></h2>
          <p>A closer look at the live applications inside my Projects showcase — spanning <CountUp value={uniqueTechCount || 20} duration={950} />+ technologies across full-stack platforms and focused React SPAs.</p>
        </div>
      </Reveal>

      <div className="about-highlights-grid">
        {engineeringHighlights.map(({ icon: Icon, title, body, projects: label }, idx) => (
          <Reveal from={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 70, 220)} as="article" className="about-highlight-card" key={title}>
            <span className="stack-card-icon"><Icon size={18} /></span>
            <h3>{title}</h3>
            <p>{body}</p>
            <small>{label}</small>
          </Reveal>
        ))}
      </div>

      {projects.length > 0 && (
        <div className="about-projects-review-grid">
          {projects.map((proj, idx) => (
            <Reveal from={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 65, 280)} as="article" className="about-project-review-card" key={proj.id}>
              <header>
                <div>
                  <span className="about-project-eco">{proj.ecosystem} · {proj.created_date || 'Live'}</span>
                  <h3>{proj.title}</h3>
                </div>
                <span className="about-project-shots"><CheckCircle2 size={13} /> <CountUp value={Array.isArray(proj.screenshots) ? proj.screenshots.length : 0} duration={700} /> screens</span>
              </header>
              <p>{proj.summary}</p>
              <div className="about-project-tech">
                {(proj.technologies || []).slice(0, 4).map((t) => <span key={t}>{t}</span>)}
              </div>
              <div className="about-project-links">
                <Link to={`/projects/${proj.slug}`}>Read case study <ArrowRight size={13} /></Link>
                {proj.live_url && (
                  <a
                    href={proj.live_url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => { e.preventDefault(); confirmVisitWebsite(proj.title, proj.live_url) }}
                  >
                    Visit site <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>

    <section className="about-toolkit shell">
      <Reveal from="left" className="toolkit-heading">
        <div><div className="section-kicker"><span>05</span> MY TOOLKIT</div><h2>Tools I <span className="gradient-text">reach for.</span></h2></div>
        <Lightbulb size={25} />
      </Reveal>
      <div className="toolkit-grid">
        {skills.map(({ name, category }, index) => {
          const Icon = toolIcons[name] || Code2
          return (
            <Reveal from={index % 2 === 0 ? 'left' : 'right'} delay={Math.min(index * 35, 260)} className="toolkit-item" key={name}>
              <span className="toolkit-icon"><Icon size={17} /></span>
              <span className="toolkit-item-name">{name}</span>
              <span className="toolkit-category">{category}</span>
              <span className="toolkit-number"><CountUp value={index + 1} padStart={2} duration={600} /></span>
            </Reveal>
          )
        })}
      </div>
    </section>

    <section className="about-cta shell">
      <Reveal from="scale" className="about-cta-card">
        <div>
          <div className="section-kicker">NEXT UP</div>
          <h2>Want to see what<br /><span className="gradient-text">I’ve been building?</span></h2>
          <p>Take a look through the live case studies, screenshots, and source code.</p>
        </div>
        <Link to="/projects" className="button button-primary">Explore my projects <ArrowRight size={17} /></Link>
        <ArrowUpRight className="about-cta-mark" size={120} strokeWidth={0.6} />
      </Reveal>
    </section>
  </div>
}
