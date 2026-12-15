import { useState } from 'react'
import type { FormEvent } from 'react'
import { chefs } from '../data/chefs'
import { calculatePricing } from '../utils/pricing'
import SchedulePicker from './SchedulePicker'
import {
  addScheduledOrder,
  getDateLabel,
  isValidDateValue,
  TIME_SLOTS,
} from '../utils/scheduledOrders'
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
  // الاختيار الافتراضي «في أقرب وقت» من غير جدولة. تفعيل «جدولة الطلب» بيرجع
  // اليوم والوقت للقيم الأولية، والرجوع لأقرب وقت بيلغي الجدولة خالص
  const [wantsScheduled, setWantsScheduled] = useState(false)
  const [scheduledDate, setScheduledDate] = useState('اليوم')
  const [scheduledSlot, setScheduledSlot] = useState(TIME_SLOTS[0])
  const [error, setError] = useState('')
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)

  const hasScheduledChoice =
    wantsScheduled && isValidDateValue(scheduledDate) && TIME_SLOTS.includes(scheduledSlot)

  const handleSelectAsap = () => {
    if (!wantsScheduled) return
    setWantsScheduled(false)
    setScheduledDate('اليوم')
    setScheduledSlot(TIME_SLOTS[0])
    setError('')
  }

  const handleSelectScheduled = () => {
    if (wantsScheduled) return
    setWantsScheduled(true)
    setScheduledDate('اليوم')
    setScheduledSlot(TIME_SLOTS[0])
    setError('')
  }

  const handleScheduleDateChange = (value: string) => {
    setScheduledDate(value)
    setError('')
  }

  const handleScheduleSlotChange = (value: string) => {
    setScheduledSlot(value)
    setError('')
  }

  const deliverySlot = hasScheduledChoice
    ? `${getDateLabel(scheduledDate)} - ${scheduledSlot}`
    : 'في أقرب وقت'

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
    if (hasScheduledChoice) {
      try {
        addScheduledOrder({
          id: order.id,
          dateValue: scheduledDate,
          slot: scheduledSlot,
          items: order.items.map((item) => ({
            dishName: item.dishName,
            quantity: item.quantity,
            price: item.price,
          })),
          total: pricing.total,
        })
      } catch {
        // تجاهل فشل تخزين الطلب المجدول، الطلب نفسه العادي بيكمل زي ما هو
      }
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
          {hasScheduledChoice && (
            <p>
              ميعاد التوصيل المجدول: <bdi>{placedOrder.deliverySlot}</bdi>
            </p>
          )}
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
        <ul className="checkout-summary-items sf-stagger">
          {items.map((item) => {
            const chef = chefs.find((c) => c.id === item.chefId)
            const dish = chef?.dishes.find((d) => d.name === item.dishName)
            const lineTotal = (dish?.price ?? 0) * item.quantity
            return (
              <li key={`${item.chefId}-${item.dishName}`} className="checkout-summary-item">
                <span className="checkout-summary-name">
                  {item.dishName} <bdi dir="rtl">× {item.quantity}</bdi>
                </span>{' '}
                <span className="checkout-summary-price">
                  <bdi dir="ltr">{lineTotal}</bdi> جنيه
                </span>
              </li>
            )
          })}
        </ul>
        <p className="cart-subtotal"><span>المجموع الفرعي:</span><span>{pricing.subtotal} جنيه</span></p>
        {pricing.discount > 0 && (
          <p className="cart-discount"><span>خصم الكود {promoCode}:</span><span>-{pricing.discount} جنيه</span></p>
        )}
        <p className="cart-fee"><span>رسوم التوصيل:</span><span>{pricing.deliveryFee} جنيه</span></p>
        <p className="cart-total"><span>الإجمالي:</span><span>{pricing.total} جنيه</span></p>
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
        <div className="checkout-schedule" role="group" aria-labelledby="checkoutScheduleTitle">
          <span className="form-label" id="checkoutScheduleTitle">
            ميعاد التوصيل
          </span>
          <div className="checkout-delivery-toggle">
            <button
              type="button"
              className={`checkout-delivery-choice${!wantsScheduled ? ' checkout-delivery-choice-selected' : ''}`}
              aria-pressed={!wantsScheduled}
              onClick={handleSelectAsap}
            >
              في أقرب وقت
            </button>
            <button
              type="button"
              className={`checkout-delivery-choice${wantsScheduled ? ' checkout-delivery-choice-selected' : ''}`}
              aria-pressed={wantsScheduled}
              onClick={handleSelectScheduled}
            >
              جدولة الطلب
            </button>
          </div>
          {wantsScheduled && (
            <>
              <SchedulePicker
                date={scheduledDate}
                onDateChange={handleScheduleDateChange}
                slot={scheduledSlot}
                onSlotChange={handleScheduleSlotChange}
              />
              <p className="checkout-schedule-helper">
                اليوم والوقت المختارين هما اللي هيتسجّلوا على الطلب المجدول.
              </p>
            </>
          )}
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
