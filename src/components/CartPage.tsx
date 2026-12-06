import { chefs } from '../data/chefs'
import type { CartItem } from '../types'

interface CartPageProps {
  items: CartItem[]
  onUpdateQuantity: (chefId: number, dishName: string, quantity: number) => void
  onRemove: (chefId: number, dishName: string) => void
  onCheckout: () => void
}

const DELIVERY_FEE = 20

const CartPage = ({ items, onUpdateQuantity, onRemove, onCheckout }: CartPageProps) => {
  if (items.length === 0) {
    return (
      <section className="cart-page">
        <h2 className="cart-title">سلة التسوق</h2>
        <div className="cart-empty">سلة التسوق فارغة</div>
      </section>
    )
  }

  const subtotal = items.reduce((sum, item) => {
    const chef = chefs.find((c) => c.id === item.chefId)
    const dish = chef?.dishes.find((d) => d.name === item.dishName)
    return sum + (dish?.price ?? 0) * item.quantity
  }, 0)

  const deliveryFee = DELIVERY_FEE
  const total = subtotal + deliveryFee

  return (
    <section className="cart-page">
      <h2 className="cart-title">سلة التسوق</h2>
      <div className="cart-items">
        {items.map((item) => {
          const chef = chefs.find((c) => c.id === item.chefId)
          const dish = chef?.dishes.find((d) => d.name === item.dishName)
          const price = dish?.price ?? 0
          const lineTotal = price * item.quantity
          return (
            <div key={`${item.chefId}-${item.dishName}`} className="cart-item">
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
        <p className="cart-subtotal">المجموع الفرعي: {subtotal} جنيه</p>
        <p className="cart-fee">رسوم التوصيل: {deliveryFee} جنيه</p>
        <p className="cart-total">الإجمالي: {total} جنيه</p>
        <button type="button" className="cart-actions" onClick={onCheckout}>
          إتمام الشراء
        </button>
      </aside>
    </section>
  )
}

export default CartPage
