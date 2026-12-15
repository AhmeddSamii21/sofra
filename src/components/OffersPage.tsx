import { useState } from 'react'

interface OffersPageProps {
  onApplyPromo: (code: string) => string | null
}

interface Offer {
  id: string
  title: string
  description: string
  code: string | null
  cta: string
}

const offers: Offer[] = [
  {
    id: 'SOFRA10',
    title: 'خصم 10% على أول طلب',
    description: 'خصم 10% على المجموع الفرعي لطلبك الأول عند استخدام الكود الخاص',
    code: 'SOFRA10',
    cta: 'تطبيق الكود',
  },
  {
    id: 'FREEDEL',
    title: 'توصيل مجاني فوق 300 جنيه',
    description: 'عندما يصل مجموع طلبك إلى 300 جنيه أو أكثر يتم تعيين رسوم التوصيل إلى صفر',
    code: 'FREEDEL',
    cta: 'احصل على التوصيل المجاني',
  },
  {
    id: 'عزوم',
    title: 'عرض العزومات',
    description: 'عرض خاص على العزومات العائلية الكبيرة لعشاء العائلات',
    code: null,
    cta: 'شاهد العزومات',
  },
]

const OffersPage = ({ onApplyPromo }: OffersPageProps) => {
  const [appliedCode, setAppliedCode] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const handleApply = (code: string) => {
    const error = onApplyPromo(code)
    if (error) {
      setAppliedCode(null)
      setMessage(error)
      return
    }
    setAppliedCode(code)
    setMessage(`تم تطبيق الكود ${code} بنجاح، وسيظهر الخصم في صفحة السلة.`)
  }

  return (
    <section className="offers-page">
      <h1 className="offers-title">العروض</h1>
      <p className="offers-subtitle">عروض حصرية على منصتنا لتجربة طعام أصيلة</p>
      {message && (
        <p className={`offer-feedback ${appliedCode ? 'success' : 'error'}`} role="status">
          {message}
        </p>
      )}
      <div className="offers-grid">
        {offers.map((offer) => (
          <div key={offer.id} className={`offer-card ${appliedCode === offer.code ? 'is-applied' : ''}`}>
            <h2 className="offer-title">{offer.title}</h2>
            <p className="offer-description">{offer.description}</p>
            <div className="offer-footer">
              {offer.code ? (
                <>
                  <span className="offer-code">{offer.code}</span>{' '}
                  <button type="button" className="offer-cta" onClick={() => handleApply(offer.code!)}>
                    {appliedCode === offer.code ? 'تم التطبيق' : offer.cta}
                  </button>
                </>
              ) : (
                <>
                  <span className="offer-code">عرض خاص</span>{' '}
                  <button type="button" className="offer-cta" onClick={() => { window.location.hash = '#/packages' }}>
                    {offer.cta}
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OffersPage
