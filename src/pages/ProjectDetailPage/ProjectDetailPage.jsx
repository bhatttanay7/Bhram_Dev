import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  Github,
  Globe2,
  Layers3,
  Rocket,
  Search,
  Wrench,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject } from '../../services/portfolioApi.js'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { confirmVisitWebsite } from '../../utils/alerts.js'
import '../../components/ui/content-browser.css'
import './project-detail.css'
import './slider.css'

function BlogContent({ content }) {
  return content.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => {
    const heading = paragraph.startsWith('## ')
    const text = heading ? paragraph.slice(3) : paragraph
    return heading ? <h3 key={index}>{text}</h3> : <p key={index}>{text}</p>
  })
}

function getSlideStep(track) {
  if (!track || !track.children.length) return 0
  const firstSlide = track.children[0]
  const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
  return firstSlide.getBoundingClientRect().width + gap
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [screenshotSearch, setScreenshotSearch] = useState('')
  const sliderRef = useRef(null)
  const dragState = useRef(null)
  const hoveredRef = useRef(false)
  const scrollStopTimer = useRef(null)
  const autoTimerRef = useRef(null)
  const wrapTimerRef = useRef(null)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    setError('')
    setScreenshotSearch('')
    getProject(slug)
      .then((result) => { if (active) setProject(result) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [slug])

  const screenshots = useMemo(
    () => (Array.isArray(project?.screenshots) ? project.screenshots : []),
    [project?.screenshots],
  )
  const matchingScreenshots = useMemo(() => {
    const query = screenshotSearch.trim().toLowerCase()
    if (!query) return screenshots
    return screenshots.filter((image) => `${image.title} ${image.alt}`.toLowerCase().includes(query))
  }, [screenshots, screenshotSearch])

  const totalCount = matchingScreenshots.length
  const cloneCount = totalCount >= 2 ? 2 : 0

  const sliderItems = useMemo(() => {
    if (!cloneCount) {
      return matchingScreenshots.map((image, idx) => ({
        image,
        key: `main-${image.src}-${idx}`,
        indexLabel: `${String(idx + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`,
      }))
    }
    const leading = matchingScreenshots.slice(-cloneCount).map((image, i) => {
      const originalIndex = (totalCount - cloneCount + i) % totalCount
      return {
        image,
        key: `before-${image.src}-${i}`,
        indexLabel: `${String(originalIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`,
      }
    })
    const main = matchingScreenshots.map((image, i) => ({
      image,
      key: `main-${image.src}-${i}`,
      indexLabel: `${String(i + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`,
    }))
    const trailing = matchingScreenshots.slice(0, cloneCount).map((image, i) => ({
      image,
      key: `after-${image.src}-${i}`,
      indexLabel: `${String(i + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`,
    }))
    return [...leading, ...main, ...trailing]
  }, [matchingScreenshots, cloneCount, totalCount])

  const normalizeSliderLoop = useCallback(() => {
    const track = sliderRef.current
    if (!track || totalCount < 2 || !cloneCount) return
    const step = getSlideStep(track)
    if (!step) return
    const position = Math.round(track.scrollLeft / step)
    if (position >= cloneCount + totalCount) {
      const wrappedIndex = position - totalCount
      track.style.scrollBehavior = 'auto'
      track.scrollLeft = wrappedIndex * step
      track.style.scrollBehavior = ''
    } else if (position < cloneCount) {
      const wrappedIndex = position + totalCount
      track.style.scrollBehavior = 'auto'
      track.scrollLeft = wrappedIndex * step
      track.style.scrollBehavior = ''
    }
  }, [totalCount, cloneCount])

  // Position track at first original slide on load, search change, or resize
  useEffect(() => {
    const track = sliderRef.current
    if (!track || !totalCount) return undefined
    const resetPosition = () => {
      const step = getSlideStep(track)
      if (!step) return
      track.style.scrollBehavior = 'auto'
      track.scrollLeft = cloneCount * step
      track.style.scrollBehavior = ''
    }
    resetPosition()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
      if (!dragState.current) resetPosition()
    }) : null
    if (observer) observer.observe(track)
    return () => { observer?.disconnect() }
  }, [screenshotSearch, slug, totalCount, cloneCount])

  const scheduleAutoScroll = useCallback(() => {
    window.clearInterval(autoTimerRef.current)
    if (totalCount < 2) return
    autoTimerRef.current = window.setInterval(() => {
      const track = sliderRef.current
      if (!track || dragState.current || hoveredRef.current || document.hidden) return
      const step = getSlideStep(track)
      if (!step) return
      const current = Math.round(track.scrollLeft / step)
      const next = current + 1
      track.scrollTo({ left: next * step, behavior: 'smooth' })
      if (next >= cloneCount + totalCount) {
        window.clearTimeout(wrapTimerRef.current)
        wrapTimerRef.current = window.setTimeout(() => {
          if (sliderRef.current === track && !dragState.current) {
            normalizeSliderLoop()
          }
        }, 620)
      }
    }, 3200)
  }, [totalCount, cloneCount, normalizeSliderLoop])

  useEffect(() => {
    scheduleAutoScroll()
    return () => {
      window.clearInterval(autoTimerRef.current)
      window.clearTimeout(wrapTimerRef.current)
      window.clearTimeout(scrollStopTimer.current)
    }
  }, [scheduleAutoScroll, screenshotSearch, slug])

  function startDragging(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const track = sliderRef.current
    if (!track) return
    window.clearTimeout(wrapTimerRef.current)
    window.clearTimeout(scrollStopTimer.current)
    dragState.current = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: track.scrollLeft }
    track.classList.add('is-dragging')
    track.setPointerCapture(event.pointerId)
  }

  function dragSlider(event) {
    if (!dragState.current || dragState.current.pointerId !== event.pointerId) return
    event.preventDefault()
    const track = sliderRef.current
    if (!track) return
    track.scrollLeft = dragState.current.scrollLeft - (event.clientX - dragState.current.startX)
  }

  function stopDragging(event) {
    const track = sliderRef.current
    if (event?.pointerId != null && track?.hasPointerCapture?.(event.pointerId)) {
      try { track.releasePointerCapture(event.pointerId) } catch {}
    }
    dragState.current = null
    track?.classList.remove('is-dragging')
    normalizeSliderLoop()
    scheduleAutoScroll()
  }

  function scheduleLoopNormalization() {
    window.clearTimeout(scrollStopTimer.current)
    scrollStopTimer.current = window.setTimeout(() => {
      if (!dragState.current) normalizeSliderLoop()
    }, 180)
  }

  if (isLoading) return <main className="project-detail shell"><div className="projects-state">Loading project…</div></main>
  if (error || !project) return <main className="project-detail shell"><div className="projects-state projects-error">{error || 'This project could not be found.'}</div><Link className="detail-back" to="/projects"><ArrowLeft size={16} /> Back to projects</Link></main>

  const paragraphs = project.blog_content || ''
  const uses = Array.isArray(project.uses) ? project.uses : []
  const keyFeatures = Array.isArray(project.key_features) ? project.key_features : []
  const futureImprovements = Array.isArray(project.future_improvements) ? project.future_improvements : []
  const metrics = Array.isArray(project.metrics) ? project.metrics : []
  const languages = Array.isArray(project.languages) ? project.languages : []
  const technologies = Array.isArray(project.technologies) ? project.technologies : []

  return <main className="project-detail shell">
    <Link className="detail-back" to="/projects"><ArrowLeft size={16} /> All projects</Link>
    <Reveal from="left" immediate as="header" className="detail-heading">
      <div className="section-kicker"><span>PROJECT CASE STUDY</span> / {project.ecosystem} · {project.project_type || 'Web Application'}</div>
      <h1>{project.title}<span className="gradient-text">.</span></h1>
      <p>{project.summary}</p>
      <div className="detail-links">
        {project.live_url ? <a href={project.live_url} target="_blank" rel="noreferrer" onClick={(e) => { e.preventDefault(); confirmVisitWebsite(project.title, project.live_url) }}><Globe2 size={15} /> Visit website <ArrowUpRight size={14} /></a> : null}
        {project.source_url ? <a href={project.source_url} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={14} /></a> : null}
        {!project.live_url && !project.source_url && <span>Website and source links will be added after publication.</span>}
      </div>
    </Reveal>

    {metrics.length > 0 && <section className="detail-metrics" aria-label="Project highlights">
      {metrics.map((metric, idx) => <Reveal from={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 70} className="detail-metric-card" key={metric.label}><strong><CountUp value={metric.value} duration={1100} /></strong><span>{metric.label}</span></Reveal>)}
    </section>}

    {project.image_url && <Reveal from="scale" as="figure" className="detail-cover"><img src={project.image_url} alt={`${project.title} project cover`} /><figcaption>{project.title} · {project.ecosystem} · {project.status || 'Live'}</figcaption></Reveal>}

    <section className="detail-overview">
      <Reveal from="left" className="detail-overview-copy">
        <div className="section-kicker"><span>01</span> OVERVIEW</div>
        <h2>What it is<br /><span className="muted-heading">and who it helps.</span></h2>
        <p>{project.description}</p>
        {project.target_audience && <div className="detail-callout"><Compass size={16} /><div><span>TARGET AUDIENCE</span><p>{project.target_audience}</p></div></div>}
        {uses.length > 0 && <div className="detail-uses">
          <h3>Uses of this project</h3>
          <ul>{uses.map((item) => <li key={item}><CheckCircle2 size={15} /><span>{item}</span></li>)}</ul>
        </div>}
      </Reveal>
      <Reveal from="right" delay={80} as="aside" className="detail-facts">
        <div><span>ECOSYSTEM</span><strong>{project.ecosystem || '—'}</strong></div>
        <div><span>PROJECT TYPE</span><p>{project.project_type || '—'}</p></div>
        <div><span>STATUS</span><p className="detail-status-pill"><i />{project.status || 'Live & Deployed'}</p></div>
        <div><span>BUILT IN</span><p>{project.created_date || '—'}</p></div>
        <div><span>DEPLOYMENT</span><p>{project.deployment_platform || '—'}</p></div>
        <div><span>LANGUAGES</span><div className="detail-tags">{languages.map((language) => <span className="detail-tag" key={language}>{language}</span>)}</div></div>
        <div><span>BUILT WITH</span><div className="detail-tags">{technologies.map((technology) => <span className="detail-tag" key={technology}>{technology}</span>)}</div></div>
      </Reveal>
    </section>

    {keyFeatures.length > 0 && <section className="detail-content-section">
      <Reveal from="left">
        <div className="section-kicker"><span>02</span> KEY FEATURES</div>
        <h2>What you can do <span className="gradient-text">with it.</span></h2>
      </Reveal>
      <div className="detail-feature-grid">
        {keyFeatures.map((feature, index) => <Reveal from={index % 2 === 0 ? 'left' : 'right'} delay={Math.min(index * 60, 260)} className="detail-feature-card" key={feature}>
          <span className="detail-feature-index">{String(index + 1).padStart(2, '0')}</span>
          <p>{feature}</p>
        </Reveal>)}
      </div>
    </section>}

    <section className="detail-content-section">
      <Reveal from="left">
        <div className="section-kicker"><span>03</span> HOW IT WORKS</div>
        <h2>From interface to <span className="gradient-text">data flow.</span></h2>
        <p>{project.how_it_works}</p>
      </Reveal>
      {project.architecture_summary && <Reveal from="right" delay={70} className="detail-callout detail-callout-wide"><Layers3 size={16} /><div><span>ARCHITECTURE OVERVIEW</span><p>{project.architecture_summary}</p></div></Reveal>}
    </section>

    <section className="detail-content-section">
      <Reveal from="right">
        <div className="section-kicker"><span>04</span> HOW IT WAS CREATED</div>
        <h2>From concept to <span className="gradient-text">live app.</span></h2>
        <p>{project.development_story}</p>
      </Reveal>
      {project.challenges_and_solutions && <Reveal from="left" delay={70} className="detail-callout detail-callout-wide"><Wrench size={16} /><div><span>CHALLENGES &amp; SOLUTIONS</span><p>{project.challenges_and_solutions}</p></div></Reveal>}
    </section>

    {screenshots.length > 0 && <section className="detail-gallery-section">
      <Reveal from="left">
        <div className="section-kicker"><span>05</span> SCREEN GALLERY</div>
        <h2>A look around <span className="gradient-text">the project.</span></h2>
      </Reveal>
      <Reveal from="right" className="gallery-tools">
        <label className="content-search">
          <Search size={15} />
          <input
            type="search"
            value={screenshotSearch}
            placeholder="Find a page or screenshot…"
            aria-label="Search screenshots by page"
            onChange={(event) => setScreenshotSearch(event.target.value)}
          />
        </label>
        <span><CountUp value={totalCount} duration={650} /> {totalCount === 1 ? 'screenshot' : 'screenshots'}</span>
      </Reveal>
      {totalCount === 0 ? <p className="gallery-empty">No screenshots match “{screenshotSearch}”.</p> : <>
        <div
          className="detail-slider"
          aria-label="Project page screenshots. Shows two at once and loops automatically. Drag horizontally to browse."
          onMouseEnter={() => { hoveredRef.current = true }}
          onMouseLeave={() => { hoveredRef.current = false }}
        >
          <div
            className="detail-slider-track"
            ref={sliderRef}
            onPointerDown={startDragging}
            onPointerMove={dragSlider}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onScroll={scheduleLoopNormalization}
            onDragStart={(event) => event.preventDefault()}
          >
            {sliderItems.map(({ image, key, indexLabel }) => <figure className="detail-slide" key={key}>
              <img src={image.src} alt={image.alt} draggable="false" loading="eager" />
              <figcaption><strong>{image.title}</strong><span>{indexLabel}</span></figcaption>
            </figure>)}
          </div>
        </div>
        <div className="detail-slider-hint">
          <span>Drag left or right to explore screens</span>
          <span>Auto-scrolling · infinite loop</span>
        </div>
      </>}
    </section>}

    {paragraphs && <section className="detail-blog-section">
      <div className="section-kicker"><span>06</span> BUILD JOURNAL</div>
      <h2>Notes from <span className="gradient-text">the process.</span></h2>
      <article className="detail-blog-content"><BlogContent content={paragraphs} /></article>
      {futureImprovements.length > 0 && <div className="detail-roadmap">
        <div className="detail-roadmap-head"><Rocket size={16} /><span>FUTURE IMPROVEMENTS</span></div>
        <ul>{futureImprovements.map((item) => <li key={item}><Cpu size={14} /><span>{item}</span></li>)}</ul>
      </div>}
    </section>}
  </main>
}
