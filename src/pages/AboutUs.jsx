import useScrollReveal from '../hooks/useScrollReveal'
import { useModal } from '../context/ModalContext'

const TEAM = [
  {
    initials: 'KF',
    name: 'Collabify Team',
    role: 'Founders',
    gradient: 'from-brand-red to-orange-500',
    bio: 'A team of Filipino developers and marketers passionate about empowering local content creators.',
  },
]

const VALUES = [
  {
    icon: '🤝',
    title: 'Creator First',
    desc: 'Everything we build starts with the question: does this help creators earn more and stress less?',
  },
  {
    icon: '🔒',
    title: 'Trust & Safety',
    desc: 'Escrow payments, verified brands, and transparent fees mean both sides always feel protected.',
  },
  {
    icon: '🇵🇭',
    title: 'Built for Filipinos',
    desc: 'GCash, Maya, Tagalog support, local brand partnerships — designed for the Philippine market first.',
  },
  {
    icon: '📈',
    title: 'Grow Together',
    desc: 'When creators grow their income and brands grow their reach, Collabify succeeds too.',
  },
]

const MILESTONES = [
  { year: '2023', label: 'Collabify founded', desc: 'Started as a simple Google Sheet connecting creators to brands.' },
  { year: '2024', label: 'Platform launched', desc: 'Official web platform goes live with 500 creator sign-ups in the first month.' },
  { year: '2025', label: '12K+ creators', desc: 'Reached 12,000 active creators and ₱89M in deals closed on the platform.' },
  { year: '2026', label: 'Escrow payments', desc: 'Launched secure escrow payment system with PayMongo integration.' },
]

export default function AboutUs() {
  useScrollReveal()
  const { openModal } = useModal()

  return (
    <main className="pt-24">

      {/* ── Hero ── */}
      <section className="relative py-24 px-6 text-center overflow-hidden border-b border-white/[0.08]">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
        <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[600px]
                        rounded-full bg-brand-red/10 blur-[140px] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <p className="section-label">Our Story</p>
          <h1 className="font-display text-[clamp(56px,10vw,120px)] leading-none mb-6">
            BUILT BY<br />
            <span className="text-brand-red">CREATORS,</span><br />
            FOR CREATORS
          </h1>
          <p className="section-sub max-w-lg mx-auto">
            Collabify started because we saw talented Filipino TikTok creators struggling
            to find brand deals — and brands struggling to find the right voices. We built the bridge.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-24 px-6 bg-brand-mid border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center reveal">
          {/* Text */}
          <div>
            <p className="section-label">Our Mission</p>
            <h2 className="section-title">MAKING INFLUENCE<br />PAY OFF</h2>
            <p className="section-sub mb-6">
              The influencer marketing industry in the Philippines is booming — but most creators
              still find brand deals through DMs, luck, or personal connections.
            </p>
            <p className="section-sub mb-8">
              Collabify changes that. We give every creator — from 5K to 5M followers — a
              professional marketplace to discover deals, negotiate terms, and get paid fairly.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="btn-accent" onClick={() => openModal('creator-signup')}>
                Join as Creator
              </button>
              <button className="btn-ghost" onClick={() => openModal('brand-signup')}>
                Register Brand
              </button>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '12K+',  label: 'Active Creators' },
              { num: '3K+',   label: 'Brands on Platform' },
              { num: '₱89M',  label: 'Deals Closed' },
              { num: '98%',   label: 'Satisfaction Rate' },
            ].map(({ num, label }) => (
              <div key={label} className="card p-6 text-center">
                <p className="font-display text-5xl text-brand-red leading-none mb-2">{num}</p>
                <p className="text-xs text-white/50 uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 px-6 bg-brand-dark border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="section-label">What We Stand For</p>
            <h2 className="section-title">OUR VALUES</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title}
                className="card p-7 hover:border-brand-red/30 hover:-translate-y-1
                           transition-all duration-300">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 px-6 bg-brand-mid border-b border-white/[0.08]">
        <div className="max-w-3xl mx-auto reveal">
          <p className="section-label text-center">How We Got Here</p>
          <h2 className="section-title text-center mb-16">OUR JOURNEY</h2>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-white/[0.08]" />

            <div className="flex flex-col gap-10">
              {MILESTONES.map(({ year, label, desc }) => (
                <div key={year} className="flex gap-6 items-start">
                  {/* Year badge */}
                  <div className="shrink-0 w-[52px] text-right">
                    <span className="font-display text-brand-red text-lg leading-none">{year}</span>
                  </div>

                  {/* Dot */}
                  <div className="shrink-0 w-3 h-3 rounded-full bg-brand-red mt-1.5 z-10
                                  ring-4 ring-brand-mid" />

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <h3 className="font-heading font-bold text-base mb-1">{label}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6 bg-brand-dark text-center">
        <div className="max-w-2xl mx-auto reveal">
          <p className="section-label">Join the Community</p>
          <h2 className="font-display text-[clamp(48px,8vw,88px)] leading-none mb-6">
            BE PART OF<br />
            <span className="text-brand-red">THE STORY</span>
          </h2>
          <p className="section-sub mb-10 max-w-md mx-auto">
            Whether you're a creator looking for deals or a brand looking for reach —
            Collabify is where the connection happens.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="btn-accent btn-lg" onClick={() => openModal('creator-signup')}>
              Join as Creator
            </button>
            <button className="btn-outline btn-lg" onClick={() => openModal('brand-signup')}>
              List Your Brand →
            </button>
          </div>
        </div>
      </section>

    </main>
  )
}
