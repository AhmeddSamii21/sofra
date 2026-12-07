import { useState } from 'react'
import type { FormEvent } from 'react'
import { chefs } from '../data/chefs'
import { calculatePricing } from '../utils/pricing'
import type { CartItem, Order, OrderItem } from '../types'

interface CheckoutPageProps {
  items: CartItem[]
  nextOrderNumber: number
  onPlaceOrder: (order: Order) => void
  onBack: () => void
  onBrowse: () => void
  promoCode: string | null
}

const PHONE_REGEX = /^01\d{9}$/

const CheckoutPage = ({
  items,
  nextOrderNumber,
  onPlaceOrder,
  onBack,
  onBrowse,
  promoCode,
}: CheckoutPageProps) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [area, setArea] = useState('')
  const [deliveryDay, setDeliveryDay] = useState('اليوم')
  const [deliveryTime, setDeliveryTime] = useState('2:00 مساءً')
  const [error, setError] = useState('')
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)

  const deliverySlot = `${deliveryDay} - ${deliveryTime}`

  const subtotal = items.reduce((sum, item) => {
    const chef = chefs.find((c) => c.id === item.chefId)
    const dish = chef?.dishes.find((d) => d.name === item.dishName)
    return sum + (dish?.price ?? 0) * item.quantity
  }, 0)

  const pricing = calculatePricing(subtotal, promoCode)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (items.length === 0) {
      setError('سلة التسوق فارغة، أضف طبقاً أولاً')
      return
    }
    if (!name.trim()) {
      setError('الرجاء إدخال الاسم')
      return
    }
    if (!PHONE_REGEX.test(phone)) {
      setError('رقم الهاتف غير صحيح')
      return
    }
    if (!address.trim()) {
      setError('الرجاء إدخال العنوان')
      return
    }
    if (!area.trim()) {
      setError('الرجاء إدخال المنطقة')
      return
    }
    if (!deliveryTime) {
      setError('الرجاء اختيار وقت التوصيل')
      return
    }
    const order: Order = {
      id: `order-${Date.now()}`,
      number: `SF-${nextOrderNumber}`,
      items: items.map((item) => {
        const chef = chefs.find((c) => c.id === item.chefId)
        const dish = chef?.dishes.find((d) => d.name === item.dishName)
        const orderItem: OrderItem = {
          chefId: item.chefId,
          dishName: item.dishName,
          price: dish?.price ?? 0,
          quantity: item.quantity,
        }
        return orderItem
      }),
      customerName: name.trim(),
      phone,
      address: address.trim(),
      area: area.trim(),
      deliverySlot,
      status: 'قيد التحضير',
      createdAt: new Date().toISOString(),
      total: pricing.total,
      discount: pricing.discount,
    }
    onPlaceOrder(order)
    setPlacedOrder(order)
  }

  if (placedOrder) {
    return (
      <section className="checkout-page">
        <div className="order-confirm">
          <h2>تم استلام طلبك</h2>
          <p>رقم طلبك هو {placedOrder.number}</p>
          <p className="order-confirm-total">الإجمالي: {placedOrder.total} جنيه</p>
          <div className="order-confirm-actions">
            <a className="order-track-link" href="#/track">
              تتبع الطلب
            </a>
            <button type="button" className="empty-cta" onClick={onBrowse}>
              تصفح أطباق أخرى
            </button>
          </div>
        </div>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="checkout-page">
        <h2 className="checkout-title">إتمام الشراء</h2>
        <div className="empty-state-card">
          <p>سلة التسوق فارغة، لا يمكن إتمام الشراء قبل إضافة طبق.</p>
          <button type="button" className="empty-cta" onClick={onBrowse}>
            تصفح الأطباق
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <h2 className="checkout-title">إتمام الشراء</h2>
      <aside className="cart-summary checkout-summary">
        <h3 className="checkout-summary-title">ملخص الطلب</h3>
        <ul className="checkout-summary-items">
          {items.map((item) => {
            const chef = chefs.find((c) => c.id === item.chefId)
            const dish = chef?.dishes.find((d) => d.name === item.dishName)
            const lineTotal = (dish?.price ?? 0) * item.quantity
            return (
              <li key={`${item.chefId}-${item.dishName}`} className="checkout-summary-item">
                <span className="checkout-summary-name">
                  {item.dishName} × {item.quantity}
                </span>
                <span className="checkout-summary-price">{lineTotal} جنيه</span>
              </li>
            )
          })}
        </ul>
        <p className="cart-subtotal">المجموع الفرعي: {pricing.subtotal} جنيه</p>
        {pricing.discount > 0 && (
          <p className="cart-discount">خصم الكود {promoCode}: -{pricing.discount} جنيه</p>
        )}
        <p className="cart-fee">رسوم التوصيل: {pricing.deliveryFee} جنيه</p>
        <p className="cart-total">الإجمالي: {pricing.total} جنيه</p>
      </aside>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="customerName">
            الاسم
          </label>
          <input
            id="customerName"
            className="form-input"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError('')
            }}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="customerPhone">
            رقم الهاتف
          </label>
          <input
            id="customerPhone"
            className="form-input"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              setError('')
            }}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="customerAddress">
            العنوان
          </label>
          <input
            id="customerAddress"
            className="form-input"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setError('')
            }}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="customerArea">
            المنطقة
          </label>
          <input
            id="customerArea"
            className="form-input"
            value={area}
            onChange={(e) => {
              setArea(e.target.value)
              setError('')
            }}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="deliveryDay">
            يوم التوصيل
          </label>
          <select id="deliveryDay" className="form-input" value={deliveryDay} onChange={(e) => setDeliveryDay(e.target.value)}>
            <option value="اليوم">اليوم</option>
            <option value="غداً">غداً</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="deliveryTime">
            وقت التوصيل
          </label>
          <select
            id="deliveryTime"
            className="form-input"
            value={deliveryTime}
            onChange={(e) => {
              setDeliveryTime(e.target.value)
              setError('')
            }}
            required
          >
            <option value="2:00 مساءً">2:00 مساءً</option>
            <option value="4:00 مساءً">4:00 مساءً</option>
            <option value="6:00 مساءً">6:00 مساءً</option>
            <option value="8:00 مساءً">8:00 مساءً</option>
          </select>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="cart-actions">
          تأكيد الطلب
        </button>
      </form>
      <button type="button" className="checkout-back" onClick={onBack}>
        رجوع
      </button>
    </section>
  )
}

export default CheckoutPage
