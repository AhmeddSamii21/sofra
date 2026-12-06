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
    cta: 'اكتشف العرض',
  },
]

const OffersPage = ({ onApplyPromo }: OffersPageProps) => {
  const handleApply = (code: string) => {
    onApplyPromo(code)
  }

  return (
    <section className="offers-page">
      <h1 className="offers-title">العروض</h1>
      <p className="offers-subtitle">عروض حصرية على منصتنا لتجربة طعام أصيلة</p>
      <div className="offers-grid">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-card">
            <h2 className="offer-title">{offer.title}</h2>
            <p className="offer-description">{offer.description}</p>
            <div className="offer-footer">
              {offer.code ? (
                <>
                  <span className="offer-code">{offer.code}</span>
                  <button type="button" className="offer-cta" onClick={() => offer.code && handleApply(offer.code)}>
                    {offer.cta}
                  </button>
                </>
              ) : (
                <span className="offer-code">عرض خاص</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OffersPage
