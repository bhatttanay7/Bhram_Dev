import { ArrowRight, Lock, MessageCircle, Send, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../components/auth/AuthProvider.jsx'
import {
  getChatMessages,
  getChatStatus,
  sendChatMessage,
} from '../../services/portfolioApi.js'
import Reveal from '../../components/ui/Reveal.jsx'
import { toast } from '../../utils/alerts.js'
import './chat.css'

export default function ChatPage() {
  const { user } = useAuth()
  const [status, setStatus] = useState(null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)

  const loadThread = useCallback(async (scroll = false) => {
    try {
      const chatStatus = await getChatStatus()
      setStatus(chatStatus)
      if (chatStatus.unlocked && !chatStatus.isBhram) {
        const res = await getChatMessages()
        setMessages(res.messages || [])
        if (scroll) {
          window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60)
        }
      }
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadThread(true)
    const timer = window.setInterval(() => loadThread(false), 4000)
    return () => window.clearInterval(timer)
  }, [loadThread])

  async function handleSend(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || sending) return
    setSending(true)
    setError('')
    try {
      const { message } = await sendChatMessage(text)
      setMessages((current) => [...current, message])
      setDraft('')
      window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 40)
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return <main className="chat-page shell"><div className="chat-state">Loading Chat with Bhram…</div></main>
  }

  if (status?.isBhram) {
    return (
      <main className="chat-page shell">
        <section className="chat-locked-card">
          <span className="chat-locked-icon"><MessageCircle size={26} /></span>
          <h1>Open client conversations<span className="gradient-text">.</span></h1>
          <p>To reply to users whose orders you have approved, open the Client Chat tab in your panel.</p>
          <Link to="/admin/chat" className="button button-primary">Go to Client Chat <ArrowRight size={16} /></Link>
        </section>
      </main>
    )
  }

  if (!status?.unlocked) {
    const latest = status?.latestOrder
    return (
      <main className="chat-page shell">
        <Reveal from="scale" immediate as="section" className="chat-locked-card">
          <span className="chat-locked-icon"><Lock size={26} /></span>
          <div className="section-kicker"><span>DIRECT CHAT</span></div>
          <h1>Chat with <span className="gradient-text">Bhram</span> is locked.</h1>
          <p>Direct messaging unlocks automatically after you submit a website order request and Bhram approves it.</p>
          {latest && (
            <div className="chat-order-status-box">
              <span>Latest request #{latest.id} · <strong>{latest.title}</strong></span>
              <span className={`chat-status-pill status-${latest.status}`}>
                {latest.status === 'rejected'
                  ? 'Not approved'
                  : latest.status === 'approved' || latest.status === 'accepted'
                    ? 'Approved by Bhram'
                    : 'Waiting for Bhram to review'}
              </span>
              {latest.bhramNote && <p className="chat-order-note">Note from Bhram: {latest.bhramNote}</p>}
            </div>
          )}
          <div className="chat-locked-actions">
            <Link to="/order-website" className="button button-primary">
              {latest ? 'Submit another order request' : 'Order a Website'} <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="button button-quiet">Send a quick message</Link>
          </div>
        </Reveal>
      </main>
    )
  }

  return (
    <main className="chat-page shell">
      <Reveal from="left" immediate as="header" className="chat-header">
        <div>
          <div className="section-kicker"><span><Sparkles size={12} /> UNLOCKED</span></div>
          <h1>Chat with <span className="gradient-text">Bhram.</span></h1>
          <p>
            {status.approvedOrder
              ? `Approved project: #${status.approvedOrder.id} · ${status.approvedOrder.title}`
              : 'Direct conversation with Bhram.'}
          </p>
        </div>
        <span className="chat-live-pill"><i /> Live updates</span>
      </Reveal>

      <Reveal from="right" immediate delay={70} as="section" className="chat-window" aria-label="Conversation with Bhram">
        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty">
              <MessageCircle size={26} />
              <h3>Say hello to Bhram!</h3>
              <p>Your project is approved. Share details, questions, or timelines right here.</p>
            </div>
          )}
          {messages.map((msg) => {
            const mine = msg.senderRole === 'user'
            return (
              <div className={`chat-bubble-row ${mine ? 'is-mine' : 'is-bhram'}`} key={msg.id}>
                <div className="chat-bubble">
                  <span className="chat-sender">{mine ? (user?.fullName || 'You') : 'Bhram'}</span>
                  <p>{msg.body}</p>
                  <time>{new Date(msg.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</time>
                </div>
              </div>
            )
          })}
          <div ref={endRef} />
        </div>

        {error && <div className="chat-error" role="alert">{error}</div>}

        <form className="chat-composer" onSubmit={handleSend}>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message to Bhram…"
            rows={2}
            maxLength={3000}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend(e)
              }
            }}
          />
          <button type="submit" className="button button-primary" disabled={sending || !draft.trim()}>
            <Send size={15} /> {sending ? 'Sending…' : 'Send'}
          </button>
        </form>
      </Reveal>
    </main>
  )
}
