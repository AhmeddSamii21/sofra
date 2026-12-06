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
    { العنوان: 'طلب', القيمة: '+1000' },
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
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff6b81"/></svg>
            <p>1) اختار شيف من منطقتك</p>
          </div>
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" fill="#ff6b81"/></svg>
            <p>2) اطلب من المنيو</p>
          </div>
          <div className="بطاقة-زجاجية">
            <svg className="أيقونة-صغيرة" viewBox="0 0 24 24"><polygon points="12,2 22,22 2,22" fill="#ff6b81"/></svg>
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
