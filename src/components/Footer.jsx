import { Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'

export default function Footer() {
  const { openModal } = useModal()

  const links = [
    { to: '/',              label: 'Home' },
    { to: '/how-it-works',  label: 'How It Works' },
    { to: '/find-creators', label: 'Find Creators' },
    { to: '/about',         label: 'About Us' },
    { to: '/contact',       label: 'Contact' },
  ]

  return (
    <footer className="border-t border-white/[0.08] px-8 md:px-12 py-10 font-body">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center
                      justify-between gap-6 flex-wrap">

        {/* Logo */}
        <div className="font-display text-xl tracking-wide">
          Collab<span className="text-brand-red">ify</span>
          <span
            className="inline-block w-2.5 h-2.5 ml-1"
            style={{ background: '#fe2c55', clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
          />
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="text-xs text-white/40 hover:text-white transition-colors no-underline uppercase tracking-widest"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth quick links */}
        <div className="flex gap-3">
          <button
            onClick={() => openModal('creator-login')}
            className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest bg-transparent border-0 cursor-pointer"
          >
            Log In
          </button>
          <span className="text-white/20">|</span>
          <button
            onClick={() => openModal('creator-signup')}
            className="text-xs text-brand-red hover:text-white transition-colors uppercase tracking-widest bg-transparent border-0 cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Bottom row */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/[0.06]
                      flex flex-col md:flex-row justify-between gap-3 text-xs text-white/25">
        <span>© 2025 Collabify. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white/50 transition-colors no-underline">Privacy Policy</a>
          <a href="#" className="hover:text-white/50 transition-colors no-underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
