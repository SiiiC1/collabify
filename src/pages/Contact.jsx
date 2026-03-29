import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const CONTACT_ITEMS = [
  {
    icon: '📧',
    label: 'Email Us',
    value: 'hello@collabify.ph',
    sub: 'We reply within 24 hours',
  },
  {
    icon: '💬',
    label: 'TikTok',
    value: '@Collabify',
    sub: 'Follow for updates & tips',
  },
  {
    icon: '📍',
    label: 'Based In',
    value: 'Bulacan, Philippines',
    sub: 'Serving creators nationwide',
  },
]

const TOPICS = [
  'General Inquiry',
  'Creator Support',
  'Brand Partnership',
  'Payment Issue',
  'Report a Bug',
  'Press / Media',
]

export default function Contact() {
  useScrollReveal()

  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire up to a real backend (e.g. Supabase Edge Function or Resend API)
    console.log('Form submitted:', form)
    setSent(true)
  }

  return (
    <main className="pt-24">

      {/* ── Header ── */}
      <section className="relative py-20 px-6 text-center border-b border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
        <div className="relative max-w-2xl mx-auto">
          <p className="section-label">Get In Touch</p>
          <h1 className="font-display text-[clamp(56px,10vw,120px)] leading-none mb-4">
            LET'S<br />
            <span className="text-brand-red">TALK</span>
          </h1>
          <p className="section-sub max-w-sm mx-auto">
            Have a question, a partnership idea, or just want to say hi?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-24 px-6 bg-brand-mid">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* ── Contact info ── */}
          <div className="reveal">
            <p className="section-label">Reach Us</p>
            <h2 className="section-title mb-10">CONTACT<br />INFO</h2>

            <div className="flex flex-col gap-4 mb-12">
              {CONTACT_ITEMS.map(({ icon, label, value, sub }) => (
                <div key={label}
                  className="flex items-center gap-5 p-5 card
                             hover:border-brand-red/30 transition-all duration-300">
                  <span className="text-3xl shrink-0">{icon}</span>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-0.5">{label}</p>
                    <p className="font-heading font-bold text-sm">{value}</p>
                    <p className="text-xs text-white/40 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ reminder */}
            <div className="card p-6 border-brand-red/20 bg-brand-red/5">
              <p className="font-heading font-bold text-sm mb-1">Looking for quick answers?</p>
              <p className="text-xs text-white/50 mb-3">
                Check out our How It Works page — it covers the most common questions about
                payments, escrow, and getting started.
              </p>
              <a href="/how-it-works"
                className="text-xs text-brand-red hover:text-white transition-colors no-underline font-medium">
                View FAQ →
              </a>
            </div>
          </div>

          {/* ── Contact form ── */}
          <div className="reveal">
            {sent ? (
              <SuccessState />
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5">
                <h3 className="font-heading font-bold text-xl mb-2">Send a Message</h3>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Your Name</label>
                    <input
                      name="name"
                      type="text"
                      placeholder="Juan Dela Cruz"
                      value={form.name}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">Email Address</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="juan@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                {/* Topic */}
                <div>
                  <label className="form-label">Topic</label>
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="form-input cursor-pointer"
                    required
                  >
                    <option value="" disabled>Select a topic…</option>
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us what's on your mind…"
                    value={form.message}
                    onChange={handleChange}
                    className="form-input resize-none"
                    required
                  />
                </div>

                <button type="submit" className="btn-accent py-3 justify-center text-sm">
                  Send Message →
                </button>

                <p className="text-xs text-white/25 text-center">
                  We typically respond within 24 hours on business days.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  )
}

function SuccessState() {
  return (
    <div className="card p-12 text-center flex flex-col items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30
                      flex items-center justify-center text-3xl">
        ✅
      </div>
      <h3 className="font-heading font-bold text-xl">Message Sent!</h3>
      <p className="text-sm text-white/50 max-w-xs leading-relaxed">
        Thanks for reaching out. We'll get back to you within 24 hours.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="btn-ghost mt-2"
      >
        Send Another
      </button>
    </div>
  )
}
