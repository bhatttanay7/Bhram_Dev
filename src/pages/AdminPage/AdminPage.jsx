import {
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  Mail,
  MessageCircle,
  PackageCheck,
  Plus,
  Save,
  Send,
  Share2,
  ShoppingBag,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import {
  clearAdminMessages,
  clearAdminOrderChat,
  createAdminSocialLink,
  decideAdminOrder,
  deleteAdminMessage,
  deleteAdminSocialLink,
  getAdminChatMessages,
  getAdminChatThreads,
  getAdminMessages,
  getAdminOrders,
  getAdminSocialLinks,
  getAdminStats,
  getAdminUsers,
  markAdminMessageRead,
  markAllAdminMessagesRead,
  replyAdminMessage,
  sendAdminChatMessage,
  updateAdminSocialLink,
} from '../../services/portfolioApi.js'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import {
  confirmClearMessages,
  confirmClearOrderChat,
  confirmDeleteMessage,
  confirmDeleteSocialLink,
  confirmMarkOrderCompleted,
  confirmOrderDecision,
  toast,
} from '../../utils/alerts.js'
import './admin-orders.css'

const projectLabels = {
  single_page_website: 'Single Page Website',
  single_page_web_application: 'Single Page Webapplication',
  multipage_website: 'Multipage or Multiple Page Website',
  multipage_web_application: 'Multipage or Multiple Page Webapplication',
}

function UsersSection() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAdminUsers()
      .then(({ users: rows }) => setUsers(rows || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="admin-section">
      <div className="admin-section-head">
        <span className="section-kicker"><span>01</span> USER DIRECTORY</span>
        <h1>Registered users<span className="gradient-text">.</span></h1>
        <p className="admin-orders-intro">Complete registration details for every account signed up on Bhram Dev.</p>
      </div>
      {loading && <p className="admin-orders-message">Loading registered users…</p>}
      {error && <p className="admin-orders-message admin-orders-error" role="alert">{error}</p>}
      {!loading && !error && users.length === 0 && <p className="admin-orders-message">No users registered yet.</p>}
      {!loading && !error && users.length > 0 && (
        <div className="admin-order-list">
          {users.map((u) => (
            <article className="admin-order-card" key={u.id}>
              <header>
                <div>
                  <span className="admin-order-id">USER #{u.id} · JOINED {new Date(u.createdAt).toLocaleString('en-IN')}</span>
                  <h2>{u.fullName}</h2>
                </div>
                <span className={`admin-order-status role-${u.role}`}>{u.role}</span>
              </header>
              <dl>
                <div><dt>Email</dt><dd><a href={`mailto:${u.email}`}>{u.email}</a></dd></div>
                <div><dt>Mobile number</dt><dd>{u.mobileNumber || 'Not provided'}</dd></div>
                <div><dt>Orders</dt><dd>{u.ordersCount} total ({u.approvedOrdersCount} approved)</dd></div>
                <div><dt>Contact messages</dt><dd>{u.messagesCount} sent</dd></div>
              </dl>
              <p className="admin-order-reference">Last updated: {new Date(u.updatedAt).toLocaleString('en-IN')}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function MessagesSection({ onChange }) {
  const [messages, setMessages] = useState([])
  const [drafts, setDrafts] = useState({})
  const [busyKey, setBusyKey] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    getAdminMessages()
      .then(({ messages: rows }) => setMessages(rows || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load() }, [load])

  const unreadCount = messages.filter((m) => m.status === 'new').length

  async function handleReply(id) {
    const reply = (drafts[id] || '').trim()
    if (!reply) return
    setBusyKey(`reply-${id}`)
    try {
      await replyAdminMessage(id, reply)
      setDrafts((d) => ({ ...d, [id]: '' }))
      toast.success('Reply sent and user notified!')
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyKey(null)
    }
  }

  async function handleMarkRead(id) {
    setBusyKey(`read-${id}`)
    try {
      await markAdminMessageRead(id)
      toast.success('Message marked as read.')
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyKey(null)
    }
  }

  async function handleMarkAllRead() {
    setBusyKey('read-all')
    try {
      await markAllAdminMessagesRead()
      toast.success('All messages marked as read.')
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyKey(null)
    }
  }

  async function handleDelete(id) {
    const confirmed = await confirmDeleteMessage()
    if (!confirmed) return
    setBusyKey(`del-${id}`)
    try {
      await deleteAdminMessage(id)
      toast.success('Message deleted.')
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyKey(null)
    }
  }

  async function handleClearAll() {
    const confirmed = await confirmClearMessages()
    if (!confirmed) return
    setBusyKey('clear-all')
    try {
      const res = await clearAdminMessages()
      toast.success(`Cleared ${res.deleted ?? 0} contact messages.`)
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyKey(null)
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-section-header-row">
        <div className="admin-section-head">
          <span className="section-kicker"><span>02</span> CONTACT INBOX</span>
          <h1>Contact messages<span className="gradient-text">.</span></h1>
          <p className="admin-orders-intro">Every message sent from the Contact page with sender details, reply, read tracking, delete, and clear all.</p>
        </div>
        <div className="admin-toolbar-actions">
          <button
            type="button"
            className="admin-toolbar-btn"
            disabled={busyKey !== null || unreadCount === 0}
            onClick={handleMarkAllRead}
          >
            <CheckCheck size={14} /> Mark all as read
          </button>
          <button
            type="button"
            className="admin-reject-btn"
            disabled={busyKey !== null || messages.length === 0}
            onClick={handleClearAll}
          >
            <Trash2 size={14} /> Clear All
          </button>
        </div>
      </div>
      {loading && <p className="admin-orders-message">Loading messages…</p>}
      {error && <p className="admin-orders-message admin-orders-error" role="alert">{error}</p>}
      {!loading && !error && messages.length === 0 && <p className="admin-orders-message">No contact messages yet.</p>}
      <div className="admin-order-list">
        {messages.map((item) => (
          <article className={`admin-order-card ${item.status === 'new' ? 'is-unread-card' : ''}`} key={item.id}>
            <header>
              <div>
                <span className="admin-order-id">MESSAGE #{item.id} · {new Date(item.createdAt).toLocaleString('en-IN')}</span>
                <h2>{item.subject}</h2>
              </div>
              <span className={`admin-order-status status-${item.status}`}>{item.status}</span>
            </header>
            <p className="admin-order-description">{item.message}</p>
            <dl>
              <div><dt>Sender name</dt><dd>{item.name}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${item.email}`}>{item.email}</a></dd></div>
              <div><dt>Account</dt><dd>{item.userId ? `#${item.userId} (${item.userFullName})` : 'Guest / unlinked'}</dd></div>
              <div><dt>Mobile</dt><dd>{item.userMobile || 'Not available'}</dd></div>
            </dl>
            {item.adminReply && (
              <div className="admin-saved-reply">
                <span>Your reply {item.repliedAt ? `· ${new Date(item.repliedAt).toLocaleString('en-IN')}` : ''}</span>
                <p>{item.adminReply}</p>
              </div>
            )}
            <div className="admin-action-box">
              <textarea
                rows={2}
                placeholder={item.adminReply ? 'Send an updated reply…' : 'Write a reply to notify the user…'}
                value={drafts[item.id] || ''}
                onChange={(e) => setDrafts((d) => ({ ...d, [item.id]: e.target.value }))}
              />
              <button
                type="button"
                className="button button-primary admin-small-btn"
                disabled={busyKey === `reply-${item.id}` || !(drafts[item.id] || '').trim()}
                onClick={() => handleReply(item.id)}
              >
                <Send size={14} /> {busyKey === `reply-${item.id}` ? 'Sending…' : 'Reply'}
              </button>
            </div>
            <div className="admin-msg-meta-actions">
              {item.status === 'new' && (
                <button
                  type="button"
                  className="admin-toggle-btn"
                  disabled={busyKey === `read-${item.id}`}
                  onClick={() => handleMarkRead(item.id)}
                >
                  <Check size={14} /> Mark as read
                </button>
              )}
              <button
                type="button"
                className="admin-reject-btn"
                disabled={busyKey === `del-${item.id}`}
                onClick={() => handleDelete(item.id)}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function OrderDetailsCard({ item, children }) {
  return (
    <article className="admin-order-card">
      <header>
        <div>
          <span className="admin-order-id">ORDER #{item.id} · {new Date(item.createdAt).toLocaleString('en-IN')}</span>
          <h2>{item.title}</h2>
        </div>
        <span className={`admin-order-status status-${item.status}`}>{item.status}</span>
      </header>
      <p className="admin-order-type">{projectLabels[item.projectType] || item.projectType} · Starting charge ₹{(item.approximateChargeInr || 0).toLocaleString('en-IN')}</p>
      <p className="admin-order-description">{item.description}</p>
      <dl>
        <div><dt>Client</dt><dd>{item.clientName} (User #{item.userId})</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${item.clientEmail}`}>{item.clientEmail}</a></dd></div>
        <div><dt>Mobile</dt><dd>{item.clientMobile || 'Not provided'}</dd></div>
        <div><dt>Expected budget</dt><dd>{item.budgetInr ? `₹${item.budgetInr.toLocaleString('en-IN')}` : 'Not specified'}</dd></div>
      </dl>
      <section>
        <h3>Requested features</h3>
        {item.requestedFeatures?.length
          ? <ul>{item.requestedFeatures.map((feature, index) => <li key={`${feature}-${index}`}>{feature}</li>)}</ul>
          : <p>None listed</p>}
      </section>
      {item.referenceUrl && <p className="admin-order-reference">Reference: <a href={item.referenceUrl} target="_blank" rel="noreferrer">{item.referenceUrl}</a></p>}
      {item.termsAcceptedAt && <p className="admin-order-reference">Terms accepted: {new Date(item.termsAcceptedAt).toLocaleString('en-IN')}</p>}
      {item.decidedAt && <p className="admin-order-reference">Reviewed: {new Date(item.decidedAt).toLocaleString('en-IN')}</p>}
      {item.completedAt && <p className="admin-order-reference">Completed: {new Date(item.completedAt).toLocaleString('en-IN')}</p>}
      {item.chatClearedAt && <p className="admin-order-reference">Chat cleared: {new Date(item.chatClearedAt).toLocaleString('en-IN')}</p>}
      {item.adminNote && (
        <div className="admin-saved-reply">
          <span>Decision note</span>
          <p>{item.adminNote}</p>
        </div>
      )}
      {children}
    </article>
  )
}

function OrdersSection({ mode = 'pending', onChange }) {
  const [requests, setRequests] = useState([])
  const [notes, setNotes] = useState({})
  const [busyId, setBusyId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const copy = {
    pending: {
      num: '03', kicker: 'PENDING REVIEW', title: 'Website orders',
      intro: 'Approve or reject incoming orders. Approved orders move to Approved Orders and Rejected orders move to Rejected Orders.',
      empty: 'No pending website orders right now.',
    },
    approved: {
      num: '04', kicker: 'IN PROGRESS', title: 'Approved orders',
      intro: 'Accepted projects with active Client Chat. Click Mark as Completed when finished to archive the order and remove its chat.',
      empty: 'No approved orders yet.',
    },
    rejected: {
      num: '05', kicker: 'ARCHIVE', title: 'Rejected orders',
      intro: 'Read-only record of website orders that were declined.',
      empty: 'No rejected orders.',
    },
    completed: {
      num: '06', kicker: 'DELIVERED', title: 'Completed orders',
      intro: 'Finished projects removed from active Client Chat. You can clear their saved chat history anytime.',
      empty: 'No completed orders yet.',
    },
  }[mode]

  const load = useCallback(() => {
    setLoading(true)
    setError('')
    getAdminOrders(mode)
      .then(({ requests: incoming }) => setRequests(incoming || []))
      .catch((reason) => setError(reason.message))
      .finally(() => setLoading(false))
  }, [mode])

  useEffect(() => { load() }, [load])

  async function handleDecision(id, status, title) {
    const confirmed = status === 'completed'
      ? await confirmMarkOrderCompleted(title)
      : await confirmOrderDecision(status, title)
    if (!confirmed) return

    setBusyId(`${id}-${status}`)
    try {
      await decideAdminOrder(id, status, (notes[id] || '').trim())
      setNotes((n) => ({ ...n, [id]: '' }))
      if (status === 'approved') toast.success('Order approved! Moved to Approved Orders & chat unlocked.')
      else if (status === 'rejected') toast.success('Order rejected and moved to Rejected Orders.')
      else toast.success('Order marked as completed & removed from Client Chat.')
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleClearChat(item) {
    const confirmed = await confirmClearOrderChat(item.clientName)
    if (!confirmed) return
    setBusyId(`clear-chat-${item.id}`)
    try {
      const res = await clearAdminOrderChat(item.id)
      toast.success(`Cleared ${res.deleted ?? 0} chat messages for ${item.clientName}.`)
      load()
      onChange?.()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-section-head">
        <span className="section-kicker"><span>{copy.num}</span> {copy.kicker}</span>
        <h1>{copy.title}<span className="gradient-text">.</span></h1>
        <p className="admin-orders-intro">{copy.intro}</p>
      </div>
      {loading && <p className="admin-orders-message">Loading orders…</p>}
      {error && <p className="admin-orders-message admin-orders-error" role="alert">{error}</p>}
      {!loading && !error && requests.length === 0 && <p className="admin-orders-message">{copy.empty}</p>}
      <div className="admin-order-list">
        {requests.map((item) => (
          <OrderDetailsCard key={item.id} item={item}>
            {mode === 'pending' && (
              <div className="admin-decision-panel">
                <input
                  type="text"
                  placeholder="Optional note to include in the user's notification…"
                  value={notes[item.id] || ''}
                  onChange={(e) => setNotes((n) => ({ ...n, [item.id]: e.target.value }))}
                />
                <div className="admin-decision-buttons">
                  <button
                    type="button"
                    className="admin-approve-btn"
                    disabled={busyId !== null}
                    onClick={() => handleDecision(item.id, 'approved', item.title)}
                  >
                    <CheckCircle2 size={15} /> {busyId === `${item.id}-approved` ? 'Approving…' : 'Approve'}
                  </button>
                  <button
                    type="button"
                    className="admin-reject-btn"
                    disabled={busyId !== null}
                    onClick={() => handleDecision(item.id, 'rejected', item.title)}
                  >
                    <XCircle size={15} /> {busyId === `${item.id}-rejected` ? 'Rejecting…' : 'Reject'}
                  </button>
                </div>
              </div>
            )}

            {mode === 'approved' && (
              <div className="admin-decision-panel">
                <span className="admin-order-reference" style={{ margin: 0, flex: 1 }}>
                  Completing this order removes the thread from Client Chat and moves it to Completed Orders.
                </span>
                <button
                  type="button"
                  className="button button-primary admin-small-btn"
                  disabled={busyId !== null}
                  onClick={() => handleDecision(item.id, 'completed', item.title)}
                >
                  <PackageCheck size={15} /> {busyId === `${item.id}-completed` ? 'Completing…' : 'Mark as Completed'}
                </button>
              </div>
            )}

            {mode === 'completed' && (
              <div className="admin-decision-panel">
                <span className="admin-order-reference" style={{ margin: 0, flex: 1 }}>
                  Saved chat messages for {item.clientName}: <strong>{item.chatMessageCount ?? 0}</strong>
                </span>
                <button
                  type="button"
                  className="admin-reject-btn"
                  disabled={busyId !== null || !(item.chatMessageCount > 0)}
                  onClick={() => handleClearChat(item)}
                >
                  <Trash2 size={14} /> {busyId === `clear-chat-${item.id}` ? 'Clearing…' : 'Clear chat'}
                </button>
              </div>
            )}
          </OrderDetailsCard>
        ))}
      </div>
    </div>
  )
}

function AdminChatSection({ onChange }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [threads, setThreads] = useState([])
  const [activeClientId, setActiveClientId] = useState(searchParams.get('client') || '')
  const [clientInfo, setClientInfo] = useState(null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)

  const loadThreads = useCallback(() => {
    getAdminChatThreads()
      .then(({ threads: rows }) => {
        const list = rows || []
        setThreads(list)
        if (activeClientId && !list.some((t) => String(t.clientUserId) === activeClientId)) {
          setActiveClientId(list[0] ? String(list[0].clientUserId) : '')
          setClientInfo(null)
          setMessages([])
        } else if (!activeClientId && list.length) {
          setActiveClientId(String(list[0].clientUserId))
        }
      })
      .catch((err) => setError(err.message))
  }, [activeClientId])

  const loadMessages = useCallback((clientId, scroll = false) => {
    if (!clientId) return
    getAdminChatMessages(clientId)
      .then((res) => {
        setClientInfo(res.client)
        setMessages(res.messages || [])
        if (scroll) window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
      })
      .catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    loadThreads()
    const timer = window.setInterval(loadThreads, 6000)
    return () => window.clearInterval(timer)
  }, [loadThreads])

  useEffect(() => {
    if (!activeClientId) return undefined
    loadMessages(activeClientId, true)
    const timer = window.setInterval(() => loadMessages(activeClientId, false), 4000)
    return () => window.clearInterval(timer)
  }, [activeClientId, loadMessages])

  async function handleSend(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || !activeClientId || sending) return
    setSending(true)
    setError('')
    try {
      const { message } = await sendAdminChatMessage(activeClientId, text)
      setMessages((curr) => [...curr, message])
      setDraft('')
      loadThreads()
      onChange?.()
      window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 40)
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-section-head">
        <span className="section-kicker"><span>07</span> CLIENT CHAT</span>
        <h1>Client conversations<span className="gradient-text">.</span></h1>
        <p className="admin-orders-intro">Chat with clients whose orders are approved. Completed orders are automatically removed from this list.</p>
      </div>
      {error && <p className="admin-orders-message admin-orders-error" role="alert">{error}</p>}
      <div className="admin-chat-shell">
        <aside className="admin-chat-list">
          {threads.length === 0 && <p className="admin-chat-empty-list">No active chats. Approve a website order to unlock chat with a client.</p>}
          {threads.map((t) => {
            const id = String(t.clientUserId)
            return (
              <button
                key={id}
                type="button"
                className={`admin-chat-thread ${activeClientId === id ? 'is-active' : ''}`}
                onClick={() => { setActiveClientId(id); setSearchParams({ client: id }) }}
              >
                <div className="admin-chat-thread-top">
                  <strong>{t.clientName}</strong>
                  {t.unreadCount > 0 && <span className="notif-tab-badge">{t.unreadCount}</span>}
                </div>
                <span className="admin-chat-project">{t.latestOrderTitle || 'Approved order'}</span>
                <small>{t.lastMessage ? `${t.lastSenderRole === 'admin' ? 'You: ' : ''}${t.lastMessage}` : 'No messages yet'}</small>
              </button>
            )
          })}
        </aside>
        <div className="admin-chat-pane">
          {!activeClientId || !clientInfo ? (
            <div className="admin-chat-placeholder"><MessageCircle size={24} /><p>Select an approved client to start chatting.</p></div>
          ) : (
            <>
              <header className="admin-chat-pane-head">
                <div><strong>{clientInfo.fullName}</strong><span>{clientInfo.email} · {clientInfo.mobileNumber || 'No mobile'}</span></div>
              </header>
              <div className="admin-chat-messages">
                {messages.length === 0 && <p className="admin-chat-empty-list">No texts yet. Send the first message as Bhram!</p>}
                {messages.map((m) => (
                  <div className={`chat-bubble-row ${m.senderRole === 'admin' ? 'is-mine' : 'is-bhram'}`} key={m.id}>
                    <div className="chat-bubble">
                      <span className="chat-sender">{m.senderRole === 'admin' ? 'Bhram (You)' : clientInfo.fullName}</span>
                      <p>{m.body}</p>
                      <time>{new Date(m.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</time>
                    </div>
                  </div>
                ))}
                <div ref={endRef} />
              </div>
              <form className="chat-composer" onSubmit={handleSend}>
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Message ${clientInfo.fullName} as Bhram…`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSend(e)
                    }
                  }}
                />
                <button type="submit" className="button button-primary" disabled={sending || !draft.trim()}>
                  <Send size={14} /> {sending ? 'Sending…' : 'Send'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function SocialLinksSection({ onChange }) {
  const [links, setLinks] = useState([])
  const [edits, setEdits] = useState({})
  const [newLink, setNewLink] = useState({ platform: '', url: '', username: '', sortOrder: 6, isVisible: true })
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setError('')
    getAdminSocialLinks()
      .then(({ socialLinks }) => {
        const rows = socialLinks || []
        setLinks(rows)
        const nextEdits = {}
        rows.forEach((r) => {
          nextEdits[r.id] = {
            platform: r.platform || '',
            url: r.url || '',
            username: r.username || '',
            sortOrder: r.sortOrder ?? 0,
            isVisible: Boolean(r.isVisible),
          }
        })
        setEdits(nextEdits)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load() }, [load])

  function notifyFooter() {
    window.dispatchEvent(new Event('bhram:socials-updated'))
    onChange?.()
  }

  async function handleAdd(event) {
    event.preventDefault()
    if (!newLink.platform.trim()) return
    setBusyId('new')
    try {
      await createAdminSocialLink({
        platform: newLink.platform.trim(),
        url: newLink.url.trim(),
        username: newLink.username.trim(),
        sortOrder: Number(newLink.sortOrder) || 0,
        isVisible: Boolean(newLink.isVisible),
      })
      toast.success(`Added ${newLink.platform.trim()} link!`)
      setNewLink({ platform: '', url: '', username: '', sortOrder: links.length + 1, isVisible: true })
      load()
      notifyFooter()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleSave(id) {
    const draft = edits[id]
    if (!draft) return
    setBusyId(id)
    try {
      await updateAdminSocialLink(id, {
        platform: draft.platform.trim(),
        url: draft.url.trim(),
        username: draft.username.trim(),
        sortOrder: Number(draft.sortOrder) || 0,
        isVisible: Boolean(draft.isVisible),
      })
      toast.success(`Saved ${draft.platform} link!`)
      load()
      notifyFooter()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleToggle(row) {
    setBusyId(`toggle-${row.id}`)
    try {
      await updateAdminSocialLink(row.id, { isVisible: !row.isVisible })
      toast.success(!row.isVisible ? `${row.platform} is now visible in footer.` : `${row.platform} hidden from footer.`)
      load()
      notifyFooter()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleDelete(row) {
    const confirmed = await confirmDeleteSocialLink(row.platform)
    if (!confirmed) return
    setBusyId(`del-${row.id}`)
    try {
      await deleteAdminSocialLink(row.id)
      toast.success(`Removed ${row.platform}.`)
      load()
      notifyFooter()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-section-head">
        <span className="section-kicker"><span>08</span> SOCIAL ACCOUNTS</span>
        <h1>Social links<span className="gradient-text">.</span></h1>
        <p className="admin-orders-intro">Add, edit, reorder, hide, or remove the social links displayed in the site footer. Changes update live.</p>
      </div>

      <form className="admin-order-card admin-social-add" onSubmit={handleAdd}>
        <h3>Add a new social account</h3>
        <div className="admin-social-grid">
          <label><span>Platform</span><input value={newLink.platform} onChange={(e) => setNewLink((c) => ({ ...c, platform: e.target.value }))} placeholder="github, linkedin, twitter, website…" required /></label>
          <label><span>Profile URL / email</span><input value={newLink.url} onChange={(e) => setNewLink((c) => ({ ...c, url: e.target.value }))} placeholder="https://github.com/username" /></label>
          <label><span>Username / label</span><input value={newLink.username} onChange={(e) => setNewLink((c) => ({ ...c, username: e.target.value }))} placeholder="@bhram" /></label>
          <label><span>Order</span><input type="number" min="0" max="999" value={newLink.sortOrder} onChange={(e) => setNewLink((c) => ({ ...c, sortOrder: e.target.value }))} /></label>
        </div>
        <div className="admin-social-footer-row">
          <label className="admin-social-check"><input type="checkbox" checked={newLink.isVisible} onChange={(e) => setNewLink((c) => ({ ...c, isVisible: e.target.checked }))} /> Visible in footer</label>
          <button type="submit" className="button button-primary admin-small-btn" disabled={busyId === 'new'}>
            <Plus size={14} /> {busyId === 'new' ? 'Adding…' : 'Add social link'}
          </button>
        </div>
      </form>

      {loading && <p className="admin-orders-message">Loading social accounts…</p>}
      {error && <p className="admin-orders-message admin-orders-error" role="alert">{error}</p>}

      <div className="admin-order-list">
        {links.map((row) => {
          const draft = edits[row.id] || { platform: '', url: '', username: '', sortOrder: 0, isVisible: true }
          return (
            <article className="admin-order-card" key={row.id}>
              <header>
                <div>
                  <span className="admin-order-id">LINK #{row.id} · ORDER {row.sortOrder}</span>
                  <h2 style={{ textTransform: 'capitalize' }}>{row.platform}</h2>
                </div>
                <span className={`admin-order-status ${row.isVisible ? 'status-approved' : 'status-rejected'}`}>
                  {row.isVisible ? 'Visible' : 'Hidden'}
                </span>
              </header>
              <div className="admin-social-grid" style={{ marginTop: 14 }}>
                <label><span>Platform</span><input value={draft.platform} onChange={(e) => setEdits((all) => ({ ...all, [row.id]: { ...draft, platform: e.target.value } }))} /></label>
                <label><span>URL / email</span><input value={draft.url} onChange={(e) => setEdits((all) => ({ ...all, [row.id]: { ...draft, url: e.target.value } }))} placeholder="https://…" /></label>
                <label><span>Username</span><input value={draft.username} onChange={(e) => setEdits((all) => ({ ...all, [row.id]: { ...draft, username: e.target.value } }))} placeholder="@handle" /></label>
                <label><span>Order</span><input type="number" min="0" max="999" value={draft.sortOrder} onChange={(e) => setEdits((all) => ({ ...all, [row.id]: { ...draft, sortOrder: e.target.value } }))} /></label>
              </div>
              <div className="admin-social-actions">
                <button type="button" className="button button-primary admin-small-btn" disabled={busyId === row.id} onClick={() => handleSave(row.id)}>
                  <Save size={14} /> {busyId === row.id ? 'Saving…' : 'Save'}
                </button>
                <button type="button" className="admin-toggle-btn" disabled={busyId === `toggle-${row.id}`} onClick={() => handleToggle(row)}>
                  {row.isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                  {row.isVisible ? 'Hide' : 'Show'}
                </button>
                <button type="button" className="admin-reject-btn" disabled={busyId === `del-${row.id}`} onClick={() => handleDelete(row)}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [stats, setStats] = useState({
    users: 0,
    unreadMessages: 0,
    unrepliedMessages: 0,
    pendingOrders: 0,
    approvedOrders: 0,
    rejectedOrders: 0,
    completedOrders: 0,
    unreadChatThreads: 0,
    socialLinks: 0,
  })

  const refreshStats = useCallback(() => {
    getAdminStats().then((data) => setStats((prev) => ({ ...prev, ...data }))).catch(() => {})
  }, [])

  useEffect(() => {
    refreshStats()
    const timer = window.setInterval(refreshStats, 12000)
    return () => window.clearInterval(timer)
  }, [refreshStats])

  return (
    <section className="admin-shell shell">
      <Reveal from="left" immediate as="aside" className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-sidebar-title">
          <span className="section-kicker"><span>ADMIN</span> WORKSPACE</span>
          <strong>Bhram Panel</strong>
        </div>
        <nav className="admin-nav">
          <NavLink to="/admin/users" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <Users size={16} />
            <span>Registered Users</span>
            <span className="admin-nav-count"><CountUp value={stats.users} duration={650} /></span>
          </NavLink>
          <NavLink to="/admin/messages" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <Mail size={16} />
            <span>Contact Messages</span>
            {(stats.unreadMessages || 0) > 0
              ? <span className="admin-nav-badge"><CountUp value={stats.unreadMessages} duration={650} /></span>
              : <span className="admin-nav-count"><CountUp value={stats.messages || 0} duration={650} /></span>}
          </NavLink>
          <NavLink to="/admin/orders" end className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <ShoppingBag size={16} />
            <span>Website Orders</span>
            {(stats.pendingOrders || 0) > 0
              ? <span className="admin-nav-badge"><CountUp value={stats.pendingOrders} duration={650} /></span>
              : <span className="admin-nav-count">0</span>}
          </NavLink>
          <NavLink to="/admin/orders/approved" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <ClipboardCheck size={16} />
            <span>Approved Orders</span>
            <span className="admin-nav-count"><CountUp value={stats.approvedOrders || 0} duration={650} /></span>
          </NavLink>
          <NavLink to="/admin/orders/rejected" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <XCircle size={16} />
            <span>Rejected Orders</span>
            <span className="admin-nav-count"><CountUp value={stats.rejectedOrders || 0} duration={650} /></span>
          </NavLink>
          <NavLink to="/admin/orders/completed" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <PackageCheck size={16} />
            <span>Completed Orders</span>
            <span className="admin-nav-count"><CountUp value={stats.completedOrders || 0} duration={650} /></span>
          </NavLink>
          <NavLink to="/admin/chat" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <MessageCircle size={16} />
            <span>Client Chat</span>
            {stats.unreadChatThreads > 0 && <span className="admin-nav-badge"><CountUp value={stats.unreadChatThreads} duration={650} /></span>}
          </NavLink>
          <NavLink to="/admin/social" className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}>
            <Share2 size={16} />
            <span>Social Links</span>
            <span className="admin-nav-count"><CountUp value={stats.socialLinks || 0} duration={650} /></span>
          </NavLink>
        </nav>
      </Reveal>

      <Reveal from="right" immediate className="admin-main">
        <Routes>
          <Route index element={<Navigate to="/admin/users" replace />} />
          <Route path="users" element={<UsersSection />} />
          <Route path="messages" element={<MessagesSection onChange={refreshStats} />} />
          <Route path="orders" element={<OrdersSection mode="pending" onChange={refreshStats} />} />
          <Route path="orders/approved" element={<OrdersSection mode="approved" onChange={refreshStats} />} />
          <Route path="orders/rejected" element={<OrdersSection mode="rejected" onChange={refreshStats} />} />
          <Route path="orders/completed" element={<OrdersSection mode="completed" onChange={refreshStats} />} />
          <Route path="chat" element={<AdminChatSection onChange={refreshStats} />} />
          <Route path="social" element={<SocialLinksSection onChange={refreshStats} />} />
          <Route path="*" element={<Navigate to="/admin/users" replace />} />
        </Routes>
      </Reveal>
    </section>
  )
}
