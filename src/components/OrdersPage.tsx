import type { Order } from '../types'
import { DELIVERY_FEE } from '../utils/pricing'

interface OrdersPageProps {
  orders: Order[]
  onBrowse: () => void
}

const OrdersPage = ({ orders, onBrowse }: OrdersPageProps) => {
  const formatOrderDate = (createdAt: string) => {
    const date = new Date(createdAt)
    if (Number.isNaN(date.getTime())) return ''
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  }

  const getOrderSubtotal = (order: Order) =>
    order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const getOrderTotal = (order: Order) =>
    typeof order.total === 'number' ? order.total : getOrderSubtotal(order) + DELIVERY_FEE

  return (
    <section className="orders-page">
      <h2 className="orders-title">طلباتي</h2>
      {orders.length === 0 ? (
        <div className="empty-state-card">
          <p>لا توجد طلبات بعد، اطلب أول طبق من سفرة.</p>
          <button type="button" className="empty-cta" onClick={onBrowse}>
            تصفح الأطباق
          </button>
        </div>
      ) : (
        <div className="orders-list sf-stagger">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <span className="order-number">{order.number}</span>{' '}
                <span className="order-status">{order.status === 'اتسلم' ? 'تم الاستلام' : order.status}</span>
              </div>
              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={`${item.chefId}-${item.dishName}`}>
                    {item.dishName} × {item.quantity} — {item.price} جنيه
                  </li>
                ))}
              </ul>
              <p className="order-date">التاريخ: {formatOrderDate(order.createdAt)}</p>
              <p className="order-address">العنوان: {order.address}</p>
              <p className="order-total">الإجمالي: {getOrderTotal(order)} جنيه</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default OrdersPage
