import { useEffect, useRef, useState } from 'react' // تحديث شعار النشر
import {
  chefs,
  getChefAverageRating,
  getUserReviews,
  type Chef,
  type ChefReview,
} from './data/chefs'
import type { CartItem, Order, FavoritesState } from './types'
import Header from './components/Header'
import Footer from './components/Footer'
import Categories from './components/Categories'
import ChefFilters from './components/sf/ChefFilters'
import FeaturedChefs from './components/FeaturedChefs'
import ChefPage from './components/ChefPage'
import CartPage from './components/CartPage'
import CheckoutPage from './components/CheckoutPage'
import OrdersPage from './components/OrdersPage'
import FavoritesPage from './components/FavoritesPage'
import OffersPage from './components/OffersPage'
import SubscriptionsPage from './pages/SubscriptionsPage'
import JoinChefPage from './pages/JoinChefPage'
import ProfilePage from './pages/ProfilePage'
import NotificationsPage from './pages/NotificationsPage'
import ChefDashboardPage from './pages/ChefDashboardPage'
import OrderTrackingPage from './pages/OrderTrackingPage'
import FaqPage from './pages/FaqPage'
import PackagesPage from './packages/packages-page'
import PointsPage from './pages/PointsPage'
import DishOfTheDayPage from './pages/DishOfTheDayPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ChefsMapPage from './pages/ChefsMapPage'
import TermsPage from './pages/TermsPage'
import ChefsPage from './pages/ChefsPage'
import DishesPage from './pages/DishesPage'
import PrivacyPage from './pages/PrivacyPage'
import ScheduledOrdersPage from './pages/ScheduledOrdersPage'
import { applyPromoCode } from './utils/pricing'
import { demoTransactions, pointsRules, type PointsTransaction } from './data/points'

import { navigate, useHashRoute } from './router'

const RedirectTo = ({ to }: { to: string }) => {
  useEffect(() => {
    navigate(to)
  }, [to])
  return null
}
import './App.css'
import './styles/sofra-pages.css'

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

const getDeliveryMinutes = (deliveryTime: string): number => {
  const numbers = deliveryTime.match(/\d+/g)?.map((number) => Number(number)) ?? []
  return numbers.length > 0 ? numbers[0] : 0
}

