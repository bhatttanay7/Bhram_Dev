import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Smartphone, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthProvider.jsx'
import { loginAccount, registerAccount } from '../../services/portfolioApi.js'
import { toast } from '../../utils/alerts.js'
import './auth.css'

const blankValues = { fullName: '', mobileNumber: '+91', email: '', password: '' }

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()
  const location = useLocation()
  const { setUser } = useAuth()
  const [values, setValues] = useState(blankValues)
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus(null)
    setIsSubmitting(true)
    try {
      const details = isRegister
        ? { fullName: values.fullName, mobileNumber: values.mobileNumber, email: values.email, password: values.password }
        : { email: values.email, password: values.password }
      const result = isRegister ? await registerAccount(details) : await loginAccount(details)
      setUser(result.user)
      toast.success(isRegister ? `Account created! Welcome, ${result.user.fullName}.` : `Logged in successfully! Welcome back, ${result.user.fullName}.`)
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
      toast.error(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return <section className="auth-page shell">
    <section className="auth-card">
      <div className="auth-mark"><span className="brand-mark">B</span><span>Bhram <b>Dev</b></span></div>
      <div className="section-kicker"><span>{isRegister ? 'CREATE YOUR ACCOUNT' : 'YOUR ACCOUNT'}</span></div>
      <h1>{isRegister ? 'Join Bhram Dev.' : 'Welcome back.'}</h1>
      <p className="auth-intro">{isRegister ? 'Create an account with your details below.' : 'Log in with your email address.'}</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister ? <>
          <label className="auth-field"><span>Full name</span><span className="auth-input-wrap"><UserRound size={16} /><input name="fullName" value={values.fullName} onChange={updateField} autoComplete="name" maxLength={120} placeholder="Your full name" required /></span></label>
          <label className="auth-field"><span>Mobile number</span><span className="auth-input-wrap"><Smartphone size={16} /><input name="mobileNumber" type="tel" inputMode="tel" value={values.mobileNumber} onChange={updateField} autoComplete="tel" maxLength={16} pattern="\+[1-9][0-9]{7,14}" title="Include your country code, for example +919876543210." placeholder="+91XXXXXXXXXX" required /></span><small className="auth-hint">Starts with +91. Enter your mobile number after the country code.</small></label>
          <label className="auth-field"><span>Email address</span><span className="auth-input-wrap"><Mail size={16} /><input name="email" type="email" value={values.email} onChange={updateField} autoComplete="email" maxLength={254} placeholder="you@example.com" required /></span></label>
        </> : <label className="auth-field"><span>Email address</span><span className="auth-input-wrap"><Mail size={16} /><input name="email" type="email" value={values.email} onChange={updateField} autoComplete="email" maxLength={254} placeholder="you@example.com" required /></span></label>}

        <label className="auth-field"><span>Password</span><span className="auth-input-wrap"><LockKeyhole size={16} /><input name="password" type={showPassword ? 'text' : 'password'} value={values.password} onChange={updateField} autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : 1} maxLength={128} placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'} required /><button className="password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>{isRegister && <small className="auth-hint">Use at least 8 characters.</small>}</label>

        {status && <div className={`auth-status ${status.type}`} role="status">{status.message}</div>}
        <button className="button button-primary auth-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'} <ArrowRight size={16} /></button>
      </form>

      <p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to Bhram Dev?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></p>
    </section>
  </section>
}
