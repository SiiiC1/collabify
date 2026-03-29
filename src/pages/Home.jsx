import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import useScrollReveal from '../hooks/useScrollReveal'
import CreatorCard from '../components/CreatorCard'
import { CREATORS } from '../data/creators'

// ── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  const { openModal } = useModal()

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center
                        overflow-hidden px-6 pt-24 pb-20 text-center">
      {/* Ambient blobs */}
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px]
                      rounded-full bg-brand-red/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-150px] w-[500px] h-[500px]
                      rounded-full bg-brand-cyan/10 blur-[120px] pointer-events-none" />

      {/* Ring light decoration */}
      <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-52 h-52
                      rounded-full border-[24px] border-white/[0.05] animate-pulse-slow
                      shadow-[inset_0_0_60px_rgba(37,244,238,0.06)] hidden lg:block" />

      {/* Eyebrow */}
      <p className="section-label animate-fade-up">
        🇵🇭 The Filipino Influencer Marketplace
      </p>

      {/* Title */}
      <h1 className="font-display text-[clamp(72px,12vw,148px)] leading-none
                     animate-[fadeUp_0.8s_ease_0.1s_both]">
        FIND<br />
        BRAND{' '}
        <em className="not-italic"
          style={{ WebkitTextStroke: '1.5px rgba(245,245,240,0.3)', color: 'transparent' }}>
          DEALS
        </em>
        <br />
        <span className="text-brand-red">IN AN INSTANT</span>
      </h1>

      {/* Sub */}
      <p className="max-w-md text-white/50 text-base leading-relaxed mt-7 mb-10
                    animate-[fadeUp_0.8s_ease_0.2s_both]">
        Collabify connects TikTok creators with brands ready to collaborate.
        Grow your income. Build your portfolio. Close deals faster.
      </p>

      {/* CTAs */}
      <div className="flex gap-4 flex-wrap justify-center animate-[fadeUp_0.8s_ease_0.3s_both]">
        <button className="btn-accent btn-lg" onClick={() => openModal('creator-signup')}>
          Join as Creator
        </button>
        <button className="btn-outline btn-lg" onClick={() => openModal('brand-signup')}>
          I'm a Brand →
        </button>
      </div>

      {/* Stats bar */}
      <div className="flex items-center gap-8 mt-16 flex-wrap justify-center
                      animate-[fadeUp_0.8s_ease_0.5s_both]">
        <StatBadge number="12K+" label="Creators" />
        <Divider />
        <StatBadge number="3K+"  label="Brands" />
        <Divider />
        <StatBadge number="₱89M" label="Deals Closed" />
        <Divider />
        <StatBadge number="98%"  label="Satisfaction" />
      </div>
    </section>
  )
}

function StatBadge({ number, label }) {
  const digits = number.replace(/[^0-9]/g, '')
  const suffix = number.replace(/[0-9]/g, '')

  return (
    <div className="text-center">
      <p className="font-display text-3xl leading-none">
        {suffix.startsWith('₱') && <span className="text-brand-red">₱</span>}
        {digits}
        <span className="text-brand-red">{suffix.replace('₱', '')}</span>
      </p>
      <p className="text-[11px] uppercase tracking-widest text-white/40 mt-0.5">{label}</p>
    </div>
  )
}

function Divider() {
  return <span className="w-px h-9 bg-white/[0.08]" />
}

// ── Role Cards Section ────────────────────────────────────────────────────────
function RoleSection() {
  const { openModal } = useModal()

  return (
    <section className="bg-brand-dark py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="section-label">Who Are You?</p>
          <h2 className="section-title">TWO SIDES,<br />ONE PLATFORM</h2>
          <p className="section-sub max-w-sm mx-auto">
            Whether you're creating content or promoting products, we've got you covered.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal">
          <RoleCard
            tag="📱 For Creators"
            title="CONTENT CREATOR"
            desc="TikTok creators ready to monetize their influence and land brand deals."
            onClick={() => openModal('creator-login')}
            accent="cyan"
          />
          <RoleCard
            tag="🏢 For Brands"
            title="BRANDS"
            desc="Businesses looking to partner with the right creators to amplify their products."
            onClick={() => openModal('brand-signup')}
            accent="red"
          />
        </div>
      </div>
    </section>
  )
}

