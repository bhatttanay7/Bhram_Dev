import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Database, Layers3, Lightbulb, Server, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getHomeData } from '../../services/portfolioApi.js'
import './about.css'

const stackDetails = [
  { title: 'PFRN', subtitle: 'PostgreSQL · Fastify · React · Node.js', description: 'A relational database and a fast JavaScript API paired with React for building end-to-end applications.', icon: Database },
  { title: 'MERN', subtitle: 'MySQL · Express · React · Node.js', description: 'A relational database with an Express and Node.js backend, paired with React for the application interface.', icon: Layers3 },
]

const toolIcons = { PostgreSQL: Database, MySQL: Database, Fastify: Server, Express: Server, 'Express.js': Server, React: Braces, 'React Router': Braces, 'Node.js': Server, JavaScript: Code2, GitHub: Code2, 'Tailwind CSS': Code2 }

export default function AboutPage() {
  const [homeData, setHomeData] = useState(null)

  useEffect(() => {
    let active = true
    getHomeData().then((data) => { if (active) setHomeData(data) }).catch(() => {})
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

  return <div className="about-page">
    <section className="about-hero shell">
      <div className="about-hero-copy">
        <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
        <h1>Hi, I’m <span className="gradient-text">{profile?.display_name || 'Bhram'}.</span><br />I build applications.</h1>
        <p className="about-lede">I’m a full-stack developer who enjoys taking an idea and shaping it into a clear, useful application — from its data model to its interface.</p>
        <a className="text-link" href="#my-story">A bit more about me <ArrowDown size={16} /></a>
      </div>
      <div className="about-hero-card"><div className="about-avatar"><UserRound size={40} strokeWidth={1.4} /></div><span className="about-card-label">FULL-STACK DEVELOPER</span><strong>{profile?.display_name || 'Bhram'} <span className="gradient-text">Dev</span></strong><span className="about-card-line" /><div className="about-card-stack"><span>PFRN</span><span>MERN</span></div><div className="about-card-glow" /></div>
    </section>

    <section className="about-facts shell" aria-label="A few facts">
      <article className="about-fact"><span className="fact-number">{profile?.age ?? 21}</span><span className="fact-label">years old</span></article>
      <article className="about-fact"><span className="fact-number">{profile?.projects_completed ?? 25}<span className="fact-plus">+</span></span><span className="fact-label">projects completed</span></article>
      <article className="about-fact"><span className="fact-number">2</span><span className="fact-label">full-stack ecosystems</span></article>
    </section>

    <section className="about-story" id="my-story"><div className="shell about-story-grid">
      <div><div className="section-kicker"><span>02</span> THE PERSON BEHIND THE CODE</div><h2>Curiosity is where<br /><span className="muted-heading">I start.</span></h2></div>
      <div className="about-story-copy">
        <p>Every project has been a chance to take an idea, work through the details, and make something people can use.</p>
        <p>I’m drawn to the full picture of application development: how information is stored, how the server handles it, and how the final experience feels to the person using it. I like practical solutions, clear interfaces, and the small refinements that make a product feel considered.</p>
        <p>My toolkit includes JavaScript, React, React Router, Node.js, PostgreSQL, MySQL, Fastify, Express.js, Tailwind CSS, and GitHub. I build with PFRN and MERN, choosing the data layer and backend that suit a project.</p>
      </div>
    </div></section>

    <section className="about-stacks shell">
      <div className="section-kicker"><span>03</span> HOW I BUILD</div>
      <div className="about-section-heading"><h2>Two stacks.<br /><span className="muted-heading">One goal: make it useful.</span></h2><p>I work across the frontend and backend, choosing tools that fit the needs of the project.</p></div>
      <div className="stack-cards">{stackDetails.map(({ title, subtitle, description, icon: Icon }) => <article className="stack-card" key={title}><div className="stack-card-top"><span className="stack-card-icon"><Icon size={20} /></span><span className="stack-card-index">{title === 'PFRN' ? '01' : '02'}</span></div><h3>{title}</h3><span className="stack-card-subtitle">{subtitle}</span><p>{description}</p></article>)}</div>
    </section>

    <section className="about-toolkit shell"><div className="toolkit-heading"><div><div className="section-kicker"><span>04</span> MY TOOLKIT</div><h2>Tools I reach for.</h2></div><Lightbulb size={25} /></div><div className="toolkit-grid">{skills.map(({ name, category }, index) => { const Icon = toolIcons[name] || Code2; return <div className="toolkit-item" key={name}><span className="toolkit-icon"><Icon size={17} /></span><span className="toolkit-item-name">{name}</span><span className="toolkit-category">{category}</span><span className="toolkit-number">0{index + 1}</span></div> })}</div></section>

    <section className="about-cta shell"><div className="about-cta-card"><div><div className="section-kicker">NEXT UP</div><h2>Want to see what<br />I’ve been building?</h2><p>Take a look through the projects I’ve completed so far.</p></div><Link to="/projects" className="button button-primary">Explore my projects <ArrowRight size={17} /></Link><ArrowUpRight className="about-cta-mark" size={120} strokeWidth={0.6} /></div></section>
  </div>
}
