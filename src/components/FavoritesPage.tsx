import type { SyntheticEvent } from 'react'
import { chefs, getChefAverageRating } from '../data/chefs'
import { chefImages, chefImageFallback } from '../data/chefImages'
import { HeartIcon } from './icons/index'
import RatingStars from './RatingStars'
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
              <div className="favorites-list">
                {favoriteChefs.map((chef) => (
                  <div
                    key={`chef-${chef.id}`}
                    className="favorite-item"
                    style={{ cursor: onChefClick ? 'pointer' : 'default' }}
                    onClick={() => onChefClick?.(chef.id)}
                  >
                    <img
                      className="favorite-item-photo"
                      src={chefImages[chef.id] ?? chefImageFallback}
                      alt={chef.name}
                      loading="lazy"
                      onError={handleImageError}
                    />
                    <div className="favorite-item-info">
                      <p className="favorite-item-name">{chef.name}</p>
                      <p className="favorite-item-meta">{chef.area}</p>
                      <div className="favorite-item-rating">
                        <RatingStars rating={getChefAverageRating(chef)} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="favorite-remove"
                      onClick={(event) => {
                        event.stopPropagation()
                        onRemoveChef(chef.id)
                      }}
                    >
                      <HeartIcon filled />
                      إزالة
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {favoriteDishes.length > 0 && (
            <div className="favorites-section">
              <h2 className="favorites-section-title">الأطباق المفضلة</h2>
              <div className="favorites-list">
                {favoriteDishes.map(({ chef, dish }) => (
                  <div key={`dish-${chef.id}-${dish.name}`} className="favorite-item">
                    <img
                      className="favorite-item-photo"
                      src={dish.photo}
                      alt={dish.name}
                      loading="lazy"
                      onError={handleImageError}
                    />
                    <div className="favorite-item-info">
                      <p className="favorite-item-name">{dish.name}</p>
                      <p className="favorite-item-meta">{chef.name}</p>
                      <p className="favorite-item-dish">{dish.price} جنيه</p>
                    </div>
                    <button
                      type="button"
                      className="favorite-remove"
                      onClick={() => onRemoveDish(chef.id, dish.name)}
                    >
                      <HeartIcon filled />
                      إزالة
                    </button>
                  </div>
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
