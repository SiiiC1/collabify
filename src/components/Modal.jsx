import { useEffect, useState } from 'react'
import { useModal } from '../context/ModalContext'
import { useAuth } from '../context/AuthContext'

// ── Individual panel components ────────────────────────────────────────────

function CreatorLogin() {
  const { openModal, closeModal } = useModal()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form)
      closeModal()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <p className="section-label">Content Creator</p>
      <h2 className="font-display text-5xl leading-none mb-1">LOG IN</h2>
      <p className="text-white/40 text-sm mb-8">with your TikTok account</p>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <div className="flex flex-col gap-4 mb-2">
        <div>
          <label className="form-label">Username</label>
          <input className="form-input" name="username" type="text" placeholder="@your_username"
            value={form.username} onChange={handle} required />
        </div>
        <div>
          <label className="form-label">Password</label>
          <input className="form-input" name="password" type="password" placeholder="••••••••"
            value={form.password} onChange={handle} required />
        </div>
        <button type="submit" disabled={busy}
          className="btn-primary w-full justify-center py-3 text-sm disabled:opacity-50">
          {busy ? 'Logging in...' : 'Log In'}
        </button>
      </div>

      <Divider />
      <SocialButtons type="creator" />

      <p className="text-center text-xs text-white/40 mt-6">
        Don't have an account?{' '}
        <button type="button" onClick={() => openModal('creator-signup')} className="text-brand-red bg-transparent border-0 cursor-pointer text-xs">
          Sign Up
        </button>
      </p>
      <p className="text-center text-xs text-white/30 mt-2">
        Are you a brand?{' '}
        <button type="button" onClick={() => openModal('brand-login')} className="text-white/50 bg-transparent border-0 cursor-pointer text-xs hover:text-white">
          Brand Log In →
        </button>
      </p>
    </form>
  )
}

function CreatorSignup() {
  const { openModal, closeModal } = useModal()
  const { signupCreator } = useAuth()
  const [form, setForm] = useState({ fullName: '', username: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setBusy(true)
    try {
      await signupCreator({ fullName: form.fullName, username: form.username, password: form.password })
      closeModal()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <p className="section-label">Content Creator</p>
      <h2 className="font-display text-5xl leading-none mb-1">SIGN UP</h2>
      <p className="text-white/40 text-sm mb-8">Create your Collabify account</p>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <div className="flex flex-col gap-4 mb-2">
        <div>
          <label className="form-label">Full Name</label>
          <input className="form-input" name="fullName" type="text" placeholder="Your full name"
            value={form.fullName} onChange={handle} required />
        </div>
        <div>
          <label className="form-label">Username</label>
          <input className="form-input" name="username" type="text" placeholder="@username"
            value={form.username} onChange={handle} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Password</label>
            <input className="form-input" name="password" type="password" placeholder="••••••••"
              value={form.password} onChange={handle} required />
          </div>
          <div>
            <label className="form-label">Confirm</label>
            <input className="form-input" name="confirm" type="password" placeholder="••••••••"
              value={form.confirm} onChange={handle} required />
          </div>
        </div>
      </div>

      <Divider />
      <SocialButtons type="creator" />

      <button type="submit" disabled={busy}
        className="btn-accent w-full justify-center py-3 text-sm mt-4 disabled:opacity-50">
        {busy ? 'Creating...' : 'Create Account'}
      </button>
      <p className="text-center text-xs text-white/40 mt-4">
        Already have an account?{' '}
        <button type="button" onClick={() => openModal('creator-login')} className="text-brand-red bg-transparent border-0 cursor-pointer text-xs">
          Log In
        </button>
      </p>
    </form>
  )
}

function BrandLogin() {
  const { openModal, closeModal } = useModal()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form)
      closeModal()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <p className="section-label">Brand</p>
      <h2 className="font-display text-5xl leading-none mb-1">BRAND LOG IN</h2>
      <p className="text-white/40 text-sm mb-8">Welcome to Collabify</p>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <div className="flex flex-col gap-4 mb-2">
        <div>
          <label className="form-label">Username</label>
          <input className="form-input" name="username" type="text" placeholder="@brandusername"
            value={form.username} onChange={handle} required />
        </div>
        <div>
          <label className="form-label">Password</label>
          <input className="form-input" name="password" type="password" placeholder="••••••••"
            value={form.password} onChange={handle} required />
        </div>
        <button type="submit" disabled={busy}
          className="btn-accent w-full justify-center py-3 text-sm disabled:opacity-50">
          {busy ? 'Logging in...' : 'Log In'}
        </button>
      </div>

      <p className="text-center text-xs text-white/40 mt-6">
        Don't have an account?{' '}
        <button type="button" onClick={() => openModal('brand-signup')} className="text-brand-red bg-transparent border-0 cursor-pointer text-xs">
          Sign Up
        </button>
      </p>
      <p className="text-center text-xs text-white/30 mt-2">
        Are you a creator?{' '}
        <button type="button" onClick={() => openModal('creator-login')} className="text-white/50 bg-transparent border-0 cursor-pointer text-xs hover:text-white">
          Creator Log In →
        </button>
      </p>
    </form>
  )
}

