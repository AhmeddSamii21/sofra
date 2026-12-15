import { useState, useEffect } from 'react';
import { chefs, getChefAverageRating } from '../data/chefs';
import './ChefDashboard.css';

interface DashboardOrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface DashboardOrder {
  id: string;
  number: string;
  customerName: string;
  items: DashboardOrderItem[];
  total: number;
  status: 'قيد التحضير' | 'جاهز' | 'تم الاستلام';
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

const CHEF_ID = 1;

const DISH_AVAILABILITY_KEY = 'أطباق_الشيف_التوفر_v2';

const buildDishes = (source: { name: string; price: number }[]): Dish[] =>
  source.map((dish, index) => ({
    id: String(index + 1),
    name: dish.name,
    price: dish.price,
    available: index !== 2,
  }));

const readSavedAvailability = (): Record<string, boolean> => {
  try {
    const raw = localStorage.getItem(DISH_AVAILABILITY_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // تجاهل حالة التوفر التالفة والحفاظ على الحالة الافتراضية
  }
  return {};
};

const persistAvailability = (dishes: Dish[]) => {
  const availability: Record<string, boolean> = {};
  dishes.forEach((dish) => {
    availability[dish.name] = dish.available;
  });
  try {
    localStorage.setItem(DISH_AVAILABILITY_KEY, JSON.stringify(availability));
  } catch {
    // تجاهل فشل التخزين
  }
};

const demoOrders: DashboardOrder[] = [
  {
    id: '1',
    number: 'SF-1001',
    customerName: 'أحمد محمد',
    items: [
      { name: 'مشويات كاملة', price: 250, quantity: 1 },
      { name: 'مشويات بالأرز', price: 150, quantity: 1 },
    ],
    total: 400,
    status: 'قيد التحضير',
  },
  {
    id: '2',
    number: 'SF-1002',
    customerName: 'فاطمة علي',
    items: [{ name: 'كبدة مشوية', price: 180, quantity: 1 }],
    total: 180,
    status: 'جاهز',
  },
  {
    id: '3',
    number: 'SF-1003',
    customerName: 'محمد سعيد',
    items: [
      { name: 'لحمة مشوية', price: 240, quantity: 1 },
      { name: 'طائر مشوي', price: 210, quantity: 1 },
    ],
    total: 450,
    status: 'قيد التحضير',
  },
  {
    id: '4',
    number: 'SF-1004',
    customerName: 'سارة أحمد',
    items: [
      { name: 'مشويات كاملة', price: 250, quantity: 1 },
      { name: 'كبدة مشوية', price: 180, quantity: 1 },
      { name: 'مشويات بالأرز', price: 150, quantity: 1 },
    ],
    total: 580,
    status: 'تم الاستلام',
  },
];

const statusFromOrder = (status: string): DashboardOrder['status'] => {
  if (status === 'جاهز') return 'جاهز';
  if (status === 'اتسلم' || status === 'تم التوصيل' || status === 'تم الاستلام') return 'تم الاستلام';
  return 'قيد التحضير';
};

const ChefDashboardPage = () => {
  const chef = chefs.find((item) => item.id === CHEF_ID) ?? chefs[0];
  const chefName = chef.name;

  const chefDishes: Dish[] = buildDishes(chef.dishes);

  const chefReviews: Review[] = chef.reviews.map((review) => ({
    id: review.id,
    name: review.author,
    rating: review.rating,
    comment: review.comment,
    date: new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(review.createdAt)),
  }));

  const [orders, setOrders] = useState<DashboardOrder[]>(demoOrders);
  const [dishes, setDishes] = useState<Dish[]>(() => {
    const savedAvailability = readSavedAvailability();
    return chefDishes.map((dish) =>
      typeof savedAvailability[dish.name] === 'boolean'
        ? { ...dish, available: savedAvailability[dish.name] }
        : dish,
    );
  });

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem('طلباتي');
      const parsed: unknown = savedOrders ? JSON.parse(savedOrders) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const mapped: DashboardOrder[] = parsed
          .filter((order) => Array.isArray((order as any)?.items))
          .map((order: any) => {
            const items = (order.items as any[])
              .filter((item) => item?.chefId === CHEF_ID)
              .map((item) => ({
                name: String(item.dishName),
                price: Number(item.price) || 0,
                quantity: Number(item.quantity) || 1,
              }));
            const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
            return {
              id: String(order.id),
              number: String(order.number),
              customerName: String(order.customerName ?? 'عميل سفرة'),
              items,
              total,
              status: statusFromOrder(String(order.status)),
            };
          })
          .filter((order) => order.items.length > 0);
        if (mapped.length > 0) setOrders(mapped);
      }
    } catch {
      // الحفاظ على الطلبات التجريبية إذا كان التخزين تالفًا
    }
  }, []);

  const saveOrders = (updatedOrders: DashboardOrder[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('طلبات_الشيف', JSON.stringify(updatedOrders));
  };

  const saveDishes = (updatedDishes: Dish[]) => {
    setDishes(updatedDishes);
    persistAvailability(updatedDishes);
  };

  const updateOrderStatus = (orderId: string, newStatus: DashboardOrder['status']) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order,
    );
    saveOrders(updatedOrders);
  };

  const toggleDishAvailability = (dishId: string) => {
    const updatedDishes = dishes.map((dish) =>
      dish.id === dishId ? { ...dish, available: !dish.available } : dish,
    );
    saveDishes(updatedDishes);
  };

  const availableDishesCount = dishes.filter((dish) => dish.available).length;
  const ordersToday = orders.length;
  const revenueToday = orders.reduce((sum, order) => sum + order.total, 0);
  const averageRating = getChefAverageRating(chef).toFixed(1);

  return (
    <div className="chef-dashboard">
      <div className="dashboard-container">
        <div className="chef-header">
          <h1>{chefName}</h1>
          <div className="chef-stats">
            <div className="stat-item">
              <span className="stat-value">{ordersToday}</span>
              <span className="stat-label">طلبات اليوم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{revenueToday} جنيه</span>
              <span className="stat-label">إيراد اليوم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{averageRating}</span>
              <span className="stat-label">متوسط التقييم</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">
                {availableDishesCount}/{dishes.length}
              </span>
              <span className="stat-label">عدد الأطباق</span>
            </div>
          </div>
        </div>

        <section className="orders-section">
          <h2>الطلبات</h2>
          <div className="orders-list sf-stagger">
            {orders.map((order) => {
              const lineTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <span className="order-number">طلب <bdi dir="ltr">{order.number}</bdi></span>{' '}
                      <span className="order-customer">{order.customerName}</span>
                    </div>
                    <div className="order-dishes">
                      {order.items.map((item, index) => (
                        <span key={index} className="dish-name">
                          {item.name} × {item.quantity} — {item.price * item.quantity} جنيه
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="order-footer">
                    <div className="order-total">
                      <span className="total-label">المجموع:</span>
                      <span className="total-value">{lineTotal} جنيه</span>
                    </div>
                    <div className="order-actions">
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, 'قيد التحضير')}
                        className={`status-btn ${order.status === 'قيد التحضير' ? 'active' : ''}`}
                      >
                        قيد التحضير
                      </button>
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, 'جاهز')}
                        className={`status-btn ${order.status === 'جاهز' ? 'active' : ''}`}
                      >
                        جاهز
                      </button>
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, 'تم الاستلام')}
                        className={`status-btn ${order.status === 'تم الاستلام' ? 'active' : ''}`}
                      >
                        تم الاستلام
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="dishes-section">
          <h2>أطباق الشيف</h2>
          <div className="dishes-list sf-stagger">
            {dishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <div className="dish-info">
                  <h3 className="dish-name">{dish.name}</h3>
                  <div className="dish-price">{dish.price} جنيه</div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleDishAvailability(dish.id)}
                  className={`availability-btn ${dish.available ? 'available' : 'unavailable'}`}
                >
                  {dish.available ? 'متاح' : 'غير متاح'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews-section">
          <h2>التقييمات</h2>
          <div className="reviews-summary">
            <div className="rating-display">
              <span className="rating-value">{averageRating}</span>
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="star" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="reviews-count">
              <span>{chefReviews.length} تقييم</span>
            </div>
          </div>
          <div className="reviews-list sf-stagger">
            {chefReviews.map((review) => (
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
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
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
