import { useState } from 'react'
import { chefs } from './data/chefs'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedChefs from './components/FeaturedChefs'
import './App.css'

const normalizeArabic = (value: string): string => {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
}

const categoryKeywords: Record<string, string[]> = {
  'الكل': [],
  'مشويات': ['مشويات'],
  'محاشي': ['محشي'],
  'حلويات': ['حلويات'],
  'فطار': ['فطار'],
  'أكل صحي': ['صحي', 'صحيه'],
  'عزومات': ['عزوم']
}

const matchesCategory = (signatureDish: string, selectedCategory: string): boolean => {
  if (selectedCategory === 'الكل') return true
  const keywords = categoryKeywords[selectedCategory] ?? [selectedCategory]
  const normalizedDish = normalizeArabic(signatureDish)
  return keywords.some((keyword) => normalizedDish.includes(normalizeArabic(keyword)))
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')

  const normalizedQuery = normalizeArabic(searchQuery)

  const filteredChefs = chefs.filter((chef) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      normalizeArabic(chef.name).includes(normalizedQuery) ||
      normalizeArabic(chef.signatureDish).includes(normalizedQuery) ||
      chef.dishes.some((dish) => normalizeArabic(dish.name).includes(normalizedQuery))

    const matchesSelectedCategory = matchesCategory(chef.signatureDish, selectedCategory)

    return matchesSearch && matchesSelectedCategory
  })

  return (
    <div className="app">
      <Header />
      <main>
        <Hero searchValue={searchQuery} onSearch={setSearchQuery} />
        <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        {filteredChefs.length > 0 ? (
          <FeaturedChefs chefs={filteredChefs} />
        ) : (
          <section className="empty-state">
            <p>لم نجد شيفاً أو طبقاً مطابقاً لبحثك</p>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App