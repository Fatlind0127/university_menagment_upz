import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, GraduationCap, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('Authentication is not connected yet. Open the portal preview to explore the interface.')
  }

  return (
    <main className="login-page">
      <Link to="/" className="login-back"><ArrowLeft size={16} /> Back to university website</Link>
      <section className="login-card">
        <Link className="public-brand login-brand" to="/">
          <span className="public-brand-mark"><GraduationCap size={26} /></span>
          <span><strong>UNIVERSITY OF PRIZREN</strong><small>“UKSHIN HOTI”</small></span>
        </Link>
        <div className="login-heading"><span className="login-lock"><LockKeyhole size={20} /></span><p className="section-kicker">UNIVERSITY PORTAL</p><h1>Welcome back.</h1><p>Sign in with your institutional account to continue.</p></div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Institutional email</label><div className="login-input"><Mail size={17} /><input id="email" type="email" placeholder="name@university.edu" required /></div>
          <div className="login-password-label"><label htmlFor="password">Password</label><button type="button" onClick={() => setMessage('Password recovery will be connected to the university email service.')}>Forgot password?</button></div>
          <div className="login-input"><LockKeyhole size={17} /><input id="password" type="password" placeholder="Enter your password" required /></div>
          <label className="remember-check"><input type="checkbox" /> Remember this device</label>
          <button className="button button-primary login-submit" type="submit">Sign in <ArrowRight size={17} /></button>
          {message && <p className="login-message" role="status">{message}</p>}
        </form>
        <div className="login-divider"><span /> <small>OR</small> <span /></div>
        <Link className="button button-secondary login-demo" to="/portal/dashboard">Open portal design preview <ArrowRight size={16} /></Link>
        <div className="login-security"><ShieldCheck size={16} /><span>Secure access design · authentication setup pending</span></div>
      </section>
      <p className="login-footnote">For account support, contact the university IT service desk.</p>
    </main>
  )
}
