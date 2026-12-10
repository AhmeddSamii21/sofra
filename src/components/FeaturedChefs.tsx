import type { SyntheticEvent } from 'react'
import { getChefAverageRating, type Chef } from '../data/chefs'
import { chefImages, chefImageFallback } from '../data/chefImages'
import { ClockIcon, HeartIcon, PinIcon, StarIcon } from './icons/index'
import RatingStars from './RatingStars'
import type { FavoritesState } from '../types'

interface FeaturedChefsProps {
  chefs: Chef[]
  favorites: FavoritesState
  onChefClick?: (chefId: number) => void
  onToggleFavoriteChef?: (chefId: number) => void
  onToggleFavoriteDish?: (chefId: number, dishName: string) => void
}

const FeaturedChefs = ({
  chefs: chefList,
  favorites,
  onChefClick,
  onToggleFavoriteChef,
}: FeaturedChefsProps) => {
  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  const isFavoriteChef = (chefId: number) => favorites.chefIds.includes(chefId)

  const handleFavoriteClick = (event: SyntheticEvent<HTMLButtonElement>, chefId: number) => {
    event.stopPropagation()
    onToggleFavoriteChef?.(chefId)
  }

  return (
    <section className="featured-chefs" id="chefs">
      <div className="featured-container">
        <h2>أشهر الشيفات</h2>
        <div className="chefs-grid">
          {chefList.map((chef, index) => {
            const isFavorite = isFavoriteChef(chef.id)
            return (
              <div
                key={chef.id}
                className="chef-card"
                style={{ cursor: 'pointer', animationDelay: `${index * 0.06}s` }}
                onClick={() => onChefClick?.(chef.id)}
              >
                <button
                  type="button"
                  className={`favorite-heart ${isFavorite ? 'active' : ''}`}
                  onClick={(event) => handleFavoriteClick(event, chef.id)}
                  aria-label={isFavorite ? 'إزالة الشيف من المفضلة' : 'إضافة الشيف للمفضلة'}
                >
                  <HeartIcon filled={isFavorite} />
                </button>
                <div className="chef-image">
                  {chefImages[chef.id] ? (
                    <img
                      src={chefImages[chef.id]}
                      alt={chef.name}
                      loading="lazy"
                      onError={handleImageError}
                    />
                  ) : (
                    <div className="chef-image-fallback">{chef.name.charAt(0)}</div>
                  )}
                </div>
                <div className="chef-info">
                  <h3 className="chef-name">{chef.name}</h3>
                  <p className="chef-area">
                    <PinIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
                    <span>{chef.area}</span>
                  </p>
                  <div className="chef-rating">
                    <RatingStars rating={getChefAverageRating(chef)} />
                  </div>
                  <p className="chef-delivery">
                    <ClockIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
                    <span>{chef.deliveryTime}</span>
                  </p>
                  <p className="chef-price">
                    من {chef.startingPrice} جنيه
                  </p>
                  <p className="chef-signature">
                    <StarIcon filled={true} style={{ width: 16, height: 16, flexShrink: 0, color: 'var(--brand)' }} />
                    <span>طبق مميز: {chef.signatureDish}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedChefs