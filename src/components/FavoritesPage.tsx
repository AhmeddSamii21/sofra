import type { SyntheticEvent } from 'react'
import { chefs } from '../data/chefs'
import { chefImageFallback } from '../data/chefImages'
import { HeartIcon } from './icons/index'
import ChefCard from './sf/ChefCard'
import type { FavoritesState } from '../types'

interface FavoritesPageProps {
  favorites: FavoritesState
  onRemoveChef: (chefId: number) => void
  onRemoveDish: (chefId: number, dishName: string) => void
  onChefClick?: (chefId: number) => void
  onBrowse: () => void
}

const FavoritesPage = ({
  favorites,
  onRemoveChef,
  onRemoveDish,
  onChefClick,
  onBrowse,
}: FavoritesPageProps) => {
  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  const favoriteChefs = favorites.chefIds
    .map((id) => chefs.find((chef) => chef.id === id))
    .filter((chef): chef is NonNullable<typeof chef> => Boolean(chef))

  const favoriteDishes = favorites.dishes
    .map((favorite) => {
      const chef = chefs.find((candidate) => candidate.id === favorite.chefId)
      const dish = chef?.dishes.find((candidate) => candidate.name === favorite.dishName)
      return chef && dish ? { chef, dish } : null
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  const isEmpty = favoriteChefs.length === 0 && favoriteDishes.length === 0

  return (
    <section className="favorites-page">
      <h1 className="favorites-title">المفضلة</h1>

      {isEmpty ? (
        <div className="empty-state-card">
          <p>لم نجد شيئاً في المفضلة بعد، أضف الشيفات أو الأطباق التي تحبها.</p>
          <button type="button" className="empty-cta" onClick={onBrowse}>
            تصفح الأطباق
          </button>
        </div>
      ) : (
        <>
          {favoriteChefs.length > 0 && (
            <div className="favorites-section">
              <h2 className="favorites-section-title">الشيفات المفضلة</h2>
              <div className="favorites-grid sf-stagger">
                {favoriteChefs.map((chef, index) => (
                  <ChefCard
                    key={`chef-${chef.id}`}
                    chef={chef}
                    index={index}
                    isFavorite
                    onOpen={(chefId) => onChefClick?.(chefId)}
                    onToggleFavorite={onRemoveChef}
                  />
                ))}
              </div>
            </div>
          )}

          {favoriteDishes.length > 0 && (
            <div className="favorites-section">
              <h2 className="favorites-section-title">الأطباق المفضلة</h2>
              <div className="favorites-grid sf-stagger">
                {favoriteDishes.map(({ chef, dish }) => (
                  <article key={`dish-${chef.id}-${dish.name}`} className="sf-card favorite-dish-card">
                    <div className="sf-cover">
                      <img
                        className="sf-cover-photo"
                        src={dish.photo}
                        alt={dish.name}
                        loading="lazy"
                        onError={handleImageError}
                      />
                    </div>
                    <button
                      type="button"
                      className="sf-heart sf-heart-on favorite-remove-heart"
                      aria-pressed={true}
                      aria-label={`إزالة ${dish.name} من المفضلة`}
                      onClick={() => onRemoveDish(chef.id, dish.name)}
                    >
                      <HeartIcon filled />
                    </button>
                    <div className="sf-body">
                      <h3 className="sf-chef-name">{dish.name}</h3>
                      <div className="sf-meta">
                        <span>{chef.name}</span>
                      </div>
                      <div className="sf-foot">
                        <div className="sf-price">
                          <span>من </span>
                          <b className="sf-num"><bdi dir="ltr">{dish.price}</bdi></b>
                          <small> جنيه</small>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default FavoritesPage
