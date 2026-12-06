import { useState, useEffect } from 'react'
import { chefs } from './data/chefs'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedChefs from './components/FeaturedChefs'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [filteredChefs, setFilteredChefs] = useState(chefs)

  useEffect(() => {
    let filtered = chefs

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(chef => 
        chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chef.dishes.some(dish => 
          dish.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    // Filter by category (for now we'll just filter by signature dish keywords)
    if (selectedCategory) {
      filtered = filtered.filter(chef =>
        chef.signatureDish.includes(selectedCategory)
      )
    }

    setFilteredChefs(filtered)
  }, [searchQuery, selectedCategory])

  return (
    <div className="app">
      <Header />
      <main>
        <Hero onSearch={setSearchQuery} />
        <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        <FeaturedChefs chefs={filteredChefs} />
      </main>
      <Footer />
    </div>
  )
}

export default App