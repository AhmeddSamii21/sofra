import { useState, useEffect } from 'react';
import './FaqPage.css';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'طلب_وتوصيل' | 'دفع_وخصومات' | 'اشتراكات' | 'شيفات';
}

const FaqPage = () => {
  const [faqs] = useState<FAQItem[]>([
    {
      id: '1',
      question: 'كيف أطلب من سفرة؟',
      answer: 'للطلب من سفرة، اختر الشيف من الصفحة الرئيسية أو صفحة الشيفات، ثم اضغط على الطبق لعرض تفاصيله منبثقة، واضغط زر "أضف إلى السلة". عندما تنتهي من الاختيار، اضغط على "السلة" في رأس الصفحة واتبع الخطوات لاستكمال الطلب.',
      category: 'طلب_وتوصيل'
    },
    {
      id: '2',
      question: 'كم مدة التوصيل؟',
      answer: 'مدة التوصيل عادة ما تتراوح بين 30-45 دقيقة حسب موقعك والطاهي. رسوم التوصيل 20 جنيه، وتصبح مجاناً للطلبات التي تتجاوز 300 جنيه أو عند استخدام كود التوصيل المجاني.',
      category: 'طلب_وتوصيل'
    },
    {
      id: '3',
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'في الوقت الحالي يتم تأكيد الطلب عبر المنصة والدفع نقداً عند الاستلام.',
      category: 'دفع_وخصومات'
    },
    {
      id: '4',
      question: 'كيف يمكنني استخدام كوبونات الخصم؟',
      answer: 'يمكنك إدخال كود الخصم في الصندوق المخصص له في صفحة السلة قبل إتمام الطلب. على سبيل المثال، كود "SOFRA10" يمنحك خصم 10% على طلبك، وكود "FREEDEL" يمنحك توصيلاً مجانياً.',
      category: 'دفع_وخصومات'
    },
    {
      id: '5',
      question: 'ما هي الاشتراكات المتاحة؟',
      answer: 'نقدم ثلاث خطط اشتراك أسبوعية تناسب الأفراد والعائلات، وتشمل توصيلاً مجانياً وتغيير الطلب قبل 24 ساعة. يمكنك اختيار الخطة المناسبة من صفحة الاشتراكات.',
      category: 'اشتراكات'
    },
    {
      id: '6',
      question: 'كيف أضيف طبقاً إلى المفضلة؟',
      answer: 'يمكنك إضافة أي طبق إلى مفضلتك بالنقر على زر "مفضلة" بجانب اسم الطبق. سيتم حفظ الطبق في قسم المفضلات الخاص بك للوصول السريع لاحقاً.',
      category: 'طلب_وتوصيل'
    },
    {
      id: '7',
      question: 'كيف أكتب تقييمي للطاهي؟',
      answer: 'يمكنك تقييم الطاهي من صفحة الشيف الخاصة به بعد تجربة أطباقه. اختر عدد النجوم من 1 إلى 5 واكتب تعليقك ليظهر تقييمك لباقي المستخدمين.',
      category: 'دفع_وخصومات'
    },
    {
      id: '8',
      question: 'كيف أصبح طاهياً في سفرة؟',
      answer: 'للتسجيل كشيف في سفرة، املأ نموذج التسجيل المتاح في صفحة "انضم كشيف". ستحتاج إلى تقديم وثائق تثبت خبراتك في الطهي ومعلومات عن مطبخك.',
      category: 'شيفات'
    },
    {
      id: '9',
      question: 'كيف أتابع طلبي؟',
      answer: 'يمكنك متابعة طلبك من صفحة "تتبع الطلب" في حسابك. ستجد معلومات عن حالة طلبك ومراحل التحضير والتوصيل.',
      category: 'طلب_وتوصيل'
    },
    {
      id: '10',
      question: 'كيف يمكنني إلغاء طلبي؟',
      answer: 'يمكنك طلب إلغاء الطلب بالتواصل معنا عبر صفحة التواصل في أقرب وقت. إذا لم يبدأ الطاهي في تحضير الطلب يمكن إلغاؤه دون رسوم، وبعد بدء التحضير قد لا يكون الإلغاء ممكناً.',
      category: 'طلب_وتوصيل'
    }
  ]);

  const [filteredFaqs, setFilteredFaqs] = useState<FAQItem[]>(faqs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Categories for filtering
  const categories = [
    { id: 'الكل', name: 'الكل' },
    { id: 'طلب_وتوصيل', name: 'الطلب والتوصيل' },
    { id: 'دفع_وخصومات', name: 'الدفع والخصومات' },
    { id: 'اشتراكات', name: 'الاشتراكات' },
    { id: 'شيفات', name: 'الشيفات' }
  ];

  // Filter FAQs based on search term and category
  useEffect(() => {
    let result = faqs;

    // Filter by search term
    if (searchTerm) {
      result = result.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'الكل') {
      result = result.filter(faq => faq.category === selectedCategory);
    }

    setFilteredFaqs(result);
  }, [searchTerm, selectedCategory, faqs]);

  const toggleAccordion = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const handleBackToHome = () => {
    window.location.hash = '#/';
  };

  return (
    <div className="faq-page">
      <div className="faq-container">
        <div className="faq-header">
          <h1>الأسئلة الشائعة</h1>
          <p>إجابات لأهم الأسئلة حول سفرة</p>
        </div>

        {/* Search Box */}
        <div className="search-box">
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="ابحث عن سؤال..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="faq-accordion">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => (
              <div key={faq.id} className="faq-item">
                <button
                  className={`faq-question ${expandedId === faq.id ? 'expanded' : ''}`}
                  onClick={() => toggleAccordion(faq.id)}
                >
                  <span className="question-text">{faq.question}</span>
                  <svg
                    className={`chevron ${expandedId === faq.id ? 'rotated' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedId === faq.id && (
                  <div className="faq-answer show">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>لم يتم العثور على نتائج مطابقة لبحثك</p>
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="help-section">
          <p>لسه عندك سؤال؟</p>
          <button className="help-button" onClick={handleBackToHome}>
            العودة للرئيسية
          </button>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;