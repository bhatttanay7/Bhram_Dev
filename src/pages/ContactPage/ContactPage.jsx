import { ArrowUpRight, CheckCircle2, MessageSquareText, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../../components/auth/AuthProvider.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import { getMyContactMessages, sendContactMessage } from '../../services/portfolioApi.js'
import { toast } from '../../utils/alerts.js'
import './contact.css'

export default function ContactPage() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.fullName || '', email: user?.email || '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [isSending, setIsSending] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    setForm((current) => ({
      ...current,
      name: current.name || user?.fullName || '',
      email: current.email || user?.email || '',
    }))
  }, [user?.fullName, user?.email])

  function loadHistory() {
    getMyContactMessages().then(({ messages }) => setHistory(messages || [])).catch(() => {})
  }

  useEffect(() => { loadHistory() }, [])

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
      toast.success(result.message)
      setForm({ name: user?.fullName || '', email: user?.email || '', subject: '', message: '' })
      loadHistory()
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
      toast.error(error.message)
    } finally {
      setIsSending(false)
    }
  }

  return <section className="contact-page shell">
    <Reveal from="left" immediate className="contact-intro">
      <div className="section-kicker"><span>LET’S CONNECT</span></div>
      <h1>Have an idea?<br /><span className="gradient-text">Let’s talk.</span></h1>
      <p>Share a little about what you’re working on. Your message is sent straight to Bhram and you’ll get notified as soon as Bhram replies.</p>
      <div className="contact-note"><span className="contact-note-icon"><ArrowUpRight size={17} /></span><span><strong>Good things start with a conversation.</strong><small>Projects, questions, collaborations — send them Bhram’s way.</small></span></div>
    </Reveal>

    <Reveal from="right" immediate className="contact-main-col">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-heading"><span>01</span><h2>Send a message to Bhram</h2></div>
        <div className="contact-fields-two">
          <label className="form-field"><span>Your name</span><input name="name" value={form.name} onChange={updateField} autoComplete="name" maxLength={120} placeholder="Name" required /></label>
          <label className="form-field"><span>Email address</span><input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
        </div>
        <label className="form-field"><span>Subject</span><input name="subject" value={form.subject} onChange={updateField} minLength={3} maxLength={180} placeholder="What’s this about?" required /></label>
        <label className="form-field"><span>Your message</span><textarea name="message" value={form.message} onChange={updateField} rows={6} maxLength={5000} placeholder="Tell Bhram a little about it…" required /></label>
        {status && <div className={`form-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={17} />}{status.message}</div>}
        <button className="button button-primary contact-submit" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'} <Send size={16} /></button>
      </form>

      {history.length > 0 && <section className="contact-history" aria-label="Your sent messages">
        <div className="contact-form-heading"><span>02</span><h2>Your messages &amp; replies from Bhram</h2></div>
        <div className="contact-history-list">
          {history.map((item) => <article className="contact-history-card" key={item.id}>
            <header>
              <strong>{item.subject}</strong>
              <span className={`contact-history-status ${item.status === 'replied' ? 'is-replied' : ''}`}>
                {item.status === 'replied' ? 'Replied by Bhram' : 'Sent to Bhram'}
              </span>
            </header>
            <p>{item.message}</p>
            <small>{new Date(item.createdAt).toLocaleString('en-IN')}</small>
            {item.bhramReply && <div className="contact-history-reply">
              <span><MessageSquareText size={13} /> Bhram replied</span>
              <p>{item.bhramReply}</p>
              {item.repliedAt && <small>{new Date(item.repliedAt).toLocaleString('en-IN')}</small>}
            </div>}
          </article>)}
        </div>
      </section>}
    </Reveal>
  </section>
}
