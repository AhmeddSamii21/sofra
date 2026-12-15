import type { Chef } from '../data/chefs'
import type { FavoritesState } from '../types'
import ChefCard from './sf/ChefCard'

interface FeaturedChefsProps {
  chefs: Chef[]
  favorites: FavoritesState
  onChefClick?: (chefId: number) => void
  onToggleFavoriteChef?: (chefId: number) => void
}

const FeaturedChefs = ({
  chefs: chefList,
  favorites,
  onChefClick,
  onToggleFavoriteChef,
}: FeaturedChefsProps) => (
  <section className="home-featured" id="chefs">
    <h2>أشهر الشيفات</h2>
    <div className="sf-grid" aria-label="أشهر الشيفات">
      {chefList.map((chef, index) => (
        <ChefCard
          key={chef.id}
          chef={chef}
          index={index}
          isFavorite={favorites.chefIds.includes(chef.id)}
          onOpen={(chefId) => onChefClick?.(chefId)}
          onToggleFavorite={(chefId) => onToggleFavoriteChef?.(chefId)}
        />
      ))}
    </div>
  </section>
)

export default FeaturedChefs
