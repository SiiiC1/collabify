import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import { useAuth } from '../context/AuthContext'

// TikTok-style play triangle used in the logo
function PlayIcon() {
  return (
    <span
      className="inline-block w-3 h-3 ml-1"
      style={{
        background: '#fe2c55',
        clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
      }}
    />
  )
}

export default function Navbar() {
  const { openModal } = useModal()
  const { user, logout } = useAuth()
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)

  // Add shadow / blur once user scrolls past 20px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { to: '/',              label: 'Home' },
    { to: '/how-it-works',  label: 'How It Works' },
    { to: '/find-creators', label: 'Find Creators' },
    { to: '/about',         label: 'About Us' },
    { to: '/contact',       label: 'Contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
        px-8 h-16 transition-all duration-300 font-body
        ${scrolled
          ? 'bg-brand-dark/90 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
        }`}
    >
      {/* ── Logo ── */}
      <Link to="/" className="flex items-center font-display text-2xl tracking-wide no-underline text-white">
        Collab<span className="text-brand-red">ify</span>
        <PlayIcon />
      </Link>

      {/* ── Desktop nav links ── */}
      <ul className="hidden md:flex gap-8 list-none m-0 p-0">
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-xs font-medium uppercase tracking-widest no-underline transition-colors duration-200
                 ${isActive ? 'text-white' : 'text-white/45 hover:text-white'}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* ── Desktop CTA buttons ── */}
      <div className="hidden md:flex gap-3 items-center">
        {user ? (
          <>
            <span className="text-xs text-white/50">
              {user.fullName || user.brandName || user.username}
            </span>
            <button className="btn-ghost" onClick={logout}>
              Log Out
            </button>
          </>
        ) : (
          <>
            <button className="btn-ghost" onClick={() => openModal('creator-login')}>
              Log In
            </button>
            <button className="btn-primary" onClick={() => openModal('creator-signup')}>
              Get Started
            </button>
          </>
        )}
      </div>

      {/* ── Mobile hamburger ── */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-0"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-brand-dark/95 backdrop-blur-xl
                        border-b border-white/[0.08] p-6 flex flex-col gap-4 md:hidden">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium uppercase tracking-widest no-underline
                 ${isActive ? 'text-white' : 'text-white/50'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="flex gap-3 pt-2 border-t border-white/[0.08]">
            {user ? (
              <button className="btn-ghost flex-1 justify-center" onClick={() => { logout(); setMenuOpen(false) }}>
                Log Out ({user.fullName || user.brandName || user.username})
              </button>
            ) : (
              <>
                <button className="btn-ghost flex-1 justify-center" onClick={() => { openModal('creator-login'); setMenuOpen(false) }}>
                  Log In
                </button>
                <button className="btn-primary flex-1 justify-center" onClick={() => { openModal('creator-signup'); setMenuOpen(false) }}>
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
