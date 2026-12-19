import { Bell, Check } from 'lucide-react'
import './notifications.css'

export default function NotificationsPage() {
  return <section className="notifications-page shell">
    <div className="section-kicker"><span>YOUR UPDATES</span></div>
    <h1>Notifications</h1>
    <section className="notification-empty"><span className="notification-empty-icon"><Bell size={22} /></span><h2>You’re all caught up.</h2><p>Notifications will appear here when there’s an update.</p><span className="notification-read"><Check size={13} /> All caught up</span></section>
  </section>
}
