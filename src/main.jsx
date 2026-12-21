import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import App from './app/App.jsx'
import { AuthProvider } from './components/auth/AuthProvider.jsx'
import './styles.css'
import './styles/motion-and-alerts.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <App />
        <Toaster position="top-right" richColors closeButton duration={3600} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
