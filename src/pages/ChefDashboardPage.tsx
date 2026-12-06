import { useState, useEffect } from 'react';
import './ChefDashboard.css';

interface Order {
  id: string;
  number: string;
  customerName: string;
  dishes: string[];
  total: number;
  status: 'قيد التحضير' | 'جاهز' | 'اتسلم';
}

interface Dish {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const ChefDashboardPage = () => {
  // Demo chef data
  const chefName = 'أمينة المشويات';
  const chefDishes: Dish[] = [
    { id: '1', name: 'مشويات اللحم', price: 120, available: true },
    { id: '2', name: 'مشويات الدجاج', price: 80, available: true },
    { id: '3', name: 'مشويات السمك', price: 100, available: false },
    { id: '4', name: 'مشويات الخضروات', price: 60, available: true },
    { id: '5', name: 'مشويات المشاوي المختلطة', price: 150, available: true },
  ];

  // Demo orders data
  const initialOrders: Order[] = [
    { id: '1', number: 'ORD-001', customerName: 'أحمد محمد', dishes: ['مشويات اللحم', 'مشويات الخضروات'], total: 180, status: 'قيد التحضير' },
    { id: '2', number: 'ORD-002', customerName: 'فاطمة علي', dishes: ['مشويات الدجاج'], total: 80, status: 'جاهز' },
    { id: '3', number: 'ORD-003', customerName: 'محمد سعيد', dishes: ['مشويات السمك', 'مشويات المشاوي المختلطة'], total: 250, status: 'قيد التحضير' },
    { id: '4', number: 'ORD-004', customerName: 'سارة أحمد', dishes: ['مشويات اللحم', 'مشويات الدجاج', 'مشويات الخضروات'], total: 260, status: 'اتسلم' },
  ];

  // Demo reviews data
  const reviews: Review[] = [
    { id: '1', name: 'أحمد محمد', rating: 5, comment: 'أطيب مشاوي أكلتها في حياتي، أمينة أميرة المطبخ!', date: '2024-01-15' },
    { id: '2', name: 'فاطمة علي', rating: 4, comment: 'الطعم رائع والجودة ممتازة، سأعود مجدداً', date: '2024-01-14' },
    { id: '3', name: 'محمد سعيد', rating: 5, comment: 'توصيل سريع والطعم لا يوصف، شكراً أمينة', date: '2024-01-13' },
  ];

  // State management
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [dishes, setDishes] = useState<Dish[]>(chefDishes);
  const [stats] = useState({
    ordersToday: 12,
    revenueToday: 2450,
    averageRating: 4.9,
    dishesCount: 5
  });

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('طلبات_الشيف');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    const savedDishes = localStorage.getItem('أطباق_الشيف');
    if (savedDishes) {
      setDishes(JSON.parse(savedDishes));
    }
  }, []);

  // Save orders to localStorage when they change
  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('طلبات_الشيف', JSON.stringify(updatedOrders));
  };

  // Save dishes to localStorage when they change
  const saveDishes = (updatedDishes: Dish[]) => {
    setDishes(updatedDishes);
    localStorage.setItem('أطباق_الشيف', JSON.stringify(updatedDishes));
  };

  // Update order status
  const updateOrderStatus = (orderId: string, newStatus: 'قيد التحضير' | 'جاهز' | 'اتسلم') => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    saveOrders(updatedOrders);
  };

  // Toggle dish availability
  const toggleDishAvailability = (dishId: string) => {
    const updatedDishes = dishes.map(dish => 
      dish.id === dishId ? { ...dish, available: !dish.available } : dish
    );
    saveDishes(updatedDishes);
  };

  // Calculate available dishes count
  const availableDishesCount = dishes.filter(dish => dish.available).length;

  return (
    <div className="chef-dashboard">
      <div className="dashboard-container">
        {/* Chef Header */}
        <div className="chef-header">
          <h1>{chefName}</h1>
          <div className="chef-stats">
            <div className="stat-item">
              <span className="stat-value">{stats.ordersToday}</span>
              <span className="stat-label">طلبات اليوم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.revenueToday} جنيه</span>
              <span className="stat-label">إيراد اليوم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.averageRating}</span>
              <span className="stat-label">متوسط التقييم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{availableDishesCount}/{stats.dishesCount}</span>
              <span className="stat-label">عدد الأطباق</span>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <section className="orders-section">
          <h2>الطلبات</h2>
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <span className="order-number">طلب #{order.number}</span>
                    <span className="order-customer">{order.customerName}</span>
                  </div>
                  <div className="order-dishes">
                    {order.dishes.map((dish, index) => (
                      <span key={index} className="dish-name">{dish}</span>
                    ))}
                  </div>
                </div>
                <div className="order-footer">
                  <div className="order-total">
                    <span className="total-label">المجموع:</span>
                    <span className="total-value">{order.total} جنيه</span>
                  </div>
                  <div className="order-actions">
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'قيد التحضير')}
                      className={`status-btn ${order.status === 'قيد التحضير' ? 'active' : ''}`}
                    >
                      قيد التحضير
                    </button>
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'جاهز')}
                      className={`status-btn ${order.status === 'جاهز' ? 'active' : ''}`}
                    >
                      جاهز
                    </button>
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'اتسلم')}
                      className={`status-btn ${order.status === 'اتسلم' ? 'active' : ''}`}
                    >
                      اتسلم
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dishes Section */}
        <section className="dishes-section">
          <h2>الأطباق</h2>
          <div className="dishes-list">
            {dishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <div className="dish-info">
                  <h3 className="dish-name">{dish.name}</h3>
                  <div className="dish-price">{dish.price} جنيه</div>
                </div>
                <button 
                  onClick={() => toggleDishAvailability(dish.id)}
                  className={`availability-btn ${dish.available ? 'available' : 'unavailable'}`}
                >
                  {dish.available ? 'متاح' : 'غير متاح'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="reviews-section">
          <h2>التقييمات</h2>
          <div className="reviews-summary">
            <div className="rating-display">
              <span className="rating-value">{stats.averageRating}</span>
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="star" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
            </div>
            <div className="reviews-count">
              <span>{reviews.length} تقييم</span>
            </div>
          </div>
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="reviewer-name">{review.name}</div>
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i} 
                        className={`star ${i < review.rating ? 'filled' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="review-comment">{review.comment}</div>
                <div className="review-date">{review.date}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ChefDashboardPage;