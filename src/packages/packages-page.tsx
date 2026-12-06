import React, { useState, useEffect } from 'react';
import { packagesData } from '../data/packages';
import './packages-page.css';
import './packages-page.css';

const PackagesPage: React.FC = () => {
  const [selectedPackages, setSelectedPackages] = useState<Set<string>>(new Set());

  useEffect(() => {
    const savedPackages = localStorage.getItem('باقاتي');
    if (savedPackages) {
      try {
        const parsed = JSON.parse(savedPackages);
        if (Array.isArray(parsed)) {
          setSelectedPackages(new Set(parsed));
        }
      } catch (error) {
        console.error('Error parsing saved packages:', error);
      }
    }
  }, []);

  const handlePackageSelect = (packageId: string) => {
    const newSelected = new Set(selectedPackages);
    if (newSelected.has(packageId)) {
      newSelected.delete(packageId);
    } else {
      newSelected.add(packageId);
    }
    
    setSelectedPackages(newSelected);
    localStorage.setItem('باقاتي', JSON.stringify(Array.from(newSelected)));
  };

  const isPackageSelected = (packageId: string) => {
    return selectedPackages.has(packageId);
  };

  return (
    <div className="packages-container">
      <h1 className="packages-title">الباقات الجاهزة</h1>
      
      <div className="packages-grid">
        {packagesData.map((pkg) => (
          <div key={pkg.id} className="package-card">
            <div className="package-header">
              <h3 className="package-name">{pkg.name}</h3>
              <div className="package-info">
                <span className="package-people">{pkg.people} فرد</span>
                <span className="package-price">{pkg.price} جنيه</span>
              </div>
            </div>
            
            <div className="package-content">
              <div className="package-dishes">
                <h4 className="dishes-title">المنتجات المضمنة:</h4>
                <ul className="dishes-list">
                  {pkg.dishes.map((dish, index) => (
                    <li key={index} className="dish-item">{dish}</li>
                  ))}
                </ul>
              </div>
              
              <div className="package-chef">
                <span className="chef-label">الشيف:</span>
                <span className="chef-name">{pkg.chef}</span>
              </div>
            </div>
            
            <button
              className={`package-button ${isPackageSelected(pkg.id) ? 'selected' : ''}`}
              onClick={() => handlePackageSelect(pkg.id)}
            >
              {isPackageSelected(pkg.id) ? 'تم اختيار الباقة ✓' : 'اطلب الباقة'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackagesPage;