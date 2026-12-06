

interface CategoriesProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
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

const Categories = ({ selectedCategory, onSelectCategory }: CategoriesProps) => {
  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      // If clicking the active category, reset to "الكل"
      onSelectCategory('الكل')
    } else {
      // Otherwise, select the clicked category
      onSelectCategory(category)
    }
  }

  return (
    <section className="categories" id="categories">
      <div className="categories-container">
        <h2>تصفح حسب الفئات</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories