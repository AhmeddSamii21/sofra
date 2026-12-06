import type { Order } from '../types'

interface OrdersPageProps {
  orders: Order[]
}

const OrdersPage = ({ orders }: OrdersPageProps) => {
  return (
    <section className="orders-page">
      <h2 className="orders-title">طلباتي</h2>
      {orders.length === 0 ? (
        <p className="orders-empty">لا توجد طلبات بعد</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <span className="order-number">{order.number}</span>
                <span className="order-status">{order.status}</span>
              </div>
              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={`${item.chefId}-${item.dishName}`}>
                    {item.dishName} × {item.quantity} — {item.price} جنيه
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default OrdersPage
