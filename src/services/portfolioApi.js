const API_BASE = import.meta.env.VITE_API_URL || ''

async function request(path, options = {}) {
  const hasBody = options.body !== undefined && options.body !== null
  const headers = {
    ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  }
  const response = await fetch(`${API_BASE}/api${path}`, {
    credentials: 'include',
    ...options,
    headers,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
  return data
}

export const getHomeData = () => request('/home')
export const getProjects = () => request('/projects')
export const getProject = (slug) => request(`/projects/${encodeURIComponent(slug)}`)

export const sendContactMessage = (message) => request('/contact', { method: 'POST', body: JSON.stringify(message) })
export const getMyContactMessages = () => request('/contact/mine')

export const registerAccount = (details) => request('/auth/register', { method: 'POST', body: JSON.stringify(details) })
export const loginAccount = (details) => request('/auth/login', { method: 'POST', body: JSON.stringify(details) })
export const logoutAccount = () => request('/auth/logout', { method: 'POST', body: JSON.stringify({}) })
export const getCurrentAccount = () => request('/auth/me')

export const sendWebsiteRequest = (details) => request('/orders', { method: 'POST', body: JSON.stringify(details) })
export const getMyOrders = () => request('/orders/mine')

// Notifications
export const getNotifications = (category) => request(`/notifications${category ? `?category=${encodeURIComponent(category)}` : ''}`)
export const getUnreadCounts = () => request('/notifications/unread-count')
export const markNotificationRead = (id) => request(`/notifications/${encodeURIComponent(id)}/read`, { method: 'PATCH', body: JSON.stringify({}) })
export const markAllNotificationsRead = (category) => request('/notifications/read-all', { method: 'POST', body: JSON.stringify(category ? { category } : {}) })
export const deleteNotification = (id) => request(`/notifications/${encodeURIComponent(id)}`, { method: 'DELETE' })
export const clearNotifications = (category) => request(`/notifications${category ? `?category=${encodeURIComponent(category)}` : ''}`, { method: 'DELETE' })

// Chat with Bhram (client side)
export const getChatStatus = () => request('/chat/status')
export const getChatMessages = () => request('/chat/messages')
export const sendChatMessage = (body) => request('/chat/messages', { method: 'POST', body: JSON.stringify({ body }) })

// Admin portal APIs
export const getAdminStats = () => request('/admin/stats')
export const getAdminUsers = () => request('/admin/users')

export const getAdminMessages = () => request('/admin/messages')
export const replyAdminMessage = (id, reply) => request(`/admin/messages/${encodeURIComponent(id)}/reply`, { method: 'POST', body: JSON.stringify({ reply }) })
export const markAdminMessageRead = (id) => request(`/admin/messages/${encodeURIComponent(id)}/read`, { method: 'PATCH', body: JSON.stringify({}) })
export const markAllAdminMessagesRead = () => request('/admin/messages/read-all', { method: 'POST', body: JSON.stringify({}) })
export const deleteAdminMessage = (id) => request(`/admin/messages/${encodeURIComponent(id)}`, { method: 'DELETE' })
export const clearAdminMessages = () => request('/admin/messages', { method: 'DELETE' })

export const getAdminOrders = (status) => request(`/admin/orders${status ? `?status=${encodeURIComponent(status)}` : ''}`)
export const decideAdminOrder = (id, status, note) => request(`/admin/orders/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status, ...(note ? { note } : {}) }) })
export const clearAdminOrderChat = (id) => request(`/admin/orders/${encodeURIComponent(id)}/chat`, { method: 'DELETE' })

export const getAdminChatThreads = () => request('/admin/chat/threads')
export const getAdminChatMessages = (clientUserId) => request(`/admin/chat/${encodeURIComponent(clientUserId)}`)
export const sendAdminChatMessage = (clientUserId, body) => request(`/admin/chat/${encodeURIComponent(clientUserId)}`, { method: 'POST', body: JSON.stringify({ body }) })

export const getAdminSocialLinks = () => request('/admin/social-links')
export const createAdminSocialLink = (payload) => request('/admin/social-links', { method: 'POST', body: JSON.stringify(payload) })
export const updateAdminSocialLink = (id, payload) => request(`/admin/social-links/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) })
export const deleteAdminSocialLink = (id) => request(`/admin/social-links/${encodeURIComponent(id)}`, { method: 'DELETE' })
