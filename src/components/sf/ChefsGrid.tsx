import type { Chef } from '../../data/chefs'
import type { FavoritesState } from '../../types'
import ChefCard from './ChefCard'

interface ChefsGridProps {
  chefs: Chef[]
  favorites: FavoritesState
  onChefClick: (chefId: number) => void
  onToggleFavoriteChef: (chefId: number) => void
  onClearFilters: () => void
}

const ChefsGrid = ({ chefs, favorites, onChefClick, onToggleFavoriteChef, onClearFilters }: ChefsGridProps) => {
  if (chefs.length === 0) {
    return (
      <div className="sf-empty">
        <svg viewBox="0 0 120 90" aria-hidden="true" className="sf-empty-art">
          <ellipse cx="60" cy="80" rx="40" ry="6" fill="#0000001a" />
          <circle cx="60" cy="46" r="36" fill="var(--soft)" />
          <circle cx="60" cy="46" r="26" fill="var(--surface)" />
          <path d="M48 52q12-10 24 0" stroke="var(--mute)" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="51" cy="40" r="3" fill="var(--mute)" />
          <circle cx="69" cy="40" r="3" fill="var(--mute)" />
        </svg>
        <h3>مفيش شيف بالاسم ده</h3>
        <p>جرّب كلمة تانية أو اختار «الكل» من المناطق.</p>
        <button type="button" className="sf-btn" onClick={onClearFilters}>امسح الفلاتر</button>
      </div>
    )
  }

  return (
    <div className="sf-grid" aria-label="قائمة الشيفات">
      {chefs.map((chef, index) => (
        <ChefCard
          key={chef.id}
          chef={chef}
          index={index}
          isFavorite={favorites.chefIds.includes(chef.id)}
          onOpen={onChefClick}
          onToggleFavorite={onToggleFavoriteChef}
        />
      ))}
    </div>
  )
}

export default ChefsGrid
