import { CheckCircle2, IndianRupee, Send } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../components/auth/AuthProvider.jsx'
import { sendWebsiteRequest } from '../../services/portfolioApi.js'
import './order-website.css'

const initialForm = { title: '', projectType: 'website', description: '', features: '', referenceUrl: '', budgetInr: '' }

export default function OrderWebsitePage() {
  const { user } = useAuth()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submitRequest(event) {
    event.preventDefault()
    setStatus(null)
    setSubmitting(true)
    try {
      const payload = {
        title: form.title,
        projectType: form.projectType,
        description: form.description,
        requestedFeatures: form.features.split(/[\n,]/).map((feature) => feature.trim()).filter(Boolean),
        ...(form.referenceUrl.trim() ? { referenceUrl: form.referenceUrl.trim() } : {}),
        ...(form.budgetInr ? { budgetInr: Number(form.budgetInr) } : {}),
      }
      const result = await sendWebsiteRequest(payload)
      setStatus({ type: 'success', message: `${result.message} Request #${result.request.id}.` })
      setForm(initialForm)
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  return <section className="order-page shell">
    <section className="order-hero">
      <div className="section-kicker"><span>LET’S BUILD SOMETHING</span></div>
      <h1>Turn your ideas into<br /><span className="gradient-text">web applications</span></h1>
      <p className="order-price-line">Projects start from <strong><IndianRupee size={21} />500</strong></p>
      <p className="order-hero-copy">Tell me what you’re imagining. I’ll review your requirements and get back to you with the next steps.</p>
      <div className="order-notes"><p><span>01</span> Final pricing may increase depending on your requirements and project scope.</p><p><span>02</span> I don’t create fraudulent, scam-related, or otherwise inappropriate websites.</p></div>
    </section>

    <form className="order-form" onSubmit={submitRequest}>
      <div className="order-form-heading"><div><span className="section-kicker"><span>01</span> PROJECT BRIEF</span><h2>What would you like to build?</h2></div><span className="order-user">Requesting as {user?.fullName}</span></div>
      <label className="order-field"><span>Project name</span><input name="title" value={form.title} onChange={updateField} minLength={3} maxLength={160} placeholder="A name for your idea" required /></label>
      <label className="order-field"><span>What kind of project?</span><select name="projectType" value={form.projectType} onChange={updateField}><option value="website">Website</option><option value="web_application">Web application</option><option value="portfolio">Portfolio</option><option value="e_commerce">E-commerce</option><option value="other">Something else</option></select></label>
      <label className="order-field"><span>Describe your idea</span><textarea name="description" value={form.description} onChange={updateField} minLength={20} maxLength={5000} rows={6} placeholder="What should it do? Who is it for? What would make it useful?" required /></label>
      <label className="order-field"><span>Features you have in mind <small>(optional, one per line)</small></span><textarea name="features" value={form.features} onChange={updateField} maxLength={1800} rows={4} placeholder={'User accounts\nA booking calendar\nAn admin dashboard'} /></label>
      <div className="order-fields-two">
        <label className="order-field"><span>Reference website <small>(optional)</small></span><input name="referenceUrl" type="url" value={form.referenceUrl} onChange={updateField} maxLength={2048} placeholder="https://example.com" /></label>
        <label className="order-field"><span>Approximate budget in INR <small>(optional)</small></span><input name="budgetInr" type="number" min="500" step="500" value={form.budgetInr} onChange={updateField} placeholder="500" /></label>
      </div>
      {status && <div className={`order-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={17} />}{status.message}</div>}
      <button className="button button-primary order-submit" type="submit" disabled={submitting}>{submitting ? 'Sending request…' : 'Send project request'} <Send size={16} /></button>
    </form>
  </section>
}
