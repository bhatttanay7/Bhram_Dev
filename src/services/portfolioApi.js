const API_BASE = import.meta.env.VITE_API_URL || ''

async function request(path, options) {
  const response = await fetch(`${API_BASE}/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
  return data
}

export const getHomeData = () => request('/home')
export const getProjects = () => request('/projects')
export const getProject = (slug) => request(`/projects/${encodeURIComponent(slug)}`)
export const sendContactMessage = (message) => request('/contact', { method: 'POST', body: JSON.stringify(message) })
export const registerAccount = (details) => request('/auth/register', { method: 'POST', body: JSON.stringify(details) })
export const loginAccount = (details) => request('/auth/login', { method: 'POST', body: JSON.stringify(details) })
export const logoutAccount = () => request('/auth/logout', { method: 'POST', body: JSON.stringify({}) })
export const getCurrentAccount = () => request('/auth/me')
export const sendWebsiteRequest = (details) => request('/orders', { method: 'POST', body: JSON.stringify(details) })
