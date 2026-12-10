import { useState, useEffect } from 'react';
import type { Order } from '../types';
import PinIcon from '../components/icons/PinIcon';

interface UserProfile {
  name: string;
  phone: string;
  area: string;
  defaultAddress: string;
}

interface Address {
  id: string;
  name: string;
  phone: string;
  area: string;
  address: string;
  isDefault: boolean;
}

interface Subscription {
  id: string;
  name: string;
  price: number;
  status: string;
  startDate: string;
  nextBillingDate: string;
}

const ProfilePage = () => {
  // حالة الملف الشخصي للمستخدم
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    phone: '',
    area: '',
    defaultAddress: ''
  });

  // حالة العناوين
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    name: '',
    phone: '',
    area: '',
    address: '',
    isDefault: false
  });

  // حالة الطلبات
  const [orders, setOrders] = useState<Order[]>([]);

  // حالة الاشتراكات
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  // حالة المفضلات
  const [favorites, setFavorites] = useState<{ chefIds: number[]; dishes: any[] }>({
    chefIds: [],
    dishes: []
  });

  // تحميل البيانات من التخزين المحلي عند تحميل المكون
  useEffect(() => {
    // تحميل الملف الشخصي
    const savedProfile = localStorage.getItem('الملف_الشخصي');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }

    // تحميل العناوين
    const savedAddresses = localStorage.getItem('عناويني');
    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    }

    // تحميل الطلبات
    const savedOrders = localStorage.getItem('طلباتي');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    // تحميل الاشتراكات
    const savedSubscriptions = localStorage.getItem('اشتراكاتي');
    if (savedSubscriptions) {
      setSubscriptions(JSON.parse(savedSubscriptions));
    }

    // تحميل المفضلة
    const savedFavorites = localStorage.getItem('favorites') ?? localStorage.getItem('المفضلة');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch {
        setFavorites({ chefIds: [], dishes: [] });
      }
    }
  }, []);

  // حفظ الملف الشخصي للمستخدم في التخزين المحلي
  const saveUserProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('الملف_الشخصي', JSON.stringify(profile));
  };

  // حفظ العناوين في التخزين المحلي
  const saveAddresses = (addressList: Address[]) => {
    setAddresses(addressList);
    localStorage.setItem('عناويني', JSON.stringify(addressList));
  };

  // التعامل مع تغييرات نموذج الملف الشخصي
  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    saveUserProfile({
      ...userProfile,
      [field]: value
    });
  };

  // التعامل مع تحقق صحة رقم الهاتف
  const validatePhone = (phone: string): boolean => {
    return /^\d{11}$/.test(phone) && phone.startsWith('01');
  };

  // التعامل مع تغييرات نموذج العنوان
  const handleAddressChange = (field: keyof Omit<Address, 'id'>, value: string | boolean) => {
    setNewAddress({
      ...newAddress,
      [field]: value
    });
  };

  // إضافة عنوان جديد
  const addAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.area || !newAddress.address) {
      return;
    }

    if (!validatePhone(newAddress.phone)) {
      return;
    }

    const address: Address = {
      ...newAddress,
      id: Date.now().toString()
    };

    const updatedAddresses = [...addresses, address];
    
    // إذا تم تعيين هذا كافتراضي، قم بإزالة الإعدادية الافتراضية من العناوين الأخرى
    if (newAddress.isDefault) {
      updatedAddresses.forEach(addr => {
        addr.isDefault = addr.id === address.id;
      });
    }

    saveAddresses(updatedAddresses);
    setNewAddress({
      name: '',
      phone: '',
      area: '',
      address: '',
      isDefault: false
    });
    setShowAddAddressForm(false);
  };

  // حذف العنوان
  const deleteAddress = (id: string) => {
    const updatedAddresses = addresses.filter(addr => addr.id !== id);
    
    // إذا كنا نحذف العنوان الافتراضي، اجعل الأول افتراضيًا
    if (addresses.find(addr => addr.id === id)?.isDefault && updatedAddresses.length > 0) {
      updatedAddresses[0].isDefault = true;
    }
    
    saveAddresses(updatedAddresses);
  };

  // تعيين عنوان افتراضي
  const setDefaultAddress = (id: string) => {
    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    
    saveAddresses(updatedAddresses);
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="page-header">
          <h1>حسابي</h1>
          <p>بياناتك وعناوينك وطلباتك واشتراكاتك في مكان واحد</p>
        </div>
        {/* User Profile Section */}
        <section className="profile-section">
          <h2>الملف الشخصي</h2>
          <div className="profile-form">
            <div className="form-group">
              <label htmlFor="name">الاسم</label>
              <input
                type="text"
                id="name"
                value={userProfile.name}
                onChange={(e) => handleProfileChange('name', e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">رقم الهاتف</label>
              <input
                type="tel"
                id="phone"
                value={userProfile.phone}
                onChange={(e) => handleProfileChange('phone', e.target.value)}
                className="form-input"
                placeholder="01123456789"
              />
              {userProfile.phone && !validatePhone(userProfile.phone) && (
                <p className="form-error">يجب أن يكون الرقم مكوناً من 11 رقمًا ويبدأ بـ 01</p>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="area">المنطقة</label>
              <input
                type="text"
                id="area"
                value={userProfile.area}
                onChange={(e) => handleProfileChange('area', e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="address">العنوان الافتراضي</label>
              <textarea
                id="address"
                value={userProfile.defaultAddress}
                onChange={(e) => handleProfileChange('defaultAddress', e.target.value)}
                className="form-textarea"
                rows={3}
                placeholder="أدخل عنوانك الافتراضي"
              />
            </div>
          </div>
        </section>

        {/* Addresses Section */}
        <section className="profile-section">
          <div className="section-header">
            <h2>عناويني</h2>
            <button 
              onClick={() => setShowAddAddressForm(!showAddAddressForm)}
              className="add-address-btn"
            >
              {showAddAddressForm ? 'إلغاء' : 'إضافة عنوان'}
            </button>
          </div>
          
          {showAddAddressForm && (
            <div className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="address-name">الاسم</label>
                  <input
                    type="text"
                    id="address-name"
                    value={newAddress.name}
                    onChange={(e) => handleAddressChange('name', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="address-phone">رقم الهاتف</label>
                  <input
                    type="tel"
                    id="address-phone"
                    value={newAddress.phone}
                    onChange={(e) => handleAddressChange('phone', e.target.value)}
                    className="form-input"
                    placeholder="01123456789"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="address-area">المنطقة</label>
                  <input
                    type="text"
                    id="address-area"
                    value={newAddress.area}
                    onChange={(e) => handleAddressChange('area', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="address-is-default">اجعلها العنوان الافتراضي</label>
                  <input
                    type="checkbox"
                    id="address-is-default"
                    checked={newAddress.isDefault}
                    onChange={(e) => handleAddressChange('isDefault', e.target.checked)}
                    className="form-checkbox"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="address-details">العنوان بالتفصيل</label>
                <textarea
                  id="address-details"
                  value={newAddress.address}
                  onChange={(e) => handleAddressChange('address', e.target.value)}
                  className="form-textarea"
                  rows={3}
                  placeholder="أدخل العنوان بالتفصيل"
                />
              </div>
              
              <button 
                onClick={addAddress}
                className="submit-button"
                disabled={!newAddress.name || !newAddress.phone || !newAddress.area || !newAddress.address}
              >
                حفظ العنوان
              </button>
            </div>
          )}
          
          {addresses.length > 0 && (
            <div className="addresses-list">
              {addresses.map((address) => (
                <div key={address.id} className="address-card">
                  <div className="address-header">
                    <h3>{address.name}</h3>
                    {address.isDefault && (
                      <span className="default-badge">الافتراضي</span>
                    )}
                  </div>
                  <div className="address-details">
                    <p className="address-phone">{address.phone}</p>
                    <p className="address-area">{address.area}</p>
                    <p className="address-text">{address.address}</p>
                  </div>
                  <div className="address-actions">
                    {!address.isDefault && (
                      <button 
                        onClick={() => setDefaultAddress(address.id)}
                        className="set-default-btn"
                      >
                        اجعله افتراضيًا
                      </button>
                    )}
                    <button 
                      onClick={() => deleteAddress(address.id)}
                      className="delete-address-btn"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {addresses.length === 0 && !showAddAddressForm && (
            <div className="empty-state">
              <p>لم تقم بإضافة أي عناوين بعد</p>
              <button 
                onClick={() => setShowAddAddressForm(true)}
                className="add-address-btn"
              >
                إضافة عنوان جديد
              </button>
            </div>
          )}
        </section>

        {/* Orders Summary Section */}
        <section className="profile-section">
          <h2>طلباتي ({orders.length})</h2>
          {orders.length > 0 ? (
            <div className="orders-summary">
              {orders.slice(-3).map((order) => (
                <div key={order.id} className="order-summary-card">
                  <div className="order-header">
                    <span className="order-number">طلب #{order.number}</span>
                    <span className="order-status">{order.status === 'اتسلم' ? 'تم الاستلام' : order.status}</span>
                  </div>
                  <div className="order-details">
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('ar-EG-u-nu-latn')}</p>
                    <p className="order-total">
                      {order.total ?? order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)} جنيه
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>لم تقم بطلب أي شيء بعد</p>
            </div>
          )}
        </section>

        {/* Subscriptions Summary Section */}
        <section className="profile-section">
          <h2>اشتراكاتي</h2>
          {subscriptions.length > 0 ? (
            <div className="subscriptions-summary">
              {subscriptions.map((subscription) => (
                <div key={subscription.id} className="subscription-card">
                  <div className="subscription-header">
                    <h3>{subscription.name}</h3>
                    <span className={`status-badge ${subscription.status === 'active' ? 'active' : 'inactive'}`}>
                      {subscription.status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </div>
                  <div className="subscription-details">
                    <p className="subscription-price">{subscription.price} جنيه/أسبوع</p>
                    <p className="subscription-date">بداية الاشتراك: {new Date(subscription.startDate).toLocaleDateString('ar-EG-u-nu-latn')}</p>
                    {subscription.status === 'active' && (
                      <p className="next-billing">التجديد التالي: {new Date(subscription.nextBillingDate).toLocaleDateString('ar-EG-u-nu-latn')}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>ليس لديك أي اشتراكات نشطة</p>
            </div>
          )}
        </section>

        {/* Favorites Summary Section */}
        <section className="profile-section">
          <h2>مفضلاتي ({favorites.chefIds.length + favorites.dishes.length})</h2>
          {favorites.dishes.length > 0 ? (
            <div className="favorites-summary">
              <p className="favorites-count">
                لديك {favorites.dishes.length} طبق مفضل و {favorites.chefIds.length} شيف مفضل
              </p>
              <div className="favorites-list">
                {favorites.dishes.slice(0, 5).map((dish, index) => (
                  <div key={index} className="favorite-item">
                    <PinIcon />
                    <span>{dish.dishName}</span>
                  </div>
                ))}
                {favorites.dishes.length > 5 && (
                  <p className="more-favorites">و {favorites.dishes.length - 5} طبق آخر</p>
                )}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>لم تقم بإضافة أي أطباق مفضلة بعد</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;