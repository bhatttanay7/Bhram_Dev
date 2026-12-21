import {
  Bell,
  Check,
  CheckCheck,
  Mail,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  UserPlus,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../../components/auth/AuthProvider.jsx'
import CountUp from '../../components/ui/CountUp.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import {
  clearNotifications,
  deleteNotification,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../../services/portfolioApi.js'
import { confirmClearNotifications, confirmDeleteNotification, toast } from '../../utils/alerts.js'
import './notifications.css'

const USER_TABS = [
  { key: 'all', label: 'All updates', icon: Bell },
  { key: 'security', label: 'Security', icon: ShieldCheck },
  { key: 'messages', label: 'Messages', icon: Mail },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
  { key: 'chat', label: 'Chat with Bhram', icon: MessageCircle },
]

const ADMIN_TABS = [
  { key: 'all', label: 'All updates', icon: Bell },
  { key: 'security', label: 'Security', icon: ShieldCheck },
  { key: 'registration', label: 'Registrations', icon: UserPlus },
  { key: 'messages', label: 'Messages', icon: Mail },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
  { key: 'chat', label: 'Client Chat', icon: MessageCircle },
]

const categoryMeta = {
  security: { label: 'Security', icon: ShieldCheck },
  registration: { label: 'Registration', icon: UserPlus },
  messages: { label: 'Messages', icon: Mail },
  orders: { label: 'Orders', icon: ShoppingBag },
  chat: { label: 'Chat', icon: MessageCircle },
}

export default function NotificationsPage() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const tabs = isAdmin ? ADMIN_TABS : USER_TABS
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedTab = searchParams.get('tab') || 'all'
  const activeTab = tabs.some((t) => t.key === requestedTab) ? requestedTab : 'all'

  const [data, setData] = useState({
    notifications: [],
    totalCount: 0,
    unreadCount: 0,
    countsByCategory: {},
    unreadByCategory: {},
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setError('')
    try {
      const result = await getNotifications(activeTab === 'all' ? '' : activeTab)
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [activeTab])

  useEffect(() => {
    setLoading(true)
    load()
    const timer = window.setInterval(load, 10000)
    return () => window.clearInterval(timer)
  }, [load])

  function selectTab(tabKey) {
    if (tabKey === 'all') setSearchParams({})
    else setSearchParams({ tab: tabKey })
  }

  async function handleReadOne(id) {
    try {
      await markNotificationRead(id)
      toast.success('Marked as read.')
      load()
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function handleReadAll() {
    setBusy(true)
    try {
      await markAllNotificationsRead(activeTab === 'all' ? '' : activeTab)
      toast.success('All notifications marked as read.')
      load()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleDeleteOne(id) {
    const confirmed = await confirmDeleteNotification()
    if (!confirmed) return
    try {
      await deleteNotification(id)
      toast.success('Notification deleted.')
      load()
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function handleClearAll() {
    const activeLabel = activeTab === 'all' ? 'all notifications' : `${tabs.find((t) => t.key === activeTab)?.label} notifications`
    const confirmed = await confirmClearNotifications(activeLabel)
    if (!confirmed) return
    setBusy(true)
    try {
      const res = await clearNotifications(activeTab === 'all' ? '' : activeTab)
      toast.success(`Cleared ${res.deleted ?? 'all'} notifications.`)
      load()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusy(false)
    }
  }

  const activeUnread = activeTab === 'all'
    ? data.unreadCount
    : (data.unreadByCategory?.[activeTab] || 0)
  const activeTotal = data.notifications.length

  return (
    <section className="notifications-page shell">
      <div className="notifications-header">
        <Reveal from="left" immediate>
          <div className="section-kicker"><span>YOUR UPDATES</span></div>
          <h1>Notifications<span className="gradient-text">.</span></h1>
          <p className="notifications-subtitle">
            {isAdmin
              ? 'Security alerts, new registrations, contact messages, orders, and client chat updates organized by section.'
              : 'Stay updated on sign-ins, your messages to Bhram, order approvals, and chat texts from Bhram.'}
          </p>
        </Reveal>
        <Reveal from="right" immediate className="notif-header-actions">
          <button
            type="button"
            className="notif-mark-all"
            onClick={handleReadAll}
            disabled={busy || activeUnread === 0}
          >
            <CheckCheck size={15} />
            Mark all as read
          </button>
          <button
            type="button"
            className="notif-clear-all"
            onClick={handleClearAll}
            disabled={busy || activeTotal === 0}
          >
            <Trash2 size={15} />
            Clear all
          </button>
        </Reveal>
      </div>

      <div className="notif-layout">
        <Reveal from="left" delay={60} as="aside" className="notif-tabs" aria-label="Notification categories">
          {tabs.map(({ key, label, icon: Icon }) => {
            const unread = key === 'all' ? data.unreadCount : (data.unreadByCategory?.[key] || 0)
            const total = key === 'all' ? data.totalCount : (data.countsByCategory?.[key] || 0)
            return (
              <button
                key={key}
                type="button"
                className={`notif-tab ${activeTab === key ? 'is-active' : ''}`}
                onClick={() => selectTab(key)}
              >
                <Icon size={16} />
                <span className="notif-tab-label">{label}</span>
                {unread > 0
                  ? <span className="notif-tab-badge"><CountUp value={unread} duration={550} /></span>
                  : <span className="notif-tab-count"><CountUp value={total} duration={550} /></span>}
              </button>
            )
          })}
        </Reveal>

        <div className="notif-content">
          {loading && <div className="notif-state">Loading notifications…</div>}
          {!loading && error && <div className="notif-state notif-error" role="alert">{error}</div>}
          {!loading && !error && data.notifications.length === 0 && (
            <Reveal from="right" as="section" className="notification-empty">
              <span className="notification-empty-icon"><Bell size={22} /></span>
              <h2>You’re all caught up.</h2>
              <p>No notifications in {tabs.find((t) => t.key === activeTab)?.label.toLowerCase()} yet.</p>
              <span className="notification-read"><Check size={13} /> All caught up</span>
            </Reveal>
          )}
          {!loading && !error && data.notifications.length > 0 && (
            <div className="notif-list">
              {data.notifications.map((item, idx) => {
                const meta = categoryMeta[item.category] || { label: item.category, icon: Bell }
                const Icon = meta.icon
                return (
                  <Reveal
                    key={item.id}
                    from={idx % 2 === 0 ? 'right' : 'left'}
                    delay={Math.min(idx * 45, 220)}
                    as="article"
                    className={`notif-card ${item.isRead ? '' : 'is-unread'}`}
                  >
                    <span className={`notif-card-icon cat-${item.category}`}><Icon size={17} /></span>
                    <div className="notif-card-body">
                      <div className="notif-card-top">
                        <span className="notif-card-cat">{item.category === 'chat' && !isAdmin ? 'Chat with Bhram' : meta.label}</span>
                        <time>{new Date(item.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</time>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      <div className="notif-card-actions">
                        {!item.isRead && (
                          <button type="button" className="notif-read-btn" onClick={() => handleReadOne(item.id)}>
                            <Check size={13} /> Mark as read
                          </button>
                        )}
                        <button type="button" className="notif-delete-btn" onClick={() => handleDeleteOne(item.id)}>
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
