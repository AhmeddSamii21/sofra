import React, { useState } from 'react';
import './ChefsMapPage.css';
import { chefs, getChefAverageRating } from '../data/chefs';

interface AreaPosition {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
}

const areaPositions: Record<string, AreaPosition> = {
  'شبرا': { x: 300, y: 128, labelX: 300, labelY: 96, anchor: 'middle' },
  'القاهرة': { x: 400, y: 198, labelX: 452, labelY: 198, anchor: 'start' },
  'مدينة نصر': { x: 540, y: 208, labelX: 540, labelY: 176, anchor: 'middle' },
  'التجمع': { x: 662, y: 262, labelX: 662, labelY: 296, anchor: 'middle' },
  'المعادي': { x: 430, y: 368, labelX: 480, labelY: 372, anchor: 'start' },
  'حلوان': { x: 388, y: 474, labelX: 388, labelY: 512, anchor: 'middle' },
  'الجيزة': { x: 252, y: 300, labelX: 214, labelY: 304, anchor: 'end' },
  'أكتوبر': { x: 112, y: 252, labelX: 112, labelY: 220, anchor: 'middle' },
};

const ChefsMapPage: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<string>('الكل');
  const [hoveredChef, setHoveredChef] = useState<number | null>(null);

  const areas = Array.from(new Set(chefs.map((chef) => chef.area)));

  const filteredChefs =
    selectedArea === 'الكل' ? chefs : chefs.filter((chef) => chef.area === selectedArea);

  return (
    <div className="صفحة-الخريطة">
      <section className="بطاقة-زجاجية">
        <h1>خريطة الشيفات</h1>
        <p>استكشف شيفات سفرة في القاهرة والجيزة وأكتوبر والمناطق المحيطة.</p>
      </section>

      <section className="شبكة-أقسام">
        <div className="فلتر-مناطق">
          <div className="بطاقة-زجاجية">
            <h2>اختر المنطقة</h2>
            <div className="أزرار-المناطق">
              <button
                type="button"
                className={`زر-منطقة ${selectedArea === 'الكل' ? 'محدد' : ''}`}
                onClick={() => setSelectedArea('الكل')}
              >
                الكل
              </button>
              {areas.map((area) => (
                <button
                  key={area}
                  type="button"
                  className={`زر-منطقة ${selectedArea === area ? 'محدد' : ''}`}
                  onClick={() => setSelectedArea(area)}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="خريطة-الشيفات">
          <p className="خريطة-تنبيه">خريطة تقريبية لمناطق التغطية، وليست خريطة جغرافية دقيقة.</p>
          <div className="خريطة-خلفية">
            <svg viewBox="0 0 800 560" className="خريطة-سفري" role="img" aria-label="خريطة مناطق الشيفات">
              <rect x="0" y="0" width="800" height="560" rx="20" className="خريطة-خلفية-رسمية" />

              {/* النيل */}
              <path
                d="M470 20 C 445 110, 465 190, 440 260 C 415 330, 435 420, 405 540"
                className="نهر-النيل"
              />

              {/* حدود المناطق */}
              <path d="M60 240 L 210 200 L 300 250 L 300 360 L 150 400 L 60 340 Z" className="حد-منطقة" />
              <path d="M300 70 L 470 70 L 500 190 L 380 230 L 280 180 Z" className="حد-منطقة" />
              <path d="M500 90 L 740 120 L 720 320 L 500 300 L 470 190 Z" className="حد-منطقة" />
              <path d="M300 380 L 520 360 L 560 520 L 300 540 L 260 460 Z" className="حد-منطقة" />

              {/* أسماء المدن الكبرى */}
              <text x="360" y="148" textAnchor="middle" className="نص-مدينة">القاهرة</text>
              <text x="168" y="256" textAnchor="middle" className="نص-مدينة">الجيزة</text>
              <text x="112" y="352" textAnchor="middle" className="نص-مدينة">أكتوبر</text>

              {chefs.map((chef) => {
                const pos = areaPositions[chef.area];
                if (!pos) return null;
                const isVisible = selectedArea === 'الكل' || chef.area === selectedArea;
                if (!isVisible) return null;
                return (
                  <g
                    key={chef.id}
                    className="مجموعة-شيف"
                    onMouseEnter={() => setHoveredChef(chef.id)}
                    onMouseLeave={() => setHoveredChef(null)}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={hoveredChef === chef.id ? 12 : 9}
                      className={`دائرة-شيف ${hoveredChef === chef.id ? 'محددة' : ''}`}
                    />
                    <circle cx={pos.x} cy={pos.y} r="3" className="نقطة-شيف" />
                    <text
                      x={pos.labelX}
                      y={pos.labelY}
                      textAnchor={pos.anchor}
                      className="نص-شيف"
                    >
                      {chef.name}
                    </text>
                    {hoveredChef === chef.id && (
                      <g>
                        <rect
                          x={pos.x - 72}
                          y={pos.y - 62}
                          width="144"
                          height="40"
                          rx="8"
                          className="خلفية-معلومات-الشيف"
                        />
                        <text x={pos.x} y={pos.y - 45} textAnchor="middle" className="معلومات-اسم-الشيف">
                          {chef.name}
                        </text>
                        <text x={pos.x} y={pos.y - 30} textAnchor="middle" className="معلومات-تقييم-الشيف">
                          التقييم {getChefAverageRating(chef).toFixed(1)} · {chef.area}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="قائمة-الشيفات">
          <div className="بطاقة-زجاجية">
            <h2>الشيفات في {selectedArea === 'الكل' ? 'جميع المناطق' : selectedArea}</h2>
            {filteredChefs.length > 0 ? (
              <div className="شيفات-قائمة sf-stagger">
                {filteredChefs.map((chef) => (
                  <div key={chef.id} className="شيف-بطاقة">
                    <div className="شيف-معلومات">
                      <h3 className="اسم-شيف">{chef.name}</h3>
                      <div className="منطقة-شيف">المنطقة: {chef.area}</div>
                      <div className="تقييم-شيف">التقييم:{' '}<bdi dir="ltr">{getChefAverageRating(chef).toFixed(1)}</bdi></div>
                      <div className="طبق-مميز">طبق مميز: {chef.signatureDish}</div>
                    </div>
                    <div className="شيف-تفاصيل">
                      <div className="سعر-بداية"><bdi dir="rtl">من {chef.startingPrice} جنيه</bdi></div>
                      <div className="وقت-توصيل"><bdi dir="rtl">{chef.deliveryTime}</bdi></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>لا يوجد شيفات في هذه المنطقة حالياً.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChefsMapPage;
