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
  promoCode: string | null
}

const PHONE_REGEX = /^01\d{9}$/

const CheckoutPage = ({
  items,
  nextOrderNumber,
  onPlaceOrder,
  onBack,
  promoCode,
}: CheckoutPageProps) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [area, setArea] = useState('')
  const [deliveryDay, setDeliveryDay] = useState('اليوم')
  const [deliveryTime, setDeliveryTime] = useState('12:00')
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
    if (!PHONE_REGEX.test(phone)) {
      setError('رقم الهاتف غير صحيح')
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
      customerName: name,
      phone,
      address,
      area,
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
            onChange={(e) => setName(e.target.value)}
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
          />
          {error && <p className="form-error">{error}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="customerAddress">
            العنوان
          </label>
          <input
            id="customerAddress"
            className="form-input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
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
            onChange={(e) => setArea(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="deliveryDay">
            يوم التوصيل
          </label>
          <select id="deliveryDay" className="form-input" value={deliveryDay} onChange={(e) => setDeliveryDay(e.target.value)}>
            <option value="اليوم">اليوم</option>
            <option value="بكرة">بكرة</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="deliveryTime">
            وقت التوصيل
          </label>
          <input
            id="deliveryTime"
            className="form-input"
            type="time"
            value={deliveryTime}
            onChange={(e) => setDeliveryTime(e.target.value)}
          />
        </div>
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