function RoleCard({ tag, title, desc, onClick, accent }) {
  const border = accent === 'red' ? 'border-brand-red/30 text-brand-red bg-brand-red/10' : 'border-brand-cyan/30 text-brand-cyan bg-brand-cyan/10'

  return (
    <div
      onClick={onClick}
      className="relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer border border-white/[0.08]
                 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-all duration-300
                 bg-brand-mid group"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Arrow */}
      <div className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 border border-white/15
                      flex items-center justify-center text-sm
                      group-hover:bg-brand-red group-hover:rotate-45 transition-all duration-300">
        ↗
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px]
                          font-medium border tracking-wider mb-3 ${border}`}>
          {tag}
        </span>
        <h3 className="font-display text-4xl leading-none mb-2">{title}</h3>
        <p className="text-sm text-white/70 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

// ── Features Section ─────────────────────────────────────────────────────────
const FEATURES = [
  { icon: '📊', title: 'Analytics Overview',        desc: 'Real-time metrics on views, likes, comments, shares and follower growth — synced from TikTok.' },
  { icon: '💬', title: 'In-Platform Messaging',     desc: 'Negotiate, ask questions, and close deals without ever leaving Collabify.' },
  { icon: '🔍', title: 'Advanced Creator Search',   desc: 'Filter by followers, content category, average views, and engagement rate.' },
  { icon: '📅', title: 'Earnings & Booking Tracker',desc: 'Track every collaboration, booking date, and payment status from a clean dashboard.' },
  { icon: '🔔', title: 'Smart Notifications',       desc: 'Instant alerts when a brand sends an offer, accepts a deal, or releases payment.' },
  { icon: '💰', title: 'Secure Payments',           desc: 'Collabify holds payment in escrow. A small fee is taken only on successful deals.' },
]

function FeaturesSection() {
  return (
    <section className="bg-brand-mid border-t border-b border-white/[0.08] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 reveal">
          <div>
            <p className="section-label">Everything You Need</p>
            <h2 className="section-title">BUILT FOR<br />CREATORS &amp; BRANDS</h2>
          </div>
          <p className="section-sub max-w-xs">
            All the tools to discover, connect, and close deals — in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] reveal">
          {FEATURES.map((f) => (
            <FeatureItem key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ icon, title, desc }) {
  return (
    <div className="group relative bg-brand-card hover:bg-[#1e1e1e] p-10 transition-colors duration-300 overflow-hidden">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5
                      bg-gradient-to-r from-brand-red to-brand-cyan
                      scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
      <span className="text-3xl mb-5 block">{icon}</span>
      <h3 className="font-heading font-bold text-lg mb-2.5">{title}</h3>
      <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
    </div>
  )
}

// ── Creator Preview Section ───────────────────────────────────────────────────
function CreatorsPreview() {
  const { openModal } = useModal()

  return (
    <section className="bg-brand-dark border-t border-white/[0.08] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 reveal">
          <div>
            <p className="section-label">For Brands</p>
            <h2 className="section-title">FIND YOUR<br />PERFECT CREATOR</h2>
          </div>
          <Link to="/find-creators" className="btn-accent">Browse All Creators →</Link>
        </div>

        {/* Show first 4 creators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
          {CREATORS.slice(0, 4).map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA Section ──────────────────────────────────────────────────────────────
function CTASection() {
  const { openModal } = useModal()

  return (
    <section className="bg-brand-mid border-t border-white/[0.08] py-28 px-6 text-center">
      <div className="max-w-3xl mx-auto reveal">
        <p className="section-label">Get Started Today</p>
        <h2 className="font-display text-[clamp(52px,8vw,96px)] leading-none mb-6">
          PROMOTE YOUR<br />
          PRODUCTS <span className="text-brand-red">AT EASE</span>
        </h2>
        <p className="section-sub mb-12 max-w-md mx-auto">
          Join thousands of Filipino creators and brands already growing their revenue on Collabify.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="btn-accent btn-lg" onClick={() => openModal('creator-signup')}>
            Join as Creator — Free
          </button>
          <button className="btn-outline btn-lg" onClick={() => openModal('brand-signup')}>
            List Your Brand →
          </button>
        </div>
      </div>
    </section>
  )
}

// ── Page export ──────────────────────────────────────────────────────────────
export default function Home() {
  useScrollReveal()

  return (
    <main>
      <Hero />
      <RoleSection />
      <FeaturesSection />
      <CreatorsPreview />
      <CTASection />
    </main>
  )
}
