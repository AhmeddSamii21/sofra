import { useState } from 'react'
import type { FormEvent, SyntheticEvent } from 'react'
import { chefs } from '../data/chefs'
import { chefImageFallback } from '../data/chefImages'
import { calculatePricing } from '../utils/pricing'
import type { CartItem } from '../types'

interface CartPageProps {
  items: CartItem[]
  onUpdateQuantity: (chefId: number, dishName: string, quantity: number) => void
  onRemove: (chefId: number, dishName: string) => void
  onCheckout: () => void
  promoCode: string | null
  onApplyPromo: (code: string) => string | null
  onClearPromo: () => void
  onBrowse: () => void
}

const CartPage = ({
  items,
  onUpdateQuantity,
  onRemove,
  onCheckout,
  promoCode,
  onApplyPromo,
  onClearPromo,
  onBrowse,
}: CartPageProps) => {
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <h2 className="cart-title">سلة التسوق</h2>
        <div className="empty-state-card">
          <p>سلة التسوق فارغة، ابدأ باختيار أطباقك المفضلة.</p>
          <button type="button" className="empty-cta" onClick={onBrowse}>
            تصفح الأطباق
          </button>
        </div>
      </section>
    )
  }

  const subtotal = items.reduce((sum, item) => {
    const chef = chefs.find((c) => c.id === item.chefId)
    const dish = chef?.dishes.find((d) => d.name === item.dishName)
    return sum + (dish?.price ?? 0) * item.quantity
  }, 0)

  const pricing = calculatePricing(subtotal, promoCode)

  const handleApplyPromo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const error = onApplyPromo(promoInput)
    if (error) {
      setPromoError(error)
      return
    }
    setPromoError('')
    setPromoInput('')
  }

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  return (
    <section className="cart-page">
      <h2 className="cart-title">سلة التسوق</h2>
      <form className="promo-box" onSubmit={handleApplyPromo}>
        <input
          type="text"
          className="promo-input"
          value={promoInput}
          onChange={(e) => setPromoInput(e.target.value)}
          placeholder="أدخل كود الخصم"
          aria-label="كود الخصم"
        />
        <button type="submit" className="promo-btn">
          تطبيق
        </button>
      </form>
      {promoError && <p className="promo-error">{promoError}</p>}
      {promoCode && (
        <p className="promo-applied">
          تم تطبيق الكود {promoCode}{' '}
          <button type="button" className="promo-clear" onClick={onClearPromo}>
            إزالة الكود
          </button>
        </p>
      )}
      <div className="cart-items sf-stagger">
        {items.map((item) => {
          const chef = chefs.find((c) => c.id === item.chefId)
          const dish = chef?.dishes.find((d) => d.name === item.dishName)
          const price = dish?.price ?? 0
          const lineTotal = price * item.quantity
          return (
            <div key={`${item.chefId}-${item.dishName}`} className="cart-item">
              <img
                className="cart-item-photo"
                src={dish?.photo ?? chefImageFallback}
                alt={item.dishName}
                onError={handleImageError}
              />
              <div className="cart-item-info">
                <p className="cart-item-name">{item.dishName}</p>
                <p className="cart-item-chef">{chef?.name ?? ''}</p>
                <p className="cart-item-price">{price} جنيه</p>
              </div>
              <div className="cart-item-qty">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.chefId, item.dishName, Math.max(1, item.quantity - 1))}
                  aria-label="تقليل"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.chefId, item.dishName, item.quantity + 1)}
                  aria-label="زيادة"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
              <p className="cart-item-line">{lineTotal} جنيه</p>
              <button type="button" className="cart-item-remove" onClick={() => onRemove(item.chefId, item.dishName)}>
                إزالة
              </button>
            </div>
          )
        })}
      </div>
      <aside className="cart-summary">
        <p className="cart-subtotal"><span>المجموع الفرعي:</span><span>{pricing.subtotal} جنيه</span></p>
        {pricing.discount > 0 && (
          <p className="cart-discount"><span>خصم الكود {promoCode}:</span><span>-{pricing.discount} جنيه</span></p>
        )}
        <p className="cart-fee"><span>رسوم التوصيل:</span><span>{pricing.deliveryFee} جنيه</span></p>
        <p className="cart-total"><span>الإجمالي:</span><span>{pricing.total} جنيه</span></p>
        <button type="button" className="cart-actions" onClick={onCheckout}>
          إتمام الشراء
        </button>
      </aside>
    </section>
  )
}

export default CartPage
