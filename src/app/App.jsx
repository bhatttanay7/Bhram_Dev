import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AuthForm from '../components/auth/AuthForm.jsx'
import { useAuth } from '../components/auth/AuthProvider.jsx'
import SiteLayout from '../components/layout/SiteLayout.jsx'
import AboutPage from '../pages/AboutPage/AboutPage.jsx'
import AdminPage from '../pages/AdminPage/AdminPage.jsx'
import ChatPage from '../pages/ChatPage/ChatPage.jsx'
import ContactPage from '../pages/ContactPage/ContactPage.jsx'
import HomePage from '../pages/HomePage/HomePage.jsx'
import LoginPage from '../pages/LoginPage/LoginPage.jsx'
import NotificationsPage from '../pages/NotificationsPage/NotificationsPage.jsx'
import OrderWebsitePage from '../pages/OrderWebsitePage/OrderWebsitePage.jsx'
import ProjectsPage from '../pages/ProjectsPage/ProjectsPage.jsx'
import ProjectDetailPage from '../pages/ProjectDetailPage/ProjectDetailPage.jsx'
import RegisterPage from '../pages/RegisterPage/RegisterPage.jsx'

function AuthLoading() {
  return <main className="auth-loading" aria-live="polite">Checking your session…</main>
}

function RequireAuth({ children, adminOnly = false }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  if (isLoading) return <AuthLoading />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />
  return children
}

function GuestOnly({ children }) {
  const { user, isLoading } = useAuth()
  if (isLoading) return <AuthLoading />
  return user ? <Navigate to="/" replace /> : children
}

function UnknownRoute() {
  const { user, isLoading } = useAuth()
  if (isLoading) return <AuthLoading />
  return <Navigate to={user ? '/' : '/login'} replace />
}

export default function App() {
  return <Routes>
    <Route path="/login" element={<GuestOnly><LoginPage /></GuestOnly>} />
    <Route path="/register" element={<GuestOnly><RegisterPage /></GuestOnly>} />
    <Route element={<RequireAuth><SiteLayout /></RequireAuth>}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/order-website" element={<OrderWebsitePage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/admin/*" element={<RequireAuth adminOnly><AdminPage /></RequireAuth>} />
    </Route>
    <Route path="*" element={<UnknownRoute />} />
  </Routes>
}
