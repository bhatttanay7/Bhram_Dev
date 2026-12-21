import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { getHomeData } from '../../services/portfolioApi.js'

const homeStacks = ['React', 'JavaScript', 'Tailwind CSS', 'PostgreSQL']

export default function HomePage() {
  const [homeData, setHomeData] = useState(null)

  useEffect(() => {
    let active = true
    getHomeData().then((data) => { if (active) setHomeData(data) }).catch(() => {})
    return () => { active = false }
  }, [])

  const profile = homeData?.profile
  const stacks = homeStacks
  const titleParts = (homeData?.site?.tagline || 'Turning ideas into digital reality.').split(' into ')

  return <div className="home-page">
    <section className="hero shell">
      <Reveal from="left" immediate className="hero-copy">
        <div className="eyebrow"><span className="availability-dot" /> AVAILABLE FOR NEW PROJECTS</div>
        <h1>{titleParts[0]}<br /><span className="gradient-text">{titleParts[1] || 'digital reality.'}</span></h1>
        <p className="hero-description">Hey, I’m <strong>{profile?.display_name || 'Bhram'}</strong> — a full-stack developer crafting polished, performant applications with purpose.</p>
        <div className="hero-actions">
          <Link to="/projects" className="button button-primary">Explore my work <ArrowRight size={17} /></Link>
          <Link to="/contact" className="button button-quiet">Let’s talk <ArrowUpRight size={16} /></Link>
        </div>
      </Reveal>
      <Reveal from="right" immediate delay={120} className="hero-art" aria-label="Decorative code illustration">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <div className="code-card">
          <div className="code-head"><div className="window-dots"><i /><i /><i /></div><span>developer.js</span><span className="code-menu">···</span></div>
          <div className="code-body">
            <div><span className="code-muted">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
            <div><span className="code-muted">02</span><span className="code-key">  name:</span> <span className="code-green">'Bhram'</span>,</div>
            <div><span className="code-muted">03</span><span className="code-key">  role:</span> <span className="code-green">'Full Stack'</span>,</div>
            <div><span className="code-muted">04</span><span className="code-key">  focus:</span> <span className="code-green">'web applications'</span>,</div>
            <div><span className="code-muted">05</span><span className="code-key">  mindset:</span> <span className="code-green">'keep building'</span></div>
            <div><span className="code-muted">06</span>{'}'};</div>
            <div className="code-cursor"><span className="code-muted">07</span><span className="cursor" /></div>
          </div>
          <div className="code-bottom"><span><span className="online-mini" /> Ready to create</span><span>UTF-8&nbsp;&nbsp; JS</span></div>
        </div>
        <div className="float-card float-stack"><span className="float-icon"><Code2 size={18} /></span><span><small>MY GO-TO STACKS</small><strong>PFRN &amp; MERN</strong></span></div>
        <div className="float-card float-spark"><Sparkles size={18} /></div><div className="hero-glow" />
      </Reveal>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>

    <section className="intro-section" id="about">
      <div className="shell intro-grid">
        <Reveal from="left">
          <div className="section-kicker"><span>01</span> ABOUT ME</div>
          <h2>Curious mind.<br /><span className="muted-heading">Builder at heart.</span></h2>
        </Reveal>
        <Reveal from="right" delay={90} className="intro-copy">
          <p>I’m Bhram, a full-stack developer who enjoys turning ideas into thoughtful, useful applications. I work with the PFRN, PERN, and MERN stacks and care about the details from first sketch to final interaction.</p>
          <Link to="/about" className="text-link">Get to know me <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
    </section>

    <section className="stack-section shell">
      <Reveal from="left" className="stack-heading">
        <div><div className="section-kicker"><span>02</span> TOOLS I BUILD WITH</div><h2>My kind of <span className="muted-heading">stack.</span></h2></div>
        <Layers3 size={26} className="stack-symbol" />
      </Reveal>
      <div className="stack-list">
        {stacks.map((item, index) => (
          <Reveal from={index % 2 === 0 ? 'left' : 'right'} delay={index * 70} key={item} className="stack-item">
            <span className="stack-index"><CountUp value={index + 1} padStart={2} duration={650} /></span>
            <span>{item}</span>
            <ArrowUpRight size={17} />
          </Reveal>
        ))}
      </div>
      <Reveal from="up" className="stack-note">Plus JavaScript, Tailwind CSS, and whatever helps ship the right solution.</Reveal>
    </section>

    <section className="cta-section shell">
      <Reveal from="scale" className="cta-card">
        <div className="cta-orb" />
        <div className="cta-content">
          <span className="section-kicker">HAVE SOMETHING IN MIND?</span>
          <h2>Let’s make it<br /><span className="gradient-text">happen.</span></h2>
          <p>Have an idea, a project, or just want to say hello? My inbox is open.</p>
          <Link to="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={17} /></Link>
        </div>
        <div className="cta-mark">B<span>.</span></div>
      </Reveal>
    </section>
  </div>
}
