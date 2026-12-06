

interface CategoriesProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

const categories = [
  'مشويات',
  'محاشي',
  'حلويات',
  'فطار',
  'أكل صحي',
  'عزومات'
]

const Categories = ({ selectedCategory, onSelectCategory }: CategoriesProps) => {
  return (
    <section className="categories" id="categories">
      <div className="categories-container">
        <h2>تصفح حسب الفئات</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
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