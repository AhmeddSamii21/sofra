import { useEffect, useState } from 'react'
import type { SyntheticEvent } from 'react'
import type { Chef, Dish } from '../data/chefs'
import { HeartIcon } from './icons/index'

interface DishModalProps {
  chef: Chef
  dish: Dish
  onClose: () => void
  onAddToCart: (chefId: number, dishName: string, quantity: number) => void
  isFavorite?: boolean
  onToggleFavorite?: (chefId: number, dishName: string) => void
}

type DishWithIngredients = Dish & { ingredients?: string[] }

const DishModal = ({
  chef,
  dish,
  onClose,
  onAddToCart,
  isFavorite = false,
  onToggleFavorite,
}: DishModalProps) => {
  const [quantity, setQuantity] = useState(1)
  const ingredients: string[] = (dish as DishWithIngredients).ingredients ?? []
  const total = dish.price * quantity

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleOverlayClick = (e: SyntheticEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1))
  }

  const increaseQuantity = () => {
    setQuantity((current) => current + 1)
  }

  const handleAddToCart = () => {
    onAddToCart(chef.id, dish.name, quantity)
    onClose()
  }

  return (
    <div className="dish-modal-overlay" onClick={handleOverlayClick}>
      <div className="dish-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dish-modal-close" onClick={onClose} aria-label="إغلاق">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <div className="dish-modal-content">
          <img className="dish-photo" src={dish.photo} alt={dish.name} />
          <div className="dish-info">
            <h3 className="dish-name">{dish.name}</h3>
            <p className="dish-price">{dish.price} جنيه</p>
            <p className="dish-desc">{dish.description}</p>
            <ul className="dish-ingredients">
              {ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
            <div className="dish-qty">
              <button type="button" className="dish-qty-btn" onClick={decreaseQuantity} aria-label="تقليل">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="dish-qty-value">{quantity}</span>
              <button type="button" className="dish-qty-btn" onClick={increaseQuantity} aria-label="زيادة">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
            <p className="dish-total">{total} جنيه</p>
            {onToggleFavorite && (
              <button
                type="button"
                className={`dish-favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(chef.id, dish.name)}
              >
                <HeartIcon filled={isFavorite} />
                <span>{isFavorite ? 'إزالته من المفضلة' : 'إضافته للمفضلة'}</span>
              </button>
            )}
            <button type="button" className="dish-actions" onClick={handleAddToCart}>
              أضف للسلة
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DishModal
