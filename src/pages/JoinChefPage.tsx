import { useState } from 'react'

interface ChefFormData {
  name: string
  phone: string
  area: string
  specialty: string
  signatureDish: string
  priceRange: string
  bio: string
}

export default function JoinChefPage() {
  const [formData, setFormData] = useState<ChefFormData>({
    name: '',
    phone: '',
    area: '',
    specialty: '',
    signatureDish: '',
    priceRange: '',
    bio: ''
  })
  const [errors, setErrors] = useState<Partial<ChefFormData>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Partial<ChefFormData> = {}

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

    if (!formData.specialty.trim()) {
      newErrors.specialty = 'الرجاء إدخال التخصص'
    }

    if (!formData.signatureDish.trim()) {
      newErrors.signatureDish = 'الرجاء إدخال الطبق المميز'
    }

    if (!formData.priceRange.trim()) {
      newErrors.priceRange = 'الرجاء إدخال نطاق السعر'
    }

    if (!formData.bio.trim()) {
      newErrors.bio = 'الرجاء إدخال السيرة الذاتية القصيرة'
    } else if (formData.bio.length < 20) {
      newErrors.bio = 'السيرة الذاتية يجب أن تحتوي على 20 حرف على الأقل'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      const application = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString()
      }
      
      const existingApplications = JSON.parse(localStorage.getItem('طلبات_انضمام') || '[]')
      existingApplications.push(application)
      localStorage.setItem('طلبات_انضمام', JSON.stringify(existingApplications))
      
      setIsSubmitted(true)
      setFormData({
        name: '',
        phone: '',
        area: '',
        specialty: '',
        signatureDish: '',
        priceRange: '',
        bio: ''
      })
    }
  }

  const handleInputChange = (field: keyof ChefFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  if (isSubmitted) {
    return (
      <div className="join-chef-page">
        <div className="confirmation-message">
          <svg className="sf-success-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <h1>تم إرسال الطلب بنجاح</h1>
          <p>هنكلمك خلال 48 ساعة</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="back-button"
          >
            تقديم طلب جديد
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="join-chef-page">
      <div className="page-header">
        <h1>انضم كشيف</h1>
        <p>نبحث عن أفضل الطهاة للانضمام إلى منصتنا. املأ بياناتك وسنتواصل معك قريباً</p>
      </div>

      <form onSubmit={handleSubmit} className="chef-application-form">
        <div className="form-row">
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
        </div>

        <div className="form-row">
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
            <label htmlFor="specialty">التخصص</label>
            <input
              type="text"
              id="specialty"
              value={formData.specialty}
              onChange={(e) => handleInputChange('specialty', e.target.value)}
              className={errors.specialty ? 'error' : ''}
              placeholder="مثال: مشويات، حلويات، فطار، أكل صحي"
            />
            {errors.specialty && <span className="error-message">{errors.specialty}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="signatureDish">الطبق المميز</label>
            <input
              type="text"
              id="signatureDish"
              value={formData.signatureDish}
              onChange={(e) => handleInputChange('signatureDish', e.target.value)}
              className={errors.signatureDish ? 'error' : ''}
              placeholder="أشهر طبق تقديمه"
            />
            {errors.signatureDish && <span className="error-message">{errors.signatureDish}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="priceRange">نطاق السعر للوجبة</label>
            <input
              type="text"
              id="priceRange"
              value={formData.priceRange}
              onChange={(e) => handleInputChange('priceRange', e.target.value)}
              className={errors.priceRange ? 'error' : ''}
              placeholder="مثال: 100-200 جنيه"
            />
            {errors.priceRange && <span className="error-message">{errors.priceRange}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="bio">السيرة الذاتية القصيرة</label>
          <textarea
            id="bio"
            value={formData.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            className={errors.bio ? 'error' : ''}
            rows={4}
            placeholder="اخبرنا عن خبراتك في الطهي، وسبب رغبتك في الانضمام لمنصتنا"
          />
          {errors.bio && <span className="error-message">{errors.bio}</span>}
        </div>

        <button type="submit" className="submit-button">
          إرسال الطلب
        </button>
      </form>
    </div>
  )
}
