import { useModal } from '../context/ModalContext'

export default function CreatorCard({ creator }) {
  const { openModal } = useModal()
  const { name, handle, initials, gradient, categories, followers, avgViews, engagement } = creator

  return (
    <div className="card p-5 hover:-translate-y-1 hover:border-brand-red/30
                    transition-all duration-300 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${gradient}
                         flex items-center justify-center font-display text-base shrink-0`}>
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-heading font-bold text-sm truncate">{name}</p>
          <p className="text-xs text-white/40">{handle}</p>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-1.5 flex-wrap">
        {categories.map((cat) => (
          <span key={cat} className="tag-pill">{cat}</span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex justify-between">
        <Stat label="Followers"  value={followers} />
        <Stat label="Avg. Views" value={avgViews} />
        <Stat label="Engmt."     value={engagement} />
      </div>

      {/* CTA */}
      <button
        onClick={() => openModal('brand-signup')}
        className="btn-outline w-full justify-center py-2 text-xs"
      >
        Send Offer
      </button>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-white/40 uppercase tracking-wider">{label}</p>
      <p className="font-display text-xl leading-tight">{value}</p>
    </div>
  )
}
