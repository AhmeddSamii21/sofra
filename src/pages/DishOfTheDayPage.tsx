import { useState, useEffect } from 'react';
import './DishOfTheDayPage.css';

interface Dish {
  id: number;
  name: string;
  chef: string;
  price: number;
  discountedPrice: number;
  description: string;
}

const weeklyDishes: Dish[] = [
  { id: 0, name: 'محشي مشكل فاخر', chef: 'الشيف فاطمة', price: 150, discountedPrice: 120, description: 'تشكيلة مميزة من المحاشي المصرية بخلطة الشيف السرية.' },
  { id: 1, name: 'مشويات كاملة', chef: 'الشيف محمود', price: 250, discountedPrice: 200, description: 'مشويات مشكلة من كباب وكفتة وطرب تقدم مع الطحينة.' },
  { id: 2, name: 'كشري مصري أصيل', chef: 'الشيف محمد', price: 80, discountedPrice: 64, description: 'كشري مصري بجميع إضافاته والدقة والشطة.' },
  { id: 3, name: 'فتة موزة ضاني', chef: 'الشيف أحمد', price: 300, discountedPrice: 240, description: 'فتة بالموزة الضاني المحمرة بالسمن البلدي.' },
  { id: 4, name: 'صينية سمك سنجاري', chef: 'الشيف سارة', price: 200, discountedPrice: 160, description: 'سمك طازج متبل بالخلطة السنجاري ومطهي في الفرن.' },
  { id: 5, name: 'ملوخية بالطشة ودجاج', chef: 'الشيف زينب', price: 120, discountedPrice: 96, description: 'ملوخية خضراء بالطشة المصرية ودجاج محمر.' },
  { id: 6, name: 'حمام محشي أرز', chef: 'الشيف علي', price: 180, discountedPrice: 144, description: 'حمام محشي خلطة أرز بالكبد والقوانص.' },
];

export default function DishOfTheDayPage() {
  const [todayDish] = useState<Dish>(weeklyDishes[new Date().getDay()]);
  const [timeLeft, setTimeLeft] = useState('جاري حساب الوقت...');
  const [buttonText, setButtonText] = useState('اطلب طبق اليوم');

  useEffect(() => {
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
      
      // Format with leading zeros for better display
      const formattedHours = hours.toString().padStart(2, '0');
      const formattedMinutes = minutes.toString().padStart(2, '0');
      const formattedSeconds = seconds.toString().padStart(2, '0');
      
      setTimeLeft(`${formattedHours}:${formattedMinutes}:${formattedSeconds}`);
    };

    // Initial call
    updateTimer();
    
    // Update every second for smooth countdown
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOrder = () => {
    localStorage.setItem('طبق_اليوم', todayDish.name);
    setButtonText('تم اختيار طبق اليوم');
  };

  const todayIndex = new Date().getDay();
  const daysOfWeek = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const todayDate = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'middle', marginRight: '0.5rem'}}>
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {timeLeft}
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'middle', marginRight: '0.5rem'}}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              الوقت المتبقي: {timeLeft}
            </>
          )}
        </p>
        <button 
          className={`order-button ${timeLeft === 'انتهى العرض' ? 'disabled' : ''}`} 
          onClick={handleOrder} 
          disabled={timeLeft === 'انتهى العرض'}
        >
          {buttonText}
        </button>
      </div>

      <h2 className="section-title">قائمة الأسبوع</h2>
      <div className="week-grid">
        {weeklyDishes.map((dish, index) => (
          <div key={index} className={`dish-card ${index === todayIndex ? 'today' : ''}`}>
            <h3>{daysOfWeek[index]}</h3>
            <p>{dish.name}</p>
            <p className="card-price">{dish.discountedPrice} جنيه</p>
          </div>
        ))}
      </div>
    </div>
  );
}
