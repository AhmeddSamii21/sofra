import { useRef, useState, useEffect } from 'react'
import { useHashRoute } from '../router'

const Header = ({ cartCount, favoritesCount }: { cartCount?: number; favoritesCount?: number }) => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const menuRef = useRef<HTMLDetailsElement>(null)
  const route = useHashRoute()

  useEffect(() => {
    const closeMenu = () => {
      if (menuRef.current) menuRef.current.open = false
    }
    window.addEventListener('hashchange', closeMenu)
    return () => window.removeEventListener('hashchange', closeMenu)
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      setIsDarkMode(true)
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)

    if (newTheme) {
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem('theme', 'light')
    }
  }

  const isActive = (target: string): boolean => {
    if (target === '/') return route === '/'
    if (target === '/chefs') return route === '/chefs' || route.startsWith('/chef/')
    return route === target
  }

  const activeClass = (target: string) => (isActive(target) ? 'active' : undefined)
  const activeAria = (target: string) => (isActive(target) ? 'page' : undefined)

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <img src={import.meta.env.BASE_URL + 'logo.svg'} alt="سفرة" className="logo-image" />
          <span className="logo-text">سفرة</span>
        </div>

        <nav aria-label="التنقل الرئيسي">
          <ul className="nav">
            <li>
              <a href="#/" className={activeClass('/')} aria-current={activeAria('/')}>
                الرئيسية
              </a>
            </li>
            <li>
              <a href="#/chefs" className={activeClass('/chefs')} aria-current={activeAria('/chefs')}>
                الشيفات
              </a>
            </li>
            <li>
              <a href="#/dishes" className={activeClass('/dishes')} aria-current={activeAria('/dishes')}>
                الأطباق
              </a>
            </li>
            <li>
              <a href="#/contact" className={activeClass('/contact')} aria-current={activeAria('/contact')}>
                تواصل
              </a>
            </li>
            <li>
              <a href="#/map" className={activeClass('/map')} aria-current={activeAria('/map')}>
                مناطق الشيفات
              </a>
            </li>
            <li>
              <a href="#/offers" className={activeClass('/offers')} aria-current={activeAria('/offers')}>
                عروض
              </a>
            </li>
            <li>
              <a
                href="#/favorites"
                className={`favorites-link ${activeClass('/favorites') ?? ''}`.trim()}
                aria-current={activeAria('/favorites')}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                المفضلة
                {(favoritesCount ?? 0) > 0 && <span className="favorites-badge">{favoritesCount}</span>}
              </a>
            </li>
            <li>
              <a
                href="#/cart"
                className={`cart-link ${activeClass('/cart') ?? ''}`.trim()}
                aria-current={activeAria('/cart')}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l1.65 2.67a2 2 0 0 0 2.65 1.33H17a2 2 0 0 0 2-1.61l1.74-8.16A2 2 0 0 0 20.4 5H6.4a2 2 0 0 0-1.94 1.74z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {(cartCount ?? 0) > 0 && <span className="cart-badge">{cartCount}</span>}
              </a>
            </li>
            <li className="nav-more">
              <details ref={menuRef}>
                <summary>المزيد</summary>
                <ul className="nav-menu">
                  <li><a href="#/profile">حسابي</a></li>
                  <li><a href="#/track">تتبع الطلب</a></li>
                  <li><a href="#/notifications">الإشعارات</a></li>
                  <li><a href="#/subscriptions">الاشتراكات</a></li>
                  <li><a href="#/join-chef">انضم كشيف</a></li>
                  <li><a href="#/chef-dashboard">لوحة الشيف</a></li>
                  <li><a href="#/faq">الأسئلة الشائعة</a></li>
                  <li><a href="#/packages">الباقات</a></li>
                  <li><a href="#/points">نقاطي</a></li>
                  <li><a href="#/dish-of-the-day">طبق اليوم</a></li>
                  <li><a href="#/about">من نحن</a></li>
                  <li><a href="#/terms">الشروط والأحكام</a></li>
                </ul>
              </details>
            </li>
          </ul>
        </nav>

        <button className="theme-toggle" onClick={toggleTheme} aria-label={isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}>
          {isDarkMode ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 3V5M12 19V21M5 12H3M21 12H19M5.64 5.64L4.22 4.22M19.78 19.78L18.36 18.36M18.36 5.64L19.78 4.22M4.22 19.78L5.64 18.36M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
