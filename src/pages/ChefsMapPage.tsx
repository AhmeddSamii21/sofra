import React, { useState, useEffect } from 'react';
import './ChefsMapPage.css';
import { chefs } from '../data/chefs';

interface ChefMarker {
  id: number;
  name: string;
  area: string;
  x: number;
  y: number;
  rating: number;
}

const ChefsMapPage: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<string>('الكل');
  const [hoveredChef, setHoveredChef] = useState<number | null>(null);
  const [chefMarkers, setChefMarkers] = useState<ChefMarker[]>([]);

  // Define positions for each area on the map
  const areaPositions: Record<string, { x: number; y: number }> = {
    'الكل': { x: 50, y: 50 },
    'القاهرة': { x: 40, y: 30 },
    'الجيزة': { x: 30, y: 50 },
    'أكتوبر': { x: 20, y: 40 },
    'مدينة نصر': { x: 50, y: 40 },
    'المعادي': { x: 45, y: 55 },
    'التجمع': { x: 70, y: 45 },
    'حلوان': { x: 40, y: 70 },
    'شبرا': { x: 60, y: 30 }
  };

  useEffect(() => {
    // Create chef markers with positions
    const markers: ChefMarker[] = chefs.map(chef => {
      const areaPos = areaPositions[chef.area] || areaPositions['الكل'];
      // Add some randomness to prevent overlap
      const x = areaPos.x + (Math.random() - 0.5) * 15;
      const y = areaPos.y + (Math.random() - 0.5) * 15;
      
      return {
        id: chef.id,
        name: chef.name,
        area: chef.area,
        x: Math.max(10, Math.min(90, x)), // Keep within bounds
        y: Math.max(10, Math.min(90, y)), // Keep within bounds
        rating: chef.rating
      };
    });
    
    setChefMarkers(markers);
  }, []);

  const filteredChefs = selectedArea === 'الكل' 
    ? chefs 
    : chefs.filter(chef => chef.area === selectedArea);

  const getChefById = (id: number) => chefs.find(chef => chef.id === id);

  return (
    <div className="صفحة-الخريطة">
      {/* Hero section */}
      <section className="بطاقة-زجاجية">
        <h1>خريطة الشيفات</h1>
        <p>استكشف شيفاتك المفضلة في مناطقك</p>
      </section>

      {/* Map section */}
      <section className="شبكة-أقسام">
        {/* Area filter */}
        <div className="فلتر-مناطق">
          <div className="بطاقة-زجاجية">
            <h2>اختر المنطقة</h2>
            <div className="أزرار-المناطق">
              <button 
                className={`زر-منطقة ${selectedArea === 'الكل' ? 'محدد' : ''}`}
                onClick={() => setSelectedArea('الكل')}
              >
                الكل
              </button>
              {Array.from(new Set(chefs.map(chef => chef.area))).map(area => (
                <button 
                  key={area}
                  className={`زر-منطقة ${selectedArea === area ? 'محدد' : ''}`}
                  onClick={() => setSelectedArea(area)}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Map visualization */}
        <div className="خريطة-الشيفات">
          <div className="خريطة-خلفية">
            <svg viewBox="0 0 100 100" className="خريطة-سفري">
              {/* Map background */}
              <rect x="0" y="0" width="100" height="100" className="خريطة-خلفية-رسمية" />
              
              {/* Area markers */}
              {Object.entries(areaPositions).map(([area, pos]) => {
                if (area === 'الكل') return null;
                
                const chefsInArea = chefs.filter(chef => chef.area === area);
                return (
                  <g key={area}>
                    <circle 
                      cx={pos.x} 
                      cy={pos.y} 
                      r="3" 
                      className="دائرة-منطقة"
                    />
                    <text 
                      x={pos.x} 
                      y={pos.y - 5} 
                      textAnchor="middle"
                      className="نص-منطقة"
                    >
                      {area}
                    </text>
                    <text 
                      x={pos.x} 
                      y={pos.y + 8} 
                      textAnchor="middle"
                      className="نص-عدد-الشيفات"
                    >
                      {chefsInArea.length} شيف
                    </text>
                  </g>
                );
              })}
              
              {/* Chef markers */}
              {chefMarkers.map(marker => {
                const chef = getChefById(marker.id);
                if (!chef) return null;
                
                if (selectedArea !== 'الكل' && chef.area !== selectedArea) {
                  return null;
                }
                
                return (
                  <g 
                    key={marker.id}
                    className="مجموعة-شيف"
                    onMouseEnter={() => setHoveredChef(marker.id)}
                    onMouseLeave={() => setHoveredChef(null)}
                  >
                    <circle 
                      cx={marker.x} 
                      cy={marker.y} 
                      r={hoveredChef === marker.id ? "2.5" : "2"}
                      className={`دائرة-شيف ${hoveredChef === marker.id ? 'محددة' : ''}`}
                    />
                    {hoveredChef === marker.id && (
                      <foreignObject 
                        x={marker.x - 15} 
                        y={marker.y - 25} 
                        width="30" 
                        height="20"
                      >
                        <div className="مطوية-معلومات-الشيف">
                          <div className="اسم-الشيف">{chef.name}</div>
                          <div className="تقييم-الشيف">⭐ {chef.rating}</div>
                        </div>
                      </foreignObject>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Chef list */}
        <div className="قائمة-الشيفات">
          <div className="بطاقة-زجاجية">
            <h2>الشيفات في {selectedArea === 'الكل' ? 'جميع المناطق' : selectedArea}</h2>
            <div className="شيفات-قائمة">
              {filteredChefs.map(chef => (
                <div key={chef.id} className="شيف-بطاقة">
                  <div className="شيف-معلومات">
                    <h3 className="اسم-شيف">{chef.name}</h3>
                    <div className="منطقة-شيف">{chef.area}</div>
                    <div className="تقييم-شيف">⭐ {chef.rating}</div>
                    <div className="طبق-مميز">طبق مميز: {chef.signatureDish}</div>
                  </div>
                  <div className="شيف-تفاصيل">
                    <div className="سعر-بداية">من {chef.startingPrice} جنيه</div>
                    <div className="وقت-توصيل">{chef.deliveryTime}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChefsMapPage;