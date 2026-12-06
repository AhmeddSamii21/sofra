import { useState, useEffect } from 'react';
import type { Order } from '../types';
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

const OrderTrackingPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([]);

  // Timeline steps configuration
  const stepsConfig = [
    { id: 'received', name: 'استلمنا الطلب', description: 'تم استلام طلبك بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'preparing', name: 'قيد التحضير', description: 'نحن نحضر طلبك بعناية', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'ready', name: 'جاهز', description: 'طلبك جاهز للتسليم', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'delivery', name: 'في الطريق', description: 'السائق في طريقه لك', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    { id: 'delivered', name: 'اتسلم', description: 'تم التسليم بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
  ];

  // Load orders from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('طلباتي');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      setOrders(parsedOrders);
    } else {
      // Show demo order if no saved orders
      const demoOrder: Order = {
        id: 'demo-order-1',
        number: 'SF-1001',
        items: [],
        customerName: 'عميل تجريبي',
        phone: '01123456789',
        address: 'عنوان تجريبي',
        area: 'المعادي',
        deliverySlot: '12:00 - 1:00',
        status: 'قيد التحضير',
        createdAt: new Date().toISOString(),
        total: 0
      };
      setOrders([demoOrder]);
    }
  }, []);

  // Update timeline when selected order changes
  useEffect(() => {
    if (selectedOrder) {
      const steps = stepsConfig.map(step => {
        const stepIndex = stepsConfig.findIndex(s => s.id === step.id);
        const currentStepIndex = stepsConfig.findIndex(s => s.id === getStatusStep(selectedOrder.status));
        
        return {
          ...step,
          completed: stepIndex < currentStepIndex,
          current: stepIndex === currentStepIndex,
          time: stepIndex < currentStepIndex ? getDemoTime(step.id) : undefined
        };
      });
      setTimelineSteps(steps);
    }
  }, [selectedOrder]);

  // Determine which step corresponds to the order status
  const getStatusStep = (status: string): string => {
    const statusMap: Record<string, string> = {
      'استلمنا الطلب': 'received',
      'قيد التحضير': 'preparing',
      'جاهز': 'ready',
      'في الطريق': 'delivery',
      'اتسلم': 'delivered'
    };
    return statusMap[status] || 'preparing';
  };

  // Get demo time for completed steps
  const getDemoTime = (stepId: string): string => {
    const timeMap: Record<string, string> = {
      'received': '10:30 ص',
      'preparing': '11:00 ص',
      'ready': '12:15 م',
      'delivery': '12:45 م'
    };
    return timeMap[stepId] || '';
  };

  // Handle order selection
  const handleOrderSelect = (order: Order) => {
    setSelectedOrder(order);
  };

  // Handle back to orders list
  const handleBackToOrders = () => {
    setSelectedOrder(null);
  };

  // Format date
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('ar-EG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Calculate order total
  const calculateOrderTotal = (order: Order): number => {
    return order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  return (
    <div className="order-tracking-page">
      <div className="container">
        {!selectedOrder ? (
          <>
            <h1>طلباتي</h1>
            
            {orders.length > 0 ? (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="order-card" onClick={() => handleOrderSelect(order)}>
                    <div className="order-header">
                      <span className="order-number">طلب #{order.number}</span>
                      <span className={`order-status ${getStatusStep(order.status)}`}>{order.status}</span>
                    </div>
                    <div className="order-details">
                      <p className="order-date">{formatDate(order.createdAt)}</p>
                      <p className="order-total">
                        {calculateOrderTotal(order)} جنيه
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>لم تقم بطلب أي شيء بعد</p>
                <button onClick={() => window.location.hash = '#/'} className="home-button">
                  العودة للرئيسية
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="order-header order-detail-header">
              <button onClick={handleBackToOrders} className="back-button">
                ←
              </button>
              <h1>تفاصيل الطلب #{selectedOrder.number}</h1>
            </div>
            
            <div className="order-info">
              <div className="info-row">
                <span className="label">التاريخ:</span>
                <span className="value">{formatDate(selectedOrder.createdAt)}</span>
              </div>
              <div className="info-row">
                <span className="label">الحالة:</span>
                <span className={`value ${getStatusStep(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>
              <div className="info-row">
                <span className="label">المبلغ الإجمالي:</span>
                <span className="value">{calculateOrderTotal(selectedOrder)} جنيه</span>
              </div>
            </div>
            
            <div className="timeline">
              <div className="timeline-steps">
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
                      {step.time && (
                        <div className="step-time">{step.time}</div>
                      )}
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