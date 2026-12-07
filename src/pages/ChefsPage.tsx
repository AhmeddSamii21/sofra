import FeaturedChefs from '../components/FeaturedChefs'
import { chefs } from '../data/chefs'
import type { FavoritesState } from '../types'

interface ChefsPageProps {
  favorites: FavoritesState
  onChefClick: (chefId: number) => void
  onToggleFavoriteChef: (chefId: number) => void
}

const ChefsPage = ({ favorites, onChefClick, onToggleFavoriteChef }: ChefsPageProps) => {
  const areas = Array.from(new Set(chefs.map((chef) => chef.area)))

  return (
    <section className="list-page">
      <header className="list-hero">
        <h1>الشيفات</h1>
        <p>
          {chefs.length} شيفاً من {areas.length} مناطق، كل شيف له أطباقه المميزة وقصته مع المطبخ المنزلي.
        </p>
      </header>
      <FeaturedChefs
        chefs={chefs}
        favorites={favorites}
        onChefClick={onChefClick}
        onToggleFavoriteChef={onToggleFavoriteChef}
      />
    </section>
  )
}

export default ChefsPage
