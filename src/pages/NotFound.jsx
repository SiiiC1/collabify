import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      {/* Ambient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[500px] h-[500px] rounded-full bg-brand-red/10 blur-[140px] pointer-events-none" />

      <div className="relative">
        <p className="font-display text-[180px] leading-none text-white/[0.04] select-none">
          404
        </p>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <p className="section-label">Page Not Found</p>
          <h1 className="font-display text-6xl leading-none">
            LOST IN THE<br />
            <span className="text-brand-red">FEED?</span>
          </h1>
          <p className="text-white/40 text-sm mt-2 max-w-xs leading-relaxed">
            The page you're looking for doesn't exist. Maybe it was taken down, or the link is wrong.
          </p>
          <div className="flex gap-4 mt-4 flex-wrap justify-center">
            <Link to="/" className="btn-accent">Back to Home</Link>
            <Link to="/find-creators" className="btn-ghost">Browse Creators</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
