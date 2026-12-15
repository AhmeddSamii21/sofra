import { useEffect, useState } from 'react';
import type { ScheduledOrder } from '../utils/scheduledOrders';
import {
  cancelScheduledOrder,
  getDateLabel,
  getScheduledOrderTotal,
  loadScheduledOrders,
} from '../utils/scheduledOrders';
import './ScheduledOrdersPage.css';

const ScheduledOrdersPage = () => {
  const [orders, setOrders] = useState<ScheduledOrder[]>([]);

  useEffect(() => {
    setOrders(loadScheduledOrders());
  }, []);

  const handleCancel = (id: string) => {
    setOrders(cancelScheduledOrder(id));
  };

  return (
    <div className="scheduled-orders-page">
      <div className="container">
        <h1>طلبات مجدولة</h1>

        {orders.length > 0 ? (
          <div className="scheduled-orders-list sf-stagger">
            {orders.map((order) => (
              <div key={order.id} className="scheduled-order-card">
                <div className="scheduled-order-header">
                  <span className="scheduled-order-date">{getDateLabel(order.dateValue)}</span>
                  <span className="scheduled-order-slot">{order.slot}</span>
                </div>
                <div className="scheduled-order-dishes">
                  {order.items.map((item) => `${item.dishName} × ${item.quantity}`).join('، ')}
                </div>
                <div className="scheduled-order-footer">
                  <span className="scheduled-order-total"><span dir="ltr">{getScheduledOrderTotal(order)} جنيه</span></span>
                  <button type="button" onClick={() => handleCancel(order.id)} className="scheduled-order-cancel">
                    إلغاء
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="scheduled-orders-empty">
            <p>لا توجد طلبات مجدولة بعد.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduledOrdersPage;
