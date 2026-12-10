import React from 'react';
import './AboutPage.css';

type إحصائية = {
  العنوان: string;
  القيمة: string;
};

const AboutPage: React.FC = () => {
  const إحصائيات: إحصائية[] = [
    { العنوان: 'شيفات', القيمة: '8' },
    { العنوان: 'طبق', القيمة: '40' },
    { العنوان: 'منطقة', القيمة: '8' },
    { العنوان: 'تقييم', القيمة: '4.8' },
  ];

  return (
    <div className="صفحة-من-نحن">
      {/* Hero section */}
      <section className="بطاقة-زجاجية">
        <h1>أهلاً بك في سفرة</h1>
        <p>أكل بيتي من شيفات في بيتك، طعم البيت بجودة المطاعم.</p>
      </section>

      {/* How to section */}
      <section>
        <h2>ازاي تطلب؟</h2>
        <div className="شبكة-أقسام">
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="#ff5722" strokeWidth="1.8"/><path d="M16.2 16.2L21 21" stroke="#ff5722" strokeWidth="1.8" strokeLinecap="round"/><path d="M8.2 11h5.6M11 8.2v5.6" stroke="#ff5722" strokeWidth="1.6" strokeLinecap="round"/></svg>
            <p>1) اختار شيف من منطقتك</p>
          </div>
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7h14l-1.2 7.2a2 2 0 01-2 1.7H9.2a2 2 0 01-2-1.7L6 7z" stroke="#ff5722" strokeWidth="1.8" strokeLinejoin="round"/><path d="M6 7l-.6-2.2H3.5" stroke="#ff5722" strokeWidth="1.8" strokeLinecap="round"/><circle cx="10" cy="19" r="1.2" fill="#ff5722"/><circle cx="16.5" cy="19" r="1.2" fill="#ff5722"/></svg>
            <p>2) اطلب من المنيو</p>
          </div>
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5" stroke="#ff5722" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M5.5 9.8V21h13V9.8" stroke="#ff5722" strokeWidth="1.8" strokeLinejoin="round"/><path d="M10 21v-5h4v5" stroke="#ff5722" strokeWidth="1.8" strokeLinejoin="round"/></svg>
            <p>3) استلم طلبك سخن لحد باب البيت</p>
          </div>
        </div>
      </section>

      {/* Why us section */}
      <section>
        <h2>ليه أكل بيتي؟</h2>
        <div className="شبكة-أقسام">
          <div className="بطاقة-زجاجية">
            <h3>طازج كل يوم</h3>
          </div>
          <div className="بطاقة-زجاجية">
            <h3>طعم البيت الحقيقي</h3>
          </div>
          <div className="بطاقة-زجاجية">
            <h3>بتدعم شيفات من بيتك</h3>
          </div>
        </div>
      </section>

      {/* Stats section */}
      <section>
        <h2>إحصائياتنا</h2>
        <div className="شبكة-أقسام">
          {إحصائيات.map((item, index) => (
            <div key={index} className="بطاقة-زجاجية">
              <h3>{item.العنوان}</h3>
              <p>{item.القيمة}</p>
            </div>
          ))}
        </div>
      </section>

      <button 
        className="زر-اطلب-دلوقتي" 
        onClick={() => { window.location.hash = '#/'; }}
      >
        اطلب دلوقتي
      </button>
    </div>
  );
};

export default AboutPage;
