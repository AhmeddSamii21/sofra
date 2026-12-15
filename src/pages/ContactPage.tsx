import React, { useState, useEffect } from 'react';
import './ContactPage.css';

type رسالة_تواصل = {
  الاسم: string;
  الهاتف: string;
  الرسالة: string;
  التاريخ: string;
};

const ContactPage: React.FC = () => {
  const [الاسم, setالاسم] = useState('');
  const [الهاتف, setالهاتف] = useState('');
  const [الرسالة, setالرسالة] = useState('');
  const [خطأ, setخطأ] = useState('');
  const [نجاح, setنجاح] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // التحقق من تفضيل الوضع المظلم
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
    
    // الاستماع لتغييرات الموضوع
    const handleThemeChange = () => {
      setIsDarkMode(document.documentElement.getAttribute('data-theme') === 'dark');
    };
    
    window.addEventListener('storage', handleThemeChange);
    return () => window.removeEventListener('storage', handleThemeChange);
  }, []);

  const التحق_من_رقم_الهاتف = (رقم: string): boolean => {
    // التحقق من أن الرقم 11 رقم ويبدأ بـ 01
    const regex = /^01[0-9]{9}$/;
    return regex.test(رقم);
  };

  const معالجة_الإرسال = (e: React.FormEvent) => {
    e.preventDefault();
    
    // التحقق من الحقول
    if (!الاسم.trim() || !الهاتف.trim() || !الرسالة.trim()) {
      setخطأ('يرجى ملء جميع الحقول');
      return;
    }
    
    // التحقق من رقم الهاتف
    if (!التحق_من_رقم_الهاتف(الهاتف)) {
      setخطأ('رقم الهاتف غير صحيح');
      return;
    }
    
    // حفظ الرسالة في localStorage
    const رسالة_جديدة: رسالة_تواصل = {
      الاسم,
      الهاتف,
      الرسالة,
      التاريخ: new Date().toISOString(),
    };
    
    // الحصول على الرسائل الحالية وإضافة الرسالة الجديدة
    const الرسائل_الحالية = JSON.parse(localStorage.getItem('رسائل_التواصل') || '[]');
    الرسائل_الحالية.push(رسالة_جديدة);
    localStorage.setItem('رسائل_التواصل', JSON.stringify(الرسائل_الحالية));
    
    // إظهار رسالة النجاح
    setنجاح(true);
    setخطأ('');
    
    // إعادة تعيين الحقول
    setالاسم('');
    setالهاتف('');
    setالرسالة('');
    
    // إخفاء رسالة النجاح بعد 5 ثوانٍ
    setTimeout(() => {
      setنجاح(false);
    }, 5000);
  };

  return (
    <div className={`صفحة-التواصل ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Hero section */}
      <section className="بطاقة-زجاجية">
        <h1>تواصل معنا</h1>
        <p>نحن هنا لمساعدتك في أي استفسار أو طلب</p>
      </section>

      {/* Contact form section */}
      <section className="شبكة-أقسام">
        <div className="بطاقة-زجاجية">
          <h2>أرسل لنا رسالة</h2>
          <form onSubmit={معالجة_الإرسال} className="نموذج-اتصال">
            <div className="مجموعة-حقل">
              <label htmlFor="الاسم">الاسم</label>
              <input
                type="text"
                id="الاسم"
                value={الاسم}
                onChange={(e) => setالاسم(e.target.value)}
                className="مدخل-نموذج"
                placeholder="اكتب اسمك الكامل"
              />
            </div>
            
            <div className="مجموعة-حقل">
              <label htmlFor="الهاتف">رقم الهاتف</label>
              <input
                type="tel"
                id="الهاتف"
                value={الهاتف}
                onChange={(e) => setالهاتف(e.target.value)}
                className="مدخل-نموذج"
                placeholder="01xxxxxxxxx"
                maxLength={11}
              />
            </div>
            
            <div className="مجموعة-حقل">
              <label htmlFor="الرسالة">الرسالة</label>
              <textarea
                id="الرسالة"
                value={الرسالة}
                onChange={(e) => setالرسالة(e.target.value)}
                className="مدخل-نموذج"
                rows={5}
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            
            {خطأ && <p className="رسالة-خطأ">{خطأ}</p>}
            {نجاح && <p className="رسالة-نجاح">تم إرسال رسالتك، هنرد عليك خلال 24 ساعة</p>}
            
            <button type="submit" className="زر-إرسال">إرسال الرسالة</button>
          </form>
        </div>
        
        <div className="معلومات-اتصال sf-stagger">
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-كبيرة" viewBox="0 0 24 24">
              <path fill="#ff5722" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <h3>ساعات العمل</h3>
            <p>يومياً من 10 صباحاً حتى 10 مساءً</p>
          </div>
          
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-كبيرة" viewBox="0 0 24 24">
              <path fill="#ff5722" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <h3>المناطق التي نخدمها</h3>
            <p>القاهرة والجيزة وأكتوبر</p>
          </div>
          
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-كبيرة" viewBox="0 0 24 24">
              <path fill="#ff5722" d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
            <h3>طلبات عاجلة</h3>
            <p>للطلبات العاجلة استخدم صفحة تتبع الطلب</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;