const loadFavorites = (): FavoritesState => {
  try {
    const saved = localStorage.getItem('favorites')
    const parsed: unknown = saved ? JSON.parse(saved) : null
    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      Array.isArray((parsed as FavoritesState).chefIds) &&
      Array.isArray((parsed as FavoritesState).dishes)
    ) {
      const state = parsed as FavoritesState
      return {
        chefIds: state.chefIds.filter((id) => typeof id === 'number'),
        dishes: state.dishes.filter(
          (dish) => typeof dish?.chefId === 'number' && typeof dish?.dishName === 'string',
        ),
      }
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return { chefIds: [], dishes: [] }
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [areaFilter, setAreaFilter] = useState('الكل')
  const [sortBy, setSortBy] = useState('none')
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
  const [favorites, setFavorites] = useState<FavoritesState>(loadFavorites)
  const [promoCode, setPromoCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem('promoCode')
    } catch {
      return null
    }
  })
  const [reviewsVersion, setReviewsVersion] = useState(0)
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)
  const toastSeqRef = useRef(0)
  const route = useHashRoute()

  useEffect(() => {
    if (route !== '/') setSearchQuery('')
  }, [route])

  // كائن جديد في كل مرة يعني المؤقت بيبدأ من الأول حتى لو الرسالة اتكررت
  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(null), 2500)
    return () => window.clearTimeout(timeout)
  }, [toast])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('طلباتي', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    if (promoCode) {
      localStorage.setItem('promoCode', promoCode)
    } else {
      localStorage.removeItem('promoCode')
    }
  }, [promoCode])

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
    toastSeqRef.current += 1
    setToast({ id: toastSeqRef.current, message: `تمت إضافة ${dishName} إلى السلة` })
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
    setPromoCode(null)

    const نقاط_المكافأة = Math.floor((order.total ?? 0) / pointsRules.conversionRate)
    if (نقاط_المكافأة > 0) {
      try {
        const saved = localStorage.getItem('معاملات_النقاط')
        const parsed: unknown = saved ? JSON.parse(saved) : null
        const existing: PointsTransaction[] = Array.isArray(parsed) ? (parsed as PointsTransaction[]) : demoTransactions
        const transaction: PointsTransaction = {
          id: `order-${order.id}`,
          orderNumber: order.number,
          date: order.createdAt,
          points: نقاط_المكافأة,
          type: 'اكسبت',
        }
        localStorage.setItem('معاملات_النقاط', JSON.stringify([transaction, ...existing]))
      } catch {
        // تجاهل فشل تخزين النقاط
      }
    }
  }

  const addUserReview = (chefId: number, author: string, rating: number, comment: string) => {
    const allReviews = getUserReviews()
    const key = String(chefId)
    const review: ChefReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      author,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    }
    const next = { ...allReviews, [key]: [...(allReviews[key] ?? []), review] }
    try {
      localStorage.setItem('reviews', JSON.stringify(next))
    } catch {
      // تجاهل فشل التخزين
    }
    setReviewsVersion((version) => version + 1)
  }

  const handleApplyPromo = (code: string): string | null => {
    const applied = applyPromoCode(code)
    if (!applied) return 'الكود غير صحيح'
    setPromoCode(applied)
    return null
  }

  const toggleFavoriteChef = (chefId: number) => {
    setFavorites((current) => {
      const exists = current.chefIds.includes(chefId)
      return {
        chefIds: exists
          ? current.chefIds.filter((id) => id !== chefId)
          : [...current.chefIds, chefId],
        dishes: current.dishes,
      }
    })
  }

  const toggleFavoriteDish = (chefId: number, dishName: string) => {
    setFavorites((current) => {
      const exists = current.dishes.some(
        (dish) => dish.chefId === chefId && dish.dishName === dishName,
      )
      const dishes = exists
        ? current.dishes.filter((dish) => !(dish.chefId === chefId && dish.dishName === dishName))
        : [...current.dishes, { chefId, dishName }]
      return { chefIds: current.chefIds, dishes }
    })
  }

  

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const favoritesCount = favorites.chefIds.length + favorites.dishes.length
  const nextOrderNumber = (() => {
    const maxFromOrders = orders.reduce((max, order) => {
      const match = /SF-(\d+)/.exec(order.number)
      const value = match ? Number(match[1]) : 0
      return Math.max(max, value)
    }, 1000)
    return maxFromOrders + 1
  })()

  const normalizedQuery = normalizeArabic(searchQuery)

  const filteredChefs = chefs
    .filter((chef) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        normalizeArabic(chef.name).includes(normalizedQuery) ||
        normalizeArabic(chef.signatureDish).includes(normalizedQuery) ||
        chef.dishes.some((dish) => normalizeArabic(dish.name).includes(normalizedQuery))

      const matchesSelectedCategory = matchesCategory(chef.signatureDish, selectedCategory)
      const matchesSelectedArea = areaFilter === 'الكل' || chef.area === areaFilter

      return matchesSearch && matchesSelectedCategory && matchesSelectedArea
    })
    .sort((a, b) => {
      if (sortBy === 'rating') {
        return getChefAverageRating(b) - getChefAverageRating(a)
      }
      if (sortBy === 'price') {
        return a.startingPrice - b.startingPrice
      }
      if (sortBy === 'delivery') {
        return getDeliveryMinutes(a.deliveryTime) - getDeliveryMinutes(b.deliveryTime)
      }
      return 0
    })

  const areas = Array.from(new Set(chefs.map((chef) => chef.area)))

  const chefSortBy =
    sortBy === 'delivery' ? 'fastest' : sortBy === 'price' ? 'cheapest' : sortBy === 'rating' ? 'rating' : ''
  const handleChefSort = (value: string) => {
    setSortBy(value === 'fastest' ? 'delivery' : value === 'cheapest' ? 'price' : value)
  }

  const chefMatch = /^\/chef\/(\d+)$/.exec(route)
  const chef: Chef | undefined = chefMatch
    ? chefs.find((candidate) => candidate.id === Number(chefMatch[1]))
    : undefined

  const renderPage = () => {
    if (route === '/favorites') {
      return (
        <FavoritesPage
          favorites={favorites}
          onRemoveChef={toggleFavoriteChef}
          onRemoveDish={toggleFavoriteDish}
          onChefClick={(id) => navigate(`/chef/${id}`)}
          onBrowse={() => navigate('/dishes')}
        />
      )
    }

    if (route === '/offers') {
      return <OffersPage onApplyPromo={handleApplyPromo} />
    }

    if (route === '/cart') {
      return (
        <CartPage
          items={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
          onCheckout={() => navigate('/checkout')}
          promoCode={promoCode}
          onApplyPromo={handleApplyPromo}
          onClearPromo={() => setPromoCode(null)}
          onBrowse={() => navigate('/dishes')}
        />
      )
    }

    if (route === '/chefs') {
      return (
        <ChefsPage
          favorites={favorites}
          onChefClick={(id) => navigate(`/chef/${id}`)}
          onToggleFavoriteChef={toggleFavoriteChef}
        />
      )
    }

    if (route === '/dishes') {
      return <DishesPage onChefClick={(id) => navigate(`/chef/${id}`)} />
    }

    if (route === '/orders') {
      return <OrdersPage orders={orders} onBrowse={() => navigate('/dishes')} />
    }

    if (route === '/scheduled-orders') {
      return <ScheduledOrdersPage />
    }

    if (route === '/track' || route === '/tracking') {
      return <OrderTrackingPage />
    }

    if (route === '/subscriptions') {
      return <SubscriptionsPage />
    }

    if (route === '/join-chef') {
      return <JoinChefPage />
    }

    if (route === '/profile') {
      return <ProfilePage />
    }

    if (route === '/notifications') {
      return <NotificationsPage />
    }

    if (route === '/dashboard') {
      return <RedirectTo to="/chef-dashboard" />
    }

    if (route === '/chef-dashboard') {
      return <ChefDashboardPage />
    }

    if (route === '/privacy') {
      return <PrivacyPage />
    }

    if (route === '/faq') {
      return <FaqPage />
    }

    if (route === '/packages') {
      return <PackagesPage />
    }

    if (route === '/points') {
      return <PointsPage />
    }

    if (route === '/dish-of-the-day') {
      return <DishOfTheDayPage onAddToCart={addToCart} />
    }

    if (route === '/about') {
      return <AboutPage />
    }

    if (route === '/contact') {
      return <ContactPage />
    }

    if (route === '/map') {
      return <ChefsMapPage />
    }

    if (route === '/terms') {
      return <TermsPage />
    }

    if (route === '/checkout') {
      return (
        <CheckoutPage
          items={cart}
          nextOrderNumber={nextOrderNumber}
          onPlaceOrder={placeOrder}
          onBack={() => navigate('/cart')}
          onBrowse={() => navigate('/dishes')}
          promoCode={promoCode}
        />
      )
    }

    if (chef) {
      return (
        <ChefPage
          key={`chef-${chef.id}-${reviewsVersion}`}
          chef={chef}
          onAddToCart={addToCart}
          favorites={favorites}
          onToggleFavoriteChef={toggleFavoriteChef}
          onToggleFavoriteDish={toggleFavoriteDish}
          onAddUserReview={addUserReview}
        />
      )
    }

    return (
      <div className="sf-chefs-page home-page">
        <section className="sf-hero" id="home">
          <span className="sf-orb sf-orb1" aria-hidden="true"></span>
          <span className="sf-orb sf-orb2" aria-hidden="true"></span>
          <span className="sf-orb sf-orb3" aria-hidden="true"></span>
          <h1 className="sf-hero-title">وجبات منزلية طازجة</h1>
          <p className="sf-hero-sub">أكل بيتي من شيفات في منطقتك، يوصلك سخن لحد البيت</p>
          <form
            className="sf-search home-search"
            onSubmit={(event) => event.preventDefault()}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="search"
              placeholder="ابحث عن طبق أو شيف..."
              autoComplete="off"
              aria-label="ابحث عن شيف أو طبق"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type="submit" className="home-search-btn">بحث</button>
          </form>
        </section>

        <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

        <ChefFilters
          areas={['الكل', ...areas]}
          selectedArea={areaFilter}
          onSelectArea={setAreaFilter}
          sortBy={chefSortBy}
          onSelectSort={handleChefSort}
          count={filteredChefs.length}
        />

        {filteredChefs.length > 0 ? (
          <FeaturedChefs
            chefs={filteredChefs}
            favorites={favorites}
            onChefClick={(id) => navigate(`/chef/${id}`)}
            onToggleFavoriteChef={toggleFavoriteChef}
          />
        ) : (
          <section className="empty-state">
            <p>لم نجد شيفاً أو طبقاً مطابقاً لبحثك</p>
          </section>
        )}
      </div>
    )
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} favoritesCount={favoritesCount} />
      <main>{renderPage()}</main>
      <Footer />
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast && (
          <span key={toast.id} className="toast-content">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            <span>{toast.message}</span>
          </span>
        )}
      </div>
    </div>
  )
}

export default App
