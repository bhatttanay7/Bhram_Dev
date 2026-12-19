import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react'
import { useState } from 'react'
import { sendContactMessage } from '../../services/portfolioApi.js'
import './contact.css'

const emptyForm = { name: '', email: '', subject: '', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState(null)
  const [isSending, setIsSending] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus(null)
    setIsSending(true)
    try {
      const result = await sendContactMessage(form)
      setStatus({ type: 'success', message: result.message })
      setForm(emptyForm)
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setIsSending(false)
    }
  }

  return <section className="contact-page shell">
    <div className="contact-intro">
      <div className="section-kicker"><span>LET’S CONNECT</span></div>
      <h1>Have an idea?<br /><span className="gradient-text">Let’s talk.</span></h1>
      <p>Share a little about what you’re working on. Your message will be saved and I’ll get back to you.</p>
      <div className="contact-note"><span className="contact-note-icon"><ArrowUpRight size={17} /></span><span><strong>Good things start with a conversation.</strong><small>Projects, questions, collaborations — send them my way.</small></span></div>
    </div>

    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading"><span>01</span><h2>Send a message</h2></div>
      <div className="contact-fields-two">
        <label className="form-field"><span>Your name</span><input name="name" value={form.name} onChange={updateField} autoComplete="name" maxLength={120} placeholder="Name" required /></label>
        <label className="form-field"><span>Email address</span><input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
      </div>
      <label className="form-field"><span>Subject <small>(optional)</small></span><input name="subject" value={form.subject} onChange={updateField} maxLength={180} placeholder="What’s this about?" /></label>
      <label className="form-field"><span>Your message</span><textarea name="message" value={form.message} onChange={updateField} rows={6} maxLength={5000} placeholder="Tell me a little about it…" required /></label>
      {status && <div className={`form-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={17} />}{status.message}</div>}
      <button className="button button-primary contact-submit" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'} <Send size={16} /></button>
    </form>
  </section>
}
