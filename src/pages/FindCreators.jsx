import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import CreatorCard from '../components/CreatorCard'
import { CREATORS, CATEGORIES } from '../data/creators'

export default function FindCreators() {
  useScrollReveal()

  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery,    setSearchQuery]    = useState('')
  const [sortBy,         setSortBy]         = useState('followers')

  // Filter by category and search query
  const filtered = CREATORS
    .filter((c) => {
      const matchCat = activeCategory === 'All' || c.categories.includes(activeCategory)
      const matchSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.categories.some((cat) => cat.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchCat && matchSearch
    })
    .sort((a, b) => {
      // Strip non-numeric characters and compare
      const parse = (v) => parseFloat(v.replace(/[^0-9.]/g, '')) * (v.includes('K') ? 1000 : v.includes('M') ? 1_000_000 : 1)
      if (sortBy === 'followers')   return parse(b.followers)   - parse(a.followers)
      if (sortBy === 'avgViews')    return parse(b.avgViews)    - parse(a.avgViews)
      if (sortBy === 'engagement')  return parse(b.engagement)  - parse(a.engagement)
      return 0
    })

  return (
    <main className="pt-24">
      {/* Page header */}
      <section className="relative py-20 px-6 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <p className="section-label">For Brands</p>
          <h1 className="font-display text-[clamp(52px,9vw,110px)] leading-none mb-4">
            FIND YOUR<br />
            <span className="text-brand-red">PERFECT</span> CREATOR
          </h1>
          <p className="section-sub max-w-md">
            Search, filter, and connect with Filipino TikTok creators who match your brand perfectly.
          </p>
        </div>
      </section>

      {/* Search + filter bar */}
      <section className="sticky top-16 z-30 bg-brand-dark/90 backdrop-blur-xl
                          border-b border-white/[0.08] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          {/* Search input */}
          <input
            type="text"
            placeholder="Search creators, categories…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input sm:w-64"
          />

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-input sm:w-44 cursor-pointer"
          >
            <option value="followers">Sort: Followers</option>
            <option value="avgViews">Sort: Avg. Views</option>
            <option value="engagement">Sort: Engagement</option>
          </select>

          {/* Result count */}
          <span className="text-xs text-white/40 ml-auto">
            {filtered.length} creator{filtered.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </section>

      {/* Category pills */}
      <section className="px-6 py-5 border-b border-white/[0.06] bg-brand-mid">
        <div className="max-w-6xl mx-auto flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer
                ${activeCategory === cat
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'bg-brand-card border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Creator grid */}
      <section className="py-12 px-6 bg-brand-mid">
        <div className="max-w-6xl mx-auto">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((creator) => (
                <CreatorCard key={creator.id} creator={creator} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="font-heading font-bold text-xl mb-2">No creators found</h3>
              <p className="text-white/40 text-sm">Try a different category or search term.</p>
              <button
                onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
                className="btn-ghost mt-6"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
