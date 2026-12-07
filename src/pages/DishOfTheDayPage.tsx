import { useState, useEffect } from 'react';
import './DishOfTheDayPage.css';

interface DishOfTheDay {
  id: number;
  chefId: number;
  name: string;
  chef: string;
  price: number;
  discountedPrice: number;
  description: string;
}

const weeklyDishes: DishOfTheDay[] = [
  {
    id: 0,
    chefId: 2,
    name: 'محشي دجاج',
    chef: 'أحمد الطباخ',
    price: 160,
    discountedPrice: 128,
    description: 'دجاج محشو بالأرز والبقدونس والبصل بخلطة بيتي.',
  },
  {
    id: 1,
    chefId: 1,
    name: 'مشويات كاملة',
    chef: 'أمينة المشويات',
    price: 250,
    discountedPrice: 200,
    description: 'مشويات متنوعة من اللحوم الطازجة مع توابل خاصة.',
  },
  {
    id: 2,
    chefId: 4,
    name: 'كشري',
    chef: 'محمد الشيف',
    price: 60,
    discountedPrice: 48,
    description: 'كشري مصري أصيل بالبطاطا والبهارات والدجاج.',
  },
  {
    id: 3,
    chefId: 6,
    name: 'مشوار عائلي',
    chef: 'كريم المميز',
    price: 350,
    discountedPrice: 280,
    description: 'مشوار كامل للعائلة من أربعة أشخاص.',
  },
  {
    id: 4,
    chefId: 5,
    name: 'سمك مشوي',
    chef: 'نورا الصحيحة',
    price: 200,
    discountedPrice: 160,
    description: 'سمك مشوي بالليمون والأعشاب الطازجة.',
  },
  {
    id: 5,
    chefId: 1,
    name: 'كبدة مشوية',
    chef: 'أمينة المشويات',
    price: 180,
    discountedPrice: 144,
    description: 'كبدة مشوية بطريقة تقليدية مع صلصة فواكه.',
  },
  {
    id: 6,
    chefId: 6,
    name: 'كشك عائلي',
    chef: 'كريم المميز',
    price: 280,
    discountedPrice: 224,
    description: 'كشك محشي للعائلة مع أطباق جانبية.',
  },
];

interface DishOfTheDayPageProps {
  onAddToCart: (chefId: number, dishName: string, quantity: number) => void;
}

export default function DishOfTheDayPage({ onAddToCart }: DishOfTheDayPageProps) {
  const [todayIndex, setTodayIndex] = useState(() => {
  const day = new Date().getDay();
  console.log('Initial todayIndex:', day);
  return day;
});
  const [timeLeft, setTimeLeft] = useState('جاري حساب الوقت...');
  const [added, setAdded] = useState(false);

  const todayDish = weeklyDishes[todayIndex];

  useEffect(() => {
    console.log('useEffect running, setting todayIndex to:', new Date().getDay());
    const updateTimer = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      const diff = endOfDay.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('انتهى العرض');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes
          .toString()
          .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
      );
    };

    updateTimer();
    setTodayIndex(new Date().getDay());
    const timer = window.setInterval(updateTimer, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const handleOrder = () => {
    if (timeLeft === 'انتهى العرض') return;
    onAddToCart(todayDish.chefId, todayDish.name, 1);
    setAdded(true);
  };

  const daysOfWeek = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const todayDate = new Date().toLocaleDateString('ar-EG-u-nu-latn', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="dish-page-container" dir="rtl">
      <h1 className="main-title">طبق اليوم</h1>
      <p className="today-date">{todayDate}</p>

      <div className="today-dish-card">
        <div className="badge">خصم 20%</div>
        <h2>{todayDish.name}</h2>
        <p className="chef-name">الشيف: {todayDish.chef}</p>
        <p className="description">{todayDish.description}</p>
        <div className="price-container">
          <span className="old-price">{todayDish.price} جنيه</span>
          <span className="new-price">{todayDish.discountedPrice} جنيه</span>
        </div>
        <p className="timer">
          {timeLeft === 'انتهى العرض' ? (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle', marginRight: '0.5rem' }}>
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {timeLeft}
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle', marginRight: '0.5rem' }}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              الوقت المتبقي حتى نهاية اليوم: {timeLeft}
            </>
          )}
        </p>
        <button
          className={`order-button ${timeLeft === 'انتهى العرض' ? 'disabled' : ''}`}
          onClick={handleOrder}
          disabled={timeLeft === 'انتهى العرض'}
        >
          {added ? 'تمت الإضافة إلى السلة' : 'أضف طبق اليوم إلى السلة'}
        </button>
      </div>

      <h2 className="section-title">قائمة الأسبوع</h2>
      <div className="week-grid">
        {weeklyDishes.map((dish, index) => {
          console.log(`Dish at index ${index}:`, dish);
          if (index === 1) { // Monday
            console.log('Monday dish being rendered:', dish);
          }
          return (
            <div key={dish.id} className={`dish-card ${index === todayIndex ? 'today' : ''}`}>
              <h3>{daysOfWeek[index]}</h3>
              <p>{dish.name || 'طبق غير معروف'}</p>
              <p className="card-chef">الشيف: {dish.chef}</p>
              <p className="card-price">{dish.discountedPrice} جنيه</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
