import { useEffect, useState } from 'react'
import { chefs, type Chef } from './data/chefs'
import type { CartItem, Order } from './types'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedChefs from './components/FeaturedChefs'
import ChefPage from './components/ChefPage'
import CartPage from './components/CartPage'
import CheckoutPage from './components/CheckoutPage'
import OrdersPage from './components/OrdersPage'
import { navigate, useHashRoute } from './router'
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
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cart')
      const parsed: unknown = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? (parsed as CartItem[]) : []
    } catch {
      return []
    }
  })
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('طلباتي')
      const parsed: unknown = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? (parsed as Order[]) : []
    } catch {
      return []
    }
  })
  const route = useHashRoute()

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('طلباتي', JSON.stringify(orders))
  }, [orders])

  const addToCart = (chefId: number, dishName: string, quantity: number) => {
    setCart((current) => {
      const existingItem = current.find(
        (item) => item.chefId === chefId && item.dishName === dishName,
      )
      if (existingItem) {
        return current.map((item) =>
          item.chefId === chefId && item.dishName === dishName
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }
      return [...current, { chefId, dishName, quantity }]
    })
  }

  const updateQuantity = (chefId: number, dishName: string, quantity: number) => {
    setCart((current) =>
      current.map((item) =>
        item.chefId === chefId && item.dishName === dishName ? { ...item, quantity } : item,
      ),
    )
  }

  const removeItem = (chefId: number, dishName: string) => {
    setCart((current) =>
      current.filter((item) => !(item.chefId === chefId && item.dishName === dishName)),
    )
  }

  const placeOrder = (order: Order) => {
    setOrders((current) => [...current, order])
    setCart([])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const nextOrderNumber = 1000 + orders.length + 1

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

  const chefMatch = /^\/chef\/(\d+)$/.exec(route)
  const chef: Chef | undefined = chefMatch
    ? chefs.find((candidate) => candidate.id === Number(chefMatch[1]))
    : undefined

  const renderPage = () => {
    if (route === '/cart') {
      return (
        <CartPage
          items={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
          onCheckout={() => navigate('/checkout')}
        />
      )
    }

    if (route === '/orders') {
      return <OrdersPage orders={orders} />
    }

    if (route === '/checkout') {
      return (
        <CheckoutPage
          items={cart}
          nextOrderNumber={nextOrderNumber}
          onPlaceOrder={placeOrder}
          onBack={() => navigate('/cart')}
        />
      )
    }

    if (chef) {
      return <ChefPage chef={chef} onAddToCart={addToCart} />
    }

    return (
      <>
        <Hero searchValue={searchQuery} onSearch={setSearchQuery} />
        <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        {filteredChefs.length > 0 ? (
          <FeaturedChefs chefs={filteredChefs} onChefClick={(id) => navigate(`/chef/${id}`)} />
        ) : (
          <section className="empty-state">
            <p>لم نجد شيفاً أو طبقاً مطابقاً لبحثك</p>
          </section>
        )}
      </>
    )
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  )
}

export default App
