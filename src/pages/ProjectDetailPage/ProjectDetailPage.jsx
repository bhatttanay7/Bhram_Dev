import { ArrowLeft, ArrowUpRight, Github, Globe2, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject } from '../../services/portfolioApi.js'
import Pagination from '../../components/ui/Pagination.jsx'
import '../../components/ui/content-browser.css'
import './project-detail.css'

const SCREENSHOTS_PER_PAGE = 4

function BlogContent({ content }) {
  return content.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => {
    const heading = paragraph.startsWith('## ')
    const text = heading ? paragraph.slice(3) : paragraph
    return heading ? <h3 key={index}>{text}</h3> : <p key={index}>{text}</p>
  })
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [screenshotSearch, setScreenshotSearch] = useState('')
  const [galleryPage, setGalleryPage] = useState(1)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    setScreenshotSearch('')
    setGalleryPage(1)
    getProject(slug)
      .then((result) => { if (active) setProject(result) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [slug])

  if (isLoading) return <main className="project-detail shell"><div className="projects-state">Loading project…</div></main>
  if (error || !project) return <main className="project-detail shell"><div className="projects-state projects-error">{error || 'This project could not be found.'}</div><Link className="detail-back" to="/projects"><ArrowLeft size={16} /> Back to projects</Link></main>

  const screenshots = Array.isArray(project.screenshots) ? project.screenshots : []
  const matchingScreenshots = screenshots.filter((image) => `${image.title} ${image.alt}`.toLowerCase().includes(screenshotSearch.trim().toLowerCase()))
  const galleryPageCount = Math.max(1, Math.ceil(matchingScreenshots.length / SCREENSHOTS_PER_PAGE))
  const currentGalleryPage = Math.min(galleryPage, galleryPageCount)
  const pageScreenshots = matchingScreenshots.slice((currentGalleryPage - 1) * SCREENSHOTS_PER_PAGE, currentGalleryPage * SCREENSHOTS_PER_PAGE)
  const paragraphs = project.blog_content || ''

  return <main className="project-detail shell">
    <Link className="detail-back" to="/projects"><ArrowLeft size={16} /> All projects</Link>
    <header className="detail-heading">
      <div className="section-kicker"><span>PROJECT CASE STUDY</span> / {project.ecosystem}</div>
      <h1>{project.title}<span className="gradient-text">.</span></h1>
      <p>{project.summary}</p>
      <div className="detail-links">
        {project.live_url ? <a href={project.live_url} target="_blank" rel="noreferrer"><Globe2 size={15} /> Visit website <ArrowUpRight size={14} /></a> : null}
        {project.source_url ? <a href={project.source_url} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={14} /></a> : null}
        {!project.live_url && !project.source_url && <span>Website and source links will be added after publication.</span>}
      </div>
    </header>

    {project.image_url && <figure className="detail-cover"><img src={project.image_url} alt={`${project.title} project cover`} /><figcaption>{project.title} · {project.ecosystem} ecosystem</figcaption></figure>}

    <section className="detail-overview">
      <div className="detail-overview-copy"><div className="section-kicker"><span>01</span> OVERVIEW</div><h2>What it is<br /><span className="muted-heading">and who it helps.</span></h2><p>{project.description}</p></div>
      <aside className="detail-facts">
        <div><span>ECOSYSTEM</span><strong>{project.ecosystem || '—'}</strong></div>
        <div><span>LANGUAGES</span><div className="detail-tags">{(project.languages || []).map((language) => <span className="detail-tag" key={language}>{language}</span>)}</div></div>
        <div><span>BUILT WITH</span><div className="detail-tags">{(project.technologies || []).map((technology) => <span className="detail-tag" key={technology}>{technology}</span>)}</div></div>
      </aside>
    </section>

    <section className="detail-content-section"><div className="section-kicker"><span>02</span> HOW IT WORKS</div><h2>From interface to database.</h2><p>{project.how_it_works}</p></section>
    <section className="detail-content-section"><div className="section-kicker"><span>03</span> THE BUILD</div><h2>How it came together.</h2><p>{project.development_story}</p></section>

    {screenshots.length > 0 && <section className="detail-gallery-section"><div className="section-kicker"><span>04</span> SCREEN GALLERY</div><h2>A look around the project.</h2>
      <div className="gallery-tools"><label className="content-search"><Search size={15} /><input type="search" value={screenshotSearch} placeholder="Find a page or screenshot…" aria-label="Search screenshots by page" onChange={(event) => { setScreenshotSearch(event.target.value); setGalleryPage(1) }} /></label><span>{matchingScreenshots.length} images · 4 per page</span></div>
      {matchingScreenshots.length === 0 ? <p className="gallery-empty">No screenshots match “{screenshotSearch}”.</p> : <>
        <div className="detail-gallery">{pageScreenshots.map((image) => <figure key={image.src}><img src={image.src} alt={image.alt} loading="lazy" /><figcaption>{image.title}</figcaption></figure>)}</div>
        <Pagination page={currentGalleryPage} pageCount={galleryPageCount} onPageChange={setGalleryPage} label="screenshot" />
      </>}
    </section>}

    {paragraphs && <section className="detail-blog-section"><div className="section-kicker"><span>05</span> BUILD JOURNAL</div><h2>Notes from the process.</h2><article className="detail-blog-content"><BlogContent content={paragraphs} /></article></section>}
  </main>
}
