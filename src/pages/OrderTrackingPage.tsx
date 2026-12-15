import { useState, useEffect } from 'react';
import type { Order } from '../types';
import { navigate } from '../router';
import './OrderTracking.css';

interface TimelineStep {
  id: string;
  name: string;
  description: string;
  icon: string;
  completed: boolean;
  current: boolean;
  time?: string;
}

const stepsConfig = [
  { id: 'received', name: 'استلمنا الطلب', description: 'تم استلام طلبك بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'preparing', name: 'قيد التحضير', description: 'نحن نحضر طلبك بعناية', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'ready', name: 'جاهز', description: 'طلبك جاهز للتسليم', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'delivery', name: 'في الطريق', description: 'السائق في طريقه لك', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { id: 'delivered', name: 'تم الاستلام', description: 'تم التسليم بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
];

const getStatusStep = (status: string): string => {
  const statusMap: Record<string, string> = {
    'استلمنا الطلب': 'received',
    'قيد التحضير': 'preparing',
    'جاهز': 'ready',
    'في الطريق': 'delivery',
    'اتسلم': 'delivered',
    'تم الاستلام': 'delivered'
  };
  return statusMap[status] || 'preparing';
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
};

const getOrderTotal = (order: Order): number => {
  if (typeof order.total === 'number' && order.total > 0) return order.total;
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

const OrderTrackingPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([]);

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem('طلباتي');
      const parsed: unknown = savedOrders ? JSON.parse(savedOrders) : [];
      setOrders(Array.isArray(parsed) ? (parsed as Order[]) : []);
    } catch {
      setOrders([]);
    }
  }, []);

  useEffect(() => {
    if (!selectedOrder) {
      setTimelineSteps([]);
      return;
    }
    const currentStepIndex = stepsConfig.findIndex(
      (step) => step.id === getStatusStep(selectedOrder.status),
    );
    const steps = stepsConfig.map((step, stepIndex) => ({
      ...step,
      completed: stepIndex < currentStepIndex,
      current: stepIndex === currentStepIndex,
      time: stepIndex < currentStepIndex ? formatTime(selectedOrder.createdAt) : undefined,
    }));
    setTimelineSteps(steps);
  }, [selectedOrder]);

  return (
    <div className="order-tracking-page">
      <div className="container">
        {!selectedOrder ? (
          <>
            <h1>تتبع الطلب</h1>

            {orders.length > 0 ? (
              <div className="orders-list sf-stagger">
                {orders.map((order) => (
                  <div key={order.id} className="order-card" onClick={() => setSelectedOrder(order)}>
                    <div className="order-header">
                      <span className="order-number">طلب {order.number}</span>
                      <span className={`order-status ${getStatusStep(order.status)}`}>{order.status}</span>
                    </div>
                    <div className="order-details">
                      <p className="order-date">{formatDate(order.createdAt)}</p>
                      <p className="order-total">{getOrderTotal(order)} جنيه</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>لا توجد طلبات لتتبعها بعد، اطلب أول طبق من سفرة.</p>
                <button type="button" onClick={() => navigate('/dishes')} className="home-button">
                  تصفح الأطباق
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="order-header order-detail-header">
              <button type="button" onClick={() => setSelectedOrder(null)} className="back-button">
                ←
              </button>
              <h1>تفاصيل الطلب {selectedOrder.number}</h1>
            </div>

            <div className="order-info">
              <div className="info-row">
                <span className="label">التاريخ:</span>
                <span className="value">{formatDate(selectedOrder.createdAt)}</span>
              </div>
              <div className="info-row">
                <span className="label">الحالة:</span>
                <span className={`value ${getStatusStep(selectedOrder.status)}`}>
                  {selectedOrder.status === 'اتسلم' ? 'تم الاستلام' : selectedOrder.status}
                </span>
              </div>
              <div className="info-row">
                <span className="label">المبلغ الإجمالي:</span>
                <span className="value">{getOrderTotal(selectedOrder)} جنيه</span>
              </div>
            </div>

            <div className="timeline">
              <div className="timeline-steps sf-stagger">
                {timelineSteps.map((step) => (
                  <div key={step.id} className={`timeline-step ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
                    <div className="step-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.icon} />
                      </svg>
                    </div>
                    <div className="step-content">
                      <div className="step-name">{step.name}</div>
                      <div className="step-description">{step.description}</div>
                      {step.time && <div className="step-time">{step.time}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderTrackingPage;
