import { useModal } from '../context/ModalContext'
import useScrollReveal from '../hooks/useScrollReveal'

const CREATOR_STEPS = [
  {
    num: '01',
    title: 'Create Your Profile',
    desc: 'Link your TikTok account, showcase your content categories, and display your analytics overview to attract brands.',
  },
  {
    num: '02',
    title: 'Browse Brand Offers',
    desc: 'Discover brand partnerships filtered by niche, budget, and collaboration type. Find deals that fit your audience.',
  },
  {
    num: '03',
    title: 'Accept & Earn',
    desc: 'Close the deal through our messaging system. Publish your post and get paid securely once delivery is confirmed.',
  },
]

const BRAND_STEPS = [
  {
    num: '01',
    title: 'List Your Campaign',
    desc: 'Sign up, describe your product, define your target audience, and set your collaboration budget.',
  },
  {
    num: '02',
    title: 'Find the Right Creator',
    desc: 'Use advanced filters — followers, content category, average views — to pinpoint creators that match your brand.',
  },
  {
    num: '03',
    title: 'Book & Collaborate',
    desc: 'Send an offer, negotiate terms in-platform, and track your booked creators in your brand dashboard.',
  },
]

const FAQS = [
  {
    q: 'How does Collabify make money?',
    a: 'We take a small percentage commission on every successfully completed deal between a brand and a creator. No monthly fees — you only pay when a deal closes.',
  },
  {
    q: 'How is payment held until the post goes live?',
    a: 'Brands pay upfront when they confirm a booking. Funds are held in escrow. Once the creator submits proof (a TikTok link), the payment is automatically released minus the platform fee.',
  },
  {
    q: 'Do I need a big following to join as a creator?',
    a: 'No minimum follower count is required. Brands on Collabify look for engagement quality, not just numbers. Micro-influencers are very popular here.',
  },
  {
    q: 'What payment methods are supported?',
    a: 'We support GCash, Maya, credit/debit cards, and bank transfers via PayMongo. International brands can pay via card or Stripe.',
  },
  {
    q :`Can I use Collabify if I'm not a TikTok creator?`,
    a: 'Currently Collabify is focused on TikTok creators. Support for Instagram Reels and YouTube Shorts is on the roadmap.',
  }
]

// ── Step Card ────────────────────────────────────────────────────────────────
function StepCard({ num, title, desc }) {
  return (
    <div className="flex gap-5 p-6 bg-brand-card border border-white/[0.08] rounded-xl
                    hover:border-brand-red/30 hover:translate-x-1 transition-all duration-300 group">
      <span className="font-display text-5xl leading-none text-brand-red/25 shrink-0 group-hover:text-brand-red/50 transition-colors">
        {num}
      </span>
      <div>
        <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
        <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

// ── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a }) {
  return (
    <details className="group border-b border-white/[0.08] py-5 cursor-pointer">
      <summary className="flex justify-between items-center font-heading font-bold text-base
                          list-none select-none">
        {q}
        <span className="text-brand-red text-xl ml-4 shrink-0 group-open:rotate-45 transition-transform duration-200">
          +
        </span>
      </summary>
      <p className="text-sm text-white/50 leading-relaxed mt-3 pr-8">{a}</p>
    </details>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function HowItWorks() {
  useScrollReveal()
  const { openModal } = useModal()

  return (
    <main className="pt-24">
      {/* Hero banner */}
      <section className="relative py-20 px-6 text-center overflow-hidden border-b border-white/[0.08]">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <p className="section-label">The Process</p>
          <h1 className="font-display text-[clamp(56px,10vw,120px)] leading-none mb-6">
            HOW IT<br />WORKS
          </h1>
          <p className="section-sub max-w-md mx-auto">
            Two sides, one seamless platform. Here's exactly how Collabify connects creators and brands.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 px-6 bg-brand-mid border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Creator side */}
            <div className="reveal">
              <div className="flex items-center gap-3 mb-8">
                <span className="font-display text-xs tracking-[0.2em] text-white/40 uppercase">For Content Creators</span>
                <span className="flex-1 h-px bg-white/[0.08]" />
              </div>
              <div className="flex flex-col gap-4">
                {CREATOR_STEPS.map((s) => <StepCard key={s.num} {...s} />)}
              </div>
              <button
                onClick={() => openModal('creator-signup')}
                className="btn-accent mt-8"
              >
                Join as Creator →
              </button>
            </div>

            {/* Brand side */}
            <div className="reveal">
              <div className="flex items-center gap-3 mb-8">
                <span className="font-display text-xs tracking-[0.2em] text-white/40 uppercase">For Brands</span>
                <span className="flex-1 h-px bg-white/[0.08]" />
              </div>
              <div className="flex flex-col gap-4">
                {BRAND_STEPS.map((s) => <StepCard key={s.num} {...s} />)}
              </div>
              <button
                onClick={() => openModal('brand-signup')}
                className="btn-outline mt-8"
              >
                Register Your Brand →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Escrow flow explainer */}
      <section className="py-24 px-6 bg-brand-dark border-b border-white/[0.08]">
        <div className="max-w-4xl mx-auto reveal">
          <p className="section-label text-center">Payment & Escrow</p>
          <h2 className="section-title text-center mb-4">HOW PAYMENT<br />IS PROTECTED</h2>
          <p className="section-sub text-center max-w-md mx-auto mb-16">
            Brands pay upfront. Creators get paid after delivery. Collabify holds funds safely in between.
          </p>

          {/* Flow diagram */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <FlowStep color="amber" label="Brand Pays" sub="e.g. ₱15,000 upfront" />
            <Arrow />
            <FlowStep color="red"  label="Funds Held" sub="Escrow via PayMongo" />
            <Arrow />
            <FlowStep color="cyan" label="Post Goes Live" sub="Creator submits proof" />
            <Arrow />
            <FlowStep color="green" label="Creator Paid" sub="₱13,500 after 10% fee" />
          </div>

          <p className="text-center text-xs text-white/30 mt-8">
            Collabify takes a 10% platform commission — only on successful, completed deals.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-brand-mid">
        <div className="max-w-3xl mx-auto reveal">
          <p className="section-label">FAQ</p>
          <h2 className="section-title mb-12">COMMON<br />QUESTIONS</h2>
          {FAQS.map((faq) => <FaqItem key={faq.q} {...faq} />)}
        </div>
      </section>
    </main>
  )
}

// ── Flow step helpers ─────────────────────────────────────────────────────────
const COLOR_MAP = {
  amber: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
  red:   'border-brand-red/30 bg-brand-red/10 text-brand-red',
  cyan:  'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
  green: 'border-green-500/30 bg-green-500/10 text-green-400',
}

function FlowStep({ color, label, sub }) {
  return (
    <div className={`flex-1 text-center rounded-xl border px-5 py-5 min-w-[140px] ${COLOR_MAP[color]}`}>
      <p className="font-heading font-bold text-sm">{label}</p>
      <p className="text-xs opacity-70 mt-1">{sub}</p>
    </div>
  )
}

function Arrow() {
  return (
    <span className="text-white/25 text-2xl shrink-0 rotate-90 md:rotate-0">→</span>
  )
}
