import { useState } from 'react'
import type { FormEvent, SyntheticEvent } from 'react'
import {
  getChefAverageRating,
  getChefReviews,
  type Chef,
  type Dish,
} from '../data/chefs'
import { chefImageFallback } from '../data/chefImages'
import DishArt from './sf/DishArt'
import { HeartIcon, StarIcon } from './icons/index'
import RatingStars from './RatingStars'
import DishModal from './DishModal'
import type { FavoritesState } from '../types'

type DishKind = 'grill' | 'stuffed' | 'sweets' | 'breakfast' | 'salad' | 'feast'

const kindForChefId = (id: number): DishKind => {
  const map: Record<number, DishKind> = { 1: 'grill', 2: 'stuffed', 3: 'sweets', 4: 'breakfast', 5: 'salad', 6: 'feast', 7: 'sweets', 8: 'grill' }
  return map[id] ?? 'feast'
}

interface ChefPageProps {
  chef: Chef
  onAddToCart: (chefId: number, dishName: string, quantity: number) => void
  favorites: FavoritesState
  onToggleFavoriteChef?: (chefId: number) => void
  onToggleFavoriteDish?: (chefId: number, dishName: string) => void
  onAddUserReview?: (chefId: number, author: string, rating: number, comment: string) => void
}

const ChefPage = ({
  chef,
  onAddToCart,
  favorites,
  onToggleFavoriteDish,
  onAddUserReview,
}: ChefPageProps) => {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)
  const [reviewAuthor, setReviewAuthor] = useState('')
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewComment, setReviewComment] = useState('')
  const [reviewError, setReviewError] = useState('')

  const reviews = getChefReviews(chef)
  const averageRating = getChefAverageRating(chef)
  const femaleChef = [1, 3, 5, 7].includes(chef.id)
  const tintIndex = (((chef.id - 1) % 6) + 6) % 6
  const chefInitial = chef.name.trim().replace(/^الشيف\s+/, '').match(/[\u0621-\u064A]/)?.[0] ?? chef.name.trim().charAt(0)
  const isFavoriteDish = (dishName: string) =>
    favorites.dishes.some((dish) => dish.chefId === chef.id && dish.dishName === dishName)

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  const handleDishClick = (dish: Dish) => {
    setSelectedDish(dish)
  }

  const handleDishFavoriteClick = (event: SyntheticEvent<HTMLButtonElement>, dishName: string) => {
    event.stopPropagation()
    onToggleFavoriteDish?.(chef.id, dishName)
  }

  const resetReviewForm = () => {
    setReviewAuthor('')
    setReviewRating(0)
    setReviewComment('')
    setReviewError('')
  }

  const handleReviewSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (reviewAuthor.trim().length < 2) {
      setReviewError('الرجاء إدخال اسم صحيح')
      return
    }
    if (reviewRating < 1) {
      setReviewError('يرجى اختيار تقييم من 1 إلى 5')
      return
    }
    if (reviewComment.trim().length < 2) {
      setReviewError('الرجاء كتابة تعليق')
      return
    }
    onAddUserReview?.(chef.id, reviewAuthor.trim(), reviewRating, reviewComment.trim())
    resetReviewForm()
  }

  const renderReviewStarsInput = () => (
    <div className="star-input" role="radiogroup" aria-label="التقييم">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-input-btn ${reviewRating >= star ? 'active' : ''}`}
          onClick={() => setReviewRating(star)}
          aria-label={`تقييم ${star}`}
        >
          <StarIcon filled={reviewRating >= star} />
        </button>
      ))}
    </div>
  )

  const renderReviewDate = (createdAt: string) => {
    const date = new Date(createdAt)
    if (Number.isNaN(date.getTime())) return ''
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  }

  return (
    <section className="chef-page">
      <div className="chef-hero">
        <div
          className="chef-cover"
          style={{ ['--cv' as string]: `var(--c${tintIndex})` }}
          role="img"
          aria-label={chef.name}
        >
          <DishArt kind={kindForChefId(chef.id)} />
          <span className="chef-cover-badge" aria-hidden="true">{chefInitial}</span>
        </div>
        <div className="chef-info">
          <h1 className="chef-name">{chef.name}</h1>
          <div className="chef-meta">
            <span>{chef.area}</span>{' '}
            <span>التقييم {averageRating.toFixed(1)}</span>{' '}
            <span><bdi dir="rtl">{chef.deliveryTime}</bdi></span>{' '}
            <span><bdi dir="rtl">ابتداءً من {chef.startingPrice} جنيه</bdi></span>
          </div>
          <p className="chef-signature">
            {femaleChef ? 'أشهر أطباقها' : 'أشهر أطباقه'}: {chef.signatureDish}
          </p>
          <p className="chef-bio">{chef.bio}</p>
        </div>
      </div>

      <div className="chef-dishes sf-stagger">
        <h2>الأطباق</h2>
                {chef.dishes.map((dish) => {
          const favorite = isFavoriteDish(dish.name)
          return (
            <div key={dish.name} className="chef-dish-card" onClick={() => handleDishClick(dish)}>
              <button
                type="button"
                className={`favorite-heart small dish-favorite-heart ${favorite ? 'active' : ''}`}
                onClick={(event) => handleDishFavoriteClick(event, dish.name)}
                aria-label={favorite ? 'إزالة الطبق من المفضلة' : 'إضافة الطبق إلى المفضلة'}
              >
                <HeartIcon filled={favorite} />
              </button>
              <img className="dish-photo" src={dish.photo} alt={dish.name} onError={handleImageError} />
              <div className="dish-info">
                <h3 className="dish-name">{dish.name}</h3>
                <p className="dish-price">{dish.price} جنيه</p>
                <p className="dish-desc">{dish.description}</p>
                <button
                  type="button"
                  className="dish-actions dish-card-add"
                  onClick={(event) => {
                    event.stopPropagation()
                    onAddToCart(chef.id, dish.name, 1)
                  }}
                >
                  أضف إلى السلة
                </button>
              </div>
            </div>
          )
        })}      </div>

      <section className="reviews-section">
        <h2>التعليقات</h2>
        <div className="reviews-summary">
          <span className="reviews-average">{averageRating.toFixed(1)}</span>{' '}
          <RatingStars rating={averageRating} />{' '}
          <span className="reviews-count">{reviews.length} تعليق</span>
        </div>
        <div className="reviews-list sf-stagger">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-card-header">
                <span className="review-author">{review.author}</span>{' '}
                <RatingStars rating={review.rating} />
              </div>
              <p className="review-comment">{review.comment}</p>
              <span className="review-date">{renderReviewDate(review.createdAt)}</span>
            </div>
          ))}
        </div>
        <form className="review-form" onSubmit={handleReviewSubmit}>
          <h3>أضف تعليقك</h3>
          <div className="form-group">
            <label className="form-label" htmlFor="reviewName">
              الاسم
            </label>
            <input
              id="reviewName"
              className="form-input"
              value={reviewAuthor}
              onChange={(e) => setReviewAuthor(e.target.value)}
              placeholder="اسمك"
            />
          </div>
          <div className="form-group">
            <span className="form-label">التقييم</span>
            {renderReviewStarsInput()}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="reviewComment">
              التعليق
            </label>
            <textarea
              id="reviewComment"
              className="form-input"
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="اكتب تعليقك"
            />
          </div>
          {reviewError && <p className="form-error">{reviewError}</p>}
          <button type="submit" className="dish-actions">
            إضافة تعليق
          </button>
        </form>
      </section>

      {selectedDish && (
        <DishModal
          chef={chef}
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToCart={onAddToCart}
          isFavorite={isFavoriteDish(selectedDish.name)}
          onToggleFavorite={() => onToggleFavoriteDish?.(chef.id, selectedDish.name)}
        />
      )}
    </section>
  )
}

export default ChefPage
