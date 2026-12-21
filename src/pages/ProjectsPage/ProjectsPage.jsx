import { ArrowRight, ArrowUpRight, Layers3, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from '../../components/ui/CountUp.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { getProjects } from '../../services/portfolioApi.js'
import '../../components/ui/content-browser.css'
import './projects.css'

const PROJECTS_PER_PAGE = 2

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getProjects()
      .then((result) => { if (active) setProjects(result) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [])

  const matchingProjects = projects.filter((project) => `${project.title} ${project.summary} ${project.ecosystem}`.toLowerCase().includes(search.trim().toLowerCase()))
  const pageCount = Math.max(1, Math.ceil(matchingProjects.length / PROJECTS_PER_PAGE))
  const currentPage = Math.min(page, pageCount)
  const pageProjects = matchingProjects.slice((currentPage - 1) * PROJECTS_PER_PAGE, currentPage * PROJECTS_PER_PAGE)

  return <main className="projects-page shell">
    <header className="projects-heading">
      <Reveal from="left" immediate>
        <div className="section-kicker"><span>02</span> SELECTED WORK</div>
      </Reveal>
      <div className="projects-title-row">
        <Reveal from="left" immediate delay={60}>
          <h1>Projects with<br /><span className="gradient-text">a purpose.</span></h1>
          <p>A closer look at the applications I build, the ideas behind them, and the tools that bring them to life.</p>
        </Reveal>
        <Reveal from="right" immediate delay={90} as="span" className="projects-count">
          <Layers3 size={20} /> <b><CountUp value={projects.length} padStart={2} duration={850} /></b><small>PROJECTS</small>
        </Reveal>
      </div>
    </header>

    {isLoading && <div className="projects-state" role="status">Loading projects…</div>}
    {!isLoading && error && <div className="projects-state projects-error" role="alert">{error}</div>}
    {!isLoading && !error && projects.length === 0 && <div className="projects-state">The first project is on its way.</div>}

    {!isLoading && !error && projects.length > 0 && <>
      <Reveal from="up" className="projects-browser">
        <label className="content-search"><Search size={15} /><input type="search" value={search} placeholder="Find a project…" aria-label="Search projects" onChange={(event) => { setSearch(event.target.value); setPage(1) }} /></label>
        <span className="projects-page-count"><CountUp value={matchingProjects.length} duration={650} /> {matchingProjects.length === 1 ? 'project' : 'projects'} · 2 per page</span>
      </Reveal>
      {matchingProjects.length === 0 ? <div className="projects-state">No projects match “{search}”.</div> : <>
      <section className="projects-grid" aria-label="Project list">
      {pageProjects.map((project, index) => <Reveal from={index % 2 === 0 ? 'left' : 'right'} delay={index * 90} as="article" className="project-card" key={project.id}>
        <Link className="project-card-image" to={`/projects/${project.slug}`} aria-label={`View ${project.title} details`}>
          {project.image_url ? <img src={project.image_url} alt={`${project.title} cover`} loading={index > 1 ? 'lazy' : 'eager'} /> : <div className="project-image-fallback"><span>BD<span>.</span></span></div>}
          <span className="project-image-index">{String((currentPage - 1) * PROJECTS_PER_PAGE + index + 1).padStart(2, '0')} / {String(matchingProjects.length).padStart(2, '0')}</span>
          <span className="project-image-arrow"><ArrowUpRight size={19} /></span>
        </Link>
        <div className="project-card-copy">
          <div className="project-card-meta"><span>{project.ecosystem || 'APPLICATION'}</span>{project.featured && <span className="project-featured">FEATURED</span>}</div>
          <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
          <p>{project.summary}</p>
          <div className="project-card-tech">{(project.technologies || []).slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div>
          <Link className="project-details-link" to={`/projects/${project.slug}`}>Explore case study <ArrowRight size={15} /></Link>
        </div>
      </Reveal>)}
      </section>
      <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} label="project" />
      </>}
    </>}
  </main>
}
