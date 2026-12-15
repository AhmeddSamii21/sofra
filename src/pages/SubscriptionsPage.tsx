import { useState } from 'react'
import { subscriptionPlans } from '../data/plans'

interface SubscriptionFormData {
  name: string
  phone: string
  area: string
  plan: number
  startDay: string
}

export default function SubscriptionsPage() {
  const [formData, setFormData] = useState<SubscriptionFormData>({
    name: '',
    phone: '',
    area: '',
    plan: subscriptionPlans[0].id,
    startDay: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'الرجاء إدخال الاسم'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'الرجاء إدخال رقم الهاتف'
    } else if (!/^01[0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = 'رقم الهاتف يجب أن يتكون من 11 رقمًا ويبدأ بـ 01'
    }

    if (!formData.area.trim()) {
      newErrors.area = 'الرجاء إدخال المنطقة'
    }

    if (!formData.plan) {
      newErrors.plan = 'الرجاء اختيار خطة الاشتراك'
    }

    if (!formData.startDay.trim()) {
      newErrors.startDay = 'الرجاء اختيار يوم البدء'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      const selectedPlanData = subscriptionPlans.find(plan => plan.id === formData.plan)
      const subscription = {
        id: Date.now(),
        customerName: formData.name,
        phone: formData.phone,
        area: formData.area,
        planId: formData.plan,
        startDay: formData.startDay,
        name: selectedPlanData?.name ?? 'خطة اشتراك',
        price: selectedPlanData?.price ?? 0,
        status: 'active',
        startDate: new Date().toISOString(),
        nextBillingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString()
      }
      
      const existingSubscriptions = JSON.parse(localStorage.getItem('اشتراكاتي') || '[]')
      existingSubscriptions.push(subscription)
      localStorage.setItem('اشتراكاتي', JSON.stringify(existingSubscriptions))
      
      setIsSubmitted(true)
      setFormData({
        name: '',
        phone: '',
        area: '',
        plan: subscriptionPlans[0].id,
        startDay: ''
      })
    }
  }

  const handleInputChange = (field: keyof SubscriptionFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    const key = String(field)
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }))
    }
  }

  if (isSubmitted) {
    return (
      <div className="subscriptions-page">
        <div className="confirmation-message">
          <svg className="sf-success-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <h1>تم تسجيل الاشتراك بنجاح</h1>
          <p>شكرًا لك، لقد تم حفظ اشتراكك بنجاح. سيتواصل معك فريقنا قريبًا لتأكيد التفاصيل.</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="back-button"
          >
            إضافة اشتراك جديد
          </button>
        </div>
      </div>
    )
  }

  const selectedPlan = subscriptionPlans.find(plan => plan.id === formData.plan)

  return (
    <div className="subscriptions-page">
      <div className="page-header">
        <h1>الاشتراكات الأسبوعية</h1>
        <p>اختر خطة الوجبات المناسبة لك واحصل على وجبات صحية متكاملة</p>
      </div>

      <div className="plans-container sf-stagger">
        {subscriptionPlans.map(plan => (
          <div 
            key={plan.id} 
            className={`plan-card ${formData.plan === plan.id ? 'selected' : ''}`}
            onClick={() => handleInputChange('plan', plan.id)}
          >
            <div className="plan-header">
              <h3>{plan.name}</h3>
              <div className="price">{plan.price} جنيه في الأسبوع</div>
            </div>
            <p className="plan-description">{plan.description}</p>
            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <svg className="plan-feature-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="subscription-form">
        <h2>اكمل بياناتك للاشتراك</h2>
        
        <div className="form-group">
          <label htmlFor="name">الاسم الكامل</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">رقم الهاتف</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={errors.phone ? 'error' : ''}
            placeholder="01xxxxxxxxx"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="area">المنطقة</label>
          <input
            type="text"
            id="area"
            value={formData.area}
            onChange={(e) => handleInputChange('area', e.target.value)}
            className={errors.area ? 'error' : ''}
          />
          {errors.area && <span className="error-message">{errors.area}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="startDay">يوم البدء</label>
          <select
            id="startDay"
            value={formData.startDay}
            onChange={(e) => handleInputChange('startDay', e.target.value)}
            className={errors.startDay ? 'error' : ''}
          >
            <option value="">اختر يوم البدء</option>
            <option value="السبت">السبت</option>
            <option value="الأحد">الأحد</option>
            <option value="الإثنين">الإثنين</option>
            <option value="الثلاثاء">الثلاثاء</option>
            <option value="الأربعاء">الأربعاء</option>
            <option value="الخميس">الخميس</option>
            <option value="الجمعة">الجمعة</option>
          </select>
          {errors.startDay && <span className="error-message">{errors.startDay}</span>}
        </div>

        {selectedPlan && (
          <div className="selected-plan-summary">
            <h3>الخطة المختارة:</h3>
            <p>{selectedPlan.name}</p>
            <p>السعر: {selectedPlan.price} جنيه في الأسبوع</p>
          </div>
        )}

        <button type="submit" className="submit-button">
          اشتراك الآن
        </button>
      </form>
    </div>
  )
}