function BrandSignup() {
  const { openModal, closeModal } = useModal()
  const { signupBrand } = useAuth()
  const [form, setForm] = useState({ brandName: '', username: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setBusy(true)
    try {
      await signupBrand({ brandName: form.brandName, username: form.username, password: form.password })
      closeModal()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <p className="section-label">Brand</p>
      <h2 className="font-display text-5xl leading-none mb-1">BRAND SIGN UP</h2>
      <p className="text-white/40 text-sm mb-8">Welcome to Collabify</p>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <div className="flex flex-col gap-4 mb-2">
        <div>
          <label className="form-label">Brand Name</label>
          <input className="form-input" name="brandName" type="text" placeholder="Your brand name"
            value={form.brandName} onChange={handle} required />
        </div>
        <div>
          <label className="form-label">Brand Username</label>
          <input className="form-input" name="username" type="text" placeholder="@brandusername"
            value={form.username} onChange={handle} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Password</label>
            <input className="form-input" name="password" type="password" placeholder="••••••••"
              value={form.password} onChange={handle} required />
          </div>
          <div>
            <label className="form-label">Confirm</label>
            <input className="form-input" name="confirm" type="password" placeholder="••••••••"
              value={form.confirm} onChange={handle} required />
          </div>
        </div>
      </div>

      <Divider />
      <SocialButtons type="brand" />

      <button type="submit" disabled={busy}
        className="btn-accent w-full justify-center py-3 text-sm mt-4 disabled:opacity-50">
        {busy ? 'Creating...' : 'Create Brand Account'}
      </button>
      <p className="text-center text-xs text-white/40 mt-4">
        Already have an account?{' '}
        <button type="button" onClick={() => openModal('brand-login')} className="text-brand-red bg-transparent border-0 cursor-pointer text-xs">
          Log In
        </button>
      </p>
    </form>
  )
}

// ── Reusable sub-components ─────────────────────────────────────────────────

function Divider() {
  return (
    <div className="flex items-center gap-3 my-5 text-white/25 text-xs">
      <span className="flex-1 h-px bg-white/[0.08]" />
      or continue with
      <span className="flex-1 h-px bg-white/[0.08]" />
    </div>
  )
}

function SocialButtons({ type }) {
  const buttons =
    type === 'creator'
      ? [{ label: 'TikTok', icon: <TikTokIcon /> }]
      : [
          { label: 'Google',   icon: <GoogleIcon /> },
          { label: 'Facebook', icon: <FacebookIcon />, dark: true },
        ]

  return (
    <div className="flex gap-3">
      {buttons.map(({ label, icon, dark }) => (
        <button
          key={label}
          type="button"
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border
                      text-sm font-medium transition-all duration-200 cursor-pointer
                      ${dark
                        ? 'bg-[#1877f2] border-[#1877f2] text-white'
                        : 'bg-transparent border-white/10 text-white hover:border-white/30 hover:bg-white/5'
                      }`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  )
}

// ── SVG icon helpers ────────────────────────────────────────────────────────

function TikTokIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5
               2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01
               a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34
               6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75
               a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954
               10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669
               1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25
               h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

// ── Main Modal shell ─────────────────────────────────────────────────────────

const PANELS = {
  'creator-login':  <CreatorLogin />,
  'creator-signup': <CreatorSignup />,
  'brand-login':    <BrandLogin />,
  'brand-signup':   <BrandSignup />,
}

export default function Modal() {
  const { activeModal, closeModal } = useModal()

  useEffect(() => {
    document.body.style.overflow = activeModal ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [activeModal])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeModal])

  if (!activeModal) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center
                 bg-black/75 backdrop-blur-xl p-4"
      onClick={closeModal}
    >
      <div
        className="relative bg-[#111] border border-white/[0.08] rounded-3xl
                   p-10 w-full max-w-md font-body
                   animate-[fadeUp_0.3s_ease_both]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-5 right-6 text-white/40 hover:text-white
                     text-2xl leading-none bg-transparent border-0 cursor-pointer"
        >
          ×
        </button>

        {PANELS[activeModal]}
      </div>
    </div>
  )
}
