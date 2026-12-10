interface CategoriesProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
  onRegionSelect?: (region: string) => void
  onSortSelect?: (sort: string) => void
  selectedRegion?: string
  selectedSort?: string
}

const categories = [
  'الكل',
  'مشويات',
  'محاشي',
  'حلويات',
  'فطار',
  'أكل صحي',
  'عزومات'
]

const regions = [
  'كل المناطق',
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'الدقهلية',
  'المنصورة'
]

const sortOptions = [
  'الأعلى تقييماً',
  'الأقل سعراً',
  'الأقرب',
  'الأكثر طلباً'
]

const Categories = ({ 
  selectedCategory, 
  onSelectCategory,
  onRegionSelect,
  onSortSelect,
  selectedRegion = 'كل المناطق',
  selectedSort = 'الأعلى تقييماً'
}: CategoriesProps) => {
  const handleCategoryClick = (category: string) => {
    if (category === 'الكل') {
      onSelectCategory('الكل')
      return
    }

    if (selectedCategory === category) {
      onSelectCategory('الكل')
      return
    }

    onSelectCategory(category)
  }

  return (
    <section className="categories" id="categories">
      <div className="categories-container">
        <h2>تصفح حسب الفئات</h2>
        <div className="pills">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="dropdowns">
          <div className="dd">
            <label>المنطقة</label>
            <select 
              value={selectedRegion}
              onChange={(e) => onRegionSelect?.(e.target.value)}
            >
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
          <div className="dd">
            <label>الترتيب</label>
            <select 
              value={selectedSort}
              onChange={(e) => onSortSelect?.(e.target.value)}
            >
              {sortOptions.map((sort) => (
                <option key={sort} value={sort}>{sort}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Categories