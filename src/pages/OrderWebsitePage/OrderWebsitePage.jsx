import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, IndianRupee, MessageCircle, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../components/auth/AuthProvider.jsx'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { getMyOrders, sendWebsiteRequest } from '../../services/portfolioApi.js'
import { confirmOrderTerms, toast } from '../../utils/alerts.js'
import { termsSections } from './termsContent.js'
import './order-website.css'

const projectTypes = [
  { value: 'single_page_website', label: 'Single Page Website', charge: 500 },
  { value: 'single_page_web_application', label: 'Single Page Webapplication', charge: 1000 },
  { value: 'multipage_website', label: 'Multipage or Multiple Page Website', charge: 1000 },
  { value: 'multipage_web_application', label: 'Multipage or Multiple Page Webapplication', charge: 1500 },
]
const initialForm = { title: '', projectType: projectTypes[0].value, description: '', features: '', referenceUrl: '', budgetInr: '' }

export default function OrderWebsitePage() {
  const { user } = useAuth()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [termsExpanded, setTermsExpanded] = useState(false)
  const [termsViewed, setTermsViewed] = useState(false)
  const [myOrders, setMyOrders] = useState([])
  const termsRef = useRef(null)

  function loadOrders() {
    getMyOrders().then(({ requests }) => setMyOrders(requests || [])).catch(() => {})
  }

  useEffect(() => { loadOrders() }, [])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function openTerms() {
    setTermsExpanded(true)
    setTermsViewed(true)
    window.setTimeout(() => {
      termsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
  }

  function toggleTerms() {
    if (!termsExpanded) {
      openTerms()
    } else {
      setTermsExpanded(false)
    }
  }

  async function submitRequest(event) {
    event.preventDefault()
    if (termsAccepted && !termsViewed) {
      const choice = await confirmOrderTerms()
      if (choice === 'view') {
        openTerms()
        return
      }
      if (choice !== 'send') return
    }

    setStatus(null)
    setSubmitting(true)
    try {
      const payload = {
        title: form.title,
        projectType: form.projectType,
        approximateChargeInr: projectTypes.find((type) => type.value === form.projectType).charge,
        termsAccepted,
        description: form.description,
        requestedFeatures: form.features.split(/[\n,]/).map((feature) => feature.trim()).filter(Boolean),
        ...(form.referenceUrl.trim() ? { referenceUrl: form.referenceUrl.trim() } : {}),
        ...(form.budgetInr ? { budgetInr: Number(form.budgetInr) } : {}),
      }
      const result = await sendWebsiteRequest(payload)
      const msg = `${result.message} Request #${result.request.id}.`
      setStatus({ type: 'success', message: msg })
      toast.success(msg)
      setForm(initialForm)
      setTermsAccepted(false)
      setTermsViewed(false)
      loadOrders()
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
      toast.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return <section className="order-page shell">
    <Reveal from="left" immediate as="section" className="order-hero">
      <div className="section-kicker"><span>LET’S BUILD SOMETHING</span></div>
      <h1>Turn your ideas into<br /><span className="gradient-text">web applications</span></h1>
      <p className="order-price-line">Projects start from <strong><IndianRupee size={21} /><CountUp value={500} duration={950} /></strong></p>
      <p className="order-hero-copy">Tell Bhram what you’re imagining. Once Bhram approves your request, direct Chat with Bhram unlocks automatically.</p>
      <div className="order-notes"><p><span>01</span> Final pricing may increase depending on your requirements and project scope.</p><p><span>02</span> Bhram doesn’t create fraudulent, scam-related, or otherwise inappropriate websites.</p></div>
    </Reveal>

    <Reveal from="right" immediate className="order-main-col">
      <form className="order-form" onSubmit={submitRequest}>
        <div className="order-form-heading"><div><span className="section-kicker"><span>01</span> PROJECT BRIEF</span><h2>What would you like to build?</h2></div><span className="order-user">Requesting as {user?.fullName}</span></div>
        <label className="order-field"><span>Project name</span><input name="title" value={form.title} onChange={updateField} minLength={3} maxLength={160} placeholder="A name for your idea" required /></label>
        <label className="order-field"><span>What kind of project?</span><select name="projectType" value={form.projectType} onChange={updateField}>{projectTypes.map((type) => <option key={type.value} value={type.value}>{type.label} — ₹{type.charge.toLocaleString('en-IN')} starting charge</option>)}</select></label>
        <label className="order-field"><span>Describe your idea</span><textarea name="description" value={form.description} onChange={updateField} minLength={20} maxLength={5000} rows={6} placeholder="What should it do? Who is it for? What would make it useful?" required /></label>
        <label className="order-field"><span>Features you have in mind <small>(required, one per line)</small></span><textarea name="features" value={form.features} onChange={updateField} maxLength={1800} rows={4} placeholder={'User accounts\nA booking calendar\nA dashboard to manage content'} required /></label>
        <div className="order-fields-two">
          <label className="order-field"><span>Reference website <small>(optional)</small></span><input name="referenceUrl" type="url" value={form.referenceUrl} onChange={updateField} maxLength={2048} placeholder="https://example.com" /></label>
          <label className="order-field"><span>Approximate Charges</span><input value={`₹${projectTypes.find((type) => type.value === form.projectType).charge.toLocaleString('en-IN')} starting charge`} readOnly /></label>
        </div>
        <label className="order-field"><span>Your expected budget in INR <small>(optional)</small></span><input name="budgetInr" type="number" min="1" step="1" value={form.budgetInr} onChange={updateField} placeholder="Enter your budget (optional)" /></label>
        <div className="order-terms-accept"><label><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} required /><span>I have reviewed and agree to the project terms.</span></label><button type="button" className="order-terms-toggle" aria-expanded={termsExpanded} aria-controls="order-terms-content" onClick={toggleTerms}>{termsExpanded ? 'Hide' : 'View'} Terms &amp; Conditions {termsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button></div>
        {termsExpanded && <section ref={termsRef} className="order-terms-content" id="order-terms-content" aria-label="Terms and Conditions"><h3>Terms &amp; Conditions</h3>{termsSections.map(({ title, clauses }, sectionIndex) => <section className="order-terms-section" key={title}><h4><span>{String(sectionIndex + 1).padStart(2, '0')}</span>{title}</h4><ol>{clauses.map(([clauseTitle, text]) => <li key={clauseTitle}><strong>{clauseTitle}:</strong> {text}</li>)}</ol></section>)}</section>}
        {status && <div className={`order-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={17} />}{status.message}</div>}
        <button className="button button-primary order-submit" type="submit" disabled={submitting}>{submitting ? 'Sending request…' : 'Send project request'} <Send size={16} /></button>
      </form>

      {myOrders.length > 0 && <section className="order-history" aria-label="Your order requests">
        <div className="order-form-heading"><div><span className="section-kicker"><span>02</span> YOUR REQUESTS</span><h2>Order status &amp; updates</h2></div></div>
        <div className="order-history-list">
          {myOrders.map((order) => {
            const approved = order.status === 'approved' || order.status === 'accepted'
            const rejected = order.status === 'rejected' || order.status === 'declined'
            return (
              <article className="order-history-card" key={order.id}>
                <header>
                  <div><span className="order-history-id">REQUEST #{order.id}</span><h3>{order.title}</h3></div>
                  <span className={`order-history-badge ${approved ? 'is-approved' : rejected ? 'is-rejected' : ''}`}>
                    {approved ? 'Approved by Bhram' : rejected ? 'Not approved' : 'Waiting for Bhram'}
                  </span>
                </header>
                <p>{order.description}</p>
                {order.bhramNote && <div className="order-bhram-note"><span>Note from Bhram</span><p>{order.bhramNote}</p></div>}
                {approved && (
                  <Link to="/chat" className="order-open-chat"><MessageCircle size={14} /> Open Chat with Bhram <ArrowRight size={13} /></Link>
                )}
              </article>
            )
          })}
        </div>
      </section>}
    </Reveal>
  </section>
}
