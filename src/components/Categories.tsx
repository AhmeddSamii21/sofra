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
    <section className="categories home-categories" id="categories">
      <div className="categories-container">
        <h2>تصفح حسب الفئات</h2>
        <div className="pills">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`pill ${selectedCategory === category ? 'active' : ''}`}
              aria-pressed={selectedCategory === category}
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
