import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function PlaceholderPage({ number, title, description }) {
  return <section className="placeholder shell"><span className="section-kicker"><span>{number}</span> COMING INTO FOCUS</span><h1>{title}<span className="gradient-text">.</span></h1><p>{description}</p><div className="placeholder-card"><span className="availability-dot" /> This page has its own folder and route, ready to build one page at a time.</div><Link to="/" className="text-link"><ArrowLeft size={16} /> Back home <ArrowUpRight size={15} /></Link></section>
}
