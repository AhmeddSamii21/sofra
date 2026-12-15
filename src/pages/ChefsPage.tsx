import { useMemo, useState } from 'react'
import { chefs, getChefAverageRating } from '../data/chefs'
import type { FavoritesState } from '../types'
import ChefsGrid from '../components/sf/ChefsGrid'

interface ChefsPageProps {
  favorites: FavoritesState
  onChefClick: (chefId: number) => void
  onToggleFavoriteChef: (chefId: number) => void
}

const normalizeArabic = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')

const getDeliveryMinutes = (deliveryTime: string): number => {
  const match = deliveryTime.match(/\d+/)
  return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER
}

const ChefsPage = ({ favorites, onChefClick, onToggleFavoriteChef }: ChefsPageProps) => {
  const [searchText, setSearchText] = useState('')
  const [selectedArea, setSelectedArea] = useState('الكل')
  const [sortBy, setSortBy] = useState<'rating' | 'fastest' | 'cheapest'>('rating')

  const areas = useMemo(() => ['الكل', ...Array.from(new Set(chefs.map((chef) => chef.area)))], [])

  const tickerDishes = useMemo(() => {
    const names = chefs.flatMap((chef) => chef.dishes.map((dish) => dish.name))
    return [...names, ...names]
  }, [])

  const filteredChefs = useMemo(() => {
    const q = normalizeArabic(searchText)
    const filtered = chefs.filter((chef) => {
      const matchesArea = selectedArea === 'الكل' || chef.area === selectedArea
      if (!matchesArea) return false
      if (!q) return true
      const haystack = [chef.name, chef.area, chef.signatureDish, ...chef.dishes.map((d) => d.name)]
        .map(normalizeArabic)
        .join(' ')
      return haystack.includes(q)
    })

    return filtered.sort((a, b) => {
      if (sortBy === 'fastest') return getDeliveryMinutes(a.deliveryTime) - getDeliveryMinutes(b.deliveryTime) || a.id - b.id
      if (sortBy === 'cheapest') return a.startingPrice - b.startingPrice || a.id - b.id
      return getChefAverageRating(b) - getChefAverageRating(a) || a.id - b.id
    })
  }, [searchText, selectedArea, sortBy])

  const clearFilters = () => {
    setSearchText('')
    setSelectedArea('الكل')
    setSortBy('rating')
  }

  return (
    <div className="sf-chefs-page">
      <section className="sf-hero">
        <span className="sf-orb sf-orb1" aria-hidden="true"></span>
        <span className="sf-orb sf-orb2" aria-hidden="true"></span>
        <span className="sf-orb sf-orb3" aria-hidden="true"></span>
        <span className="sf-chip">
          <i aria-hidden="true"></i>
          <span className="sf-num">{chefs.length}</span> شيفات بيطبخوا دلوقتي
        </span>
        <h1 className="sf-hero-title">مين هيطبخلك <em>النهارده؟</em></h1>
        <p className="sf-hero-sub">أكل بيت حقيقي من شيفات في منطقتك، بيوصلك سخن لحد الباب.</p>

        <label className={`sf-search ${searchText ? 'sf-search-has' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            placeholder="دوّر على شيف أو طبق أو منطقة"
            autoComplete="off"
            aria-label="ابحث عن شيف أو طبق"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            type="button"
            className="sf-search-clear"
            aria-label="مسح البحث"
            onClick={() => setSearchText('')}
            tabIndex={searchText ? 0 : -1}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </label>
      </section>

      <div className="sf-ticker" aria-hidden="true">
        <div className="sf-ticker-track">
          {tickerDishes.map((name, i) => (
            <span key={`${name}-${i}`}>{name}</span>
          ))}
        </div>
      </div>

      <section className="sf-bar" aria-label="الفلاتر">
        <div className="sf-areas" role="group" aria-label="المنطقة">
          {areas.map((area) => (
            <button
              key={area}
              type="button"
              className="sf-area"
              aria-pressed={selectedArea === area}
              onClick={() => setSelectedArea(area)}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="sf-sortrow">
          <div className="sf-seg" role="group" aria-label="الترتيب">
            <button type="button" aria-pressed={sortBy === 'rating'} onClick={() => setSortBy('rating')}>الأعلى تقييماً</button>
            <button type="button" aria-pressed={sortBy === 'fastest'} onClick={() => setSortBy('fastest')}>الأسرع</button>
            <button type="button" aria-pressed={sortBy === 'cheapest'} onClick={() => setSortBy('cheapest')}>الأوفر</button>
          </div>
          <p className="sf-count" aria-live="polite"><b className="sf-num">{filteredChefs.length}</b> شيف</p>
        </div>
      </section>

      <ChefsGrid
        chefs={filteredChefs}
        favorites={favorites}
        onChefClick={onChefClick}
        onToggleFavoriteChef={onToggleFavoriteChef}
        onClearFilters={clearFilters}
      />
    </div>
  )
}

export default ChefsPage
