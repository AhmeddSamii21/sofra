import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useHashRoute } from '../router'

const IconHeart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
  </svg>
)

const IconCart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h2l2 11h9l2-8H8" />
    <circle cx="10" cy="20" r="1.3" />
    <circle cx="17" cy="20" r="1.3" />
  </svg>
)

const IconSun = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3V5M12 19V21M5 12H3M21 12H19M5.64 5.64L4.22 4.22M19.78 19.78L18.36 18.36M18.36 5.64L19.78 4.22M4.22 19.78L5.64 18.36M12 7a5 5 0 100 10 5 5 0 000-10z" />
  </svg>
)

const IconMoon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M20 14A8 8 0 019.5 4 8 8 0 1020 14z" />
  </svg>
)

const IconBell = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8" />
    <path d="M13.7 20a2 2 0 01-4 0" />
  </svg>
)

const IconUser = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
  </svg>
)

const IconGrid = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
  </svg>
)

const IconHome = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 11l8-7 8 7M6 10v10h12V10" />
  </svg>
)

const IconChef = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 14a4 4 0 112-7.5 4 4 0 016 0A4 4 0 1117 14v6H7z" />
  </svg>
)

const IconDish = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
  </svg>
)

const IconMail = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
)

const IconPin = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-5.6-7-11a7 7 0 1114 0c0 5.4-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const IconClock = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
)

const IconCrown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8l4.2 4L12 6l4.3 6 4.2-4-1.2 10H4.7z" />
  </svg>
)

const IconChart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h16M7 20v-6M12 20V5M17 20v-9" />
  </svg>
)

const IconQuestion = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.2a2.5 2.5 0 114.9.8c-.3 1.3-2.5 1.7-2.5 3.2" />
    <path d="M12 16.8h.01" />
  </svg>
)

const IconBox = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8l9-4.5L21 8v8l-9 4.5L3 16z" />
    <path d="M3 8l9 4.5L21 8M12 12.5V20" />
  </svg>
)

const IconStar = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />
  </svg>
)

const IconInfo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11.2V16M12 7.8h.01" />
  </svg>
)

const IconDoc = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 3.5h6.5L18 8v12.5H7z" />
    <path d="M13.5 3.5V8H18M9.8 13h5M9.8 16.5h5" />
  </svg>
)

const IconTag = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.6 13.4L12 4.8H4.5v7.5l8.6 8.6a2 2 0 002.8 0l4.7-4.7a2 2 0 000-2.8z" />
    <circle cx="8" cy="8.2" r="1.2" />
  </svg>
)

const IconList = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6h11M9 12h11M9 18h11" />
    <path d="M4 6h.01M4 12h.01M4 18h.01" />
  </svg>
)

const IconCalendarClock = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <path d="M12 13.2v2.3l1.7 1" />
  </svg>
)

const IconShield = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 2.8V11c0 4.8-3 8-7 10-4-2-7-5.2-7-10V5.8z" />
    <path d="M9.3 11.7l2 2 3.6-4" />
  </svg>
)

const IconClose = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

type MoreItem = {
  href: string
  label: string
  icon: ReactNode
  // للجوال فقط: موجودة في ورقة الموبايل بس، ومش بتتكرر في قائمة الديسكتوب
  mobileOnly?: boolean
}

// صفحات «المزيد»: «العروض» للجوال بس لأنه أصلًا في ناف الديسكتوب فوق
const MORE_ITEMS: MoreItem[] = [
  { href: '/offers', label: 'العروض', icon: <IconTag />, mobileOnly: true },
  { href: '/contact', label: 'تواصل', icon: <IconMail /> },
  { href: '/map', label: 'مناطق الشيفات', icon: <IconPin /> },
  { href: '/track', label: 'تتبع الطلب', icon: <IconClock /> },
  { href: '/orders', label: 'طلباتي', icon: <IconList /> },
  { href: '/scheduled-orders', label: 'الطلبات المجدولة', icon: <IconCalendarClock /> },
  { href: '/subscriptions', label: 'الاشتراكات', icon: <IconCrown /> },
  { href: '/join-chef', label: 'انضم كشيف', icon: <IconChef /> },
  { href: '/chef-dashboard', label: 'لوحة الشيف', icon: <IconChart /> },
  { href: '/faq', label: 'الأسئلة الشائعة', icon: <IconQuestion /> },
  { href: '/packages', label: 'الباقات', icon: <IconBox /> },
  { href: '/points', label: 'نقاطي', icon: <IconStar /> },
  { href: '/dish-of-the-day', label: 'طبق اليوم', icon: <IconDish /> },
  { href: '/about', label: 'من نحن', icon: <IconInfo /> },
  { href: '/terms', label: 'الشروط والأحكام', icon: <IconDoc /> },
  { href: '/privacy', label: 'الخصوصية', icon: <IconShield /> },
]

const Header = ({ cartCount, favoritesCount }: { cartCount?: number; favoritesCount?: number }) => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const menuRef = useRef<HTMLDetailsElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const sheetCloseRef = useRef<HTMLButtonElement>(null)
  const route = useHashRoute()

  // الورقة وشريط الجوال بيستخدموا الليستة الكاملة (فيها العروض)
  const isMoreActive =
    MORE_ITEMS.some((item) => route === item.href) || route === '/tracking'

  // ملخص «المزيد» فوق بيستخدم عناصر قائمة الديسكتوب بس (من غير العروض)
  const isDesktopMoreActive =
    MORE_ITEMS.filter((item) => !item.mobileOnly).some((item) => route === item.href) ||
    route === '/tracking'

  useEffect(() => {
    const closeMenu = () => {
      if (menuRef.current) menuRef.current.open = false
      setIsMoreOpen(false)
    }
    window.addEventListener('hashchange', closeMenu)
    return () => window.removeEventListener('hashchange', closeMenu)
  }, [])

  useEffect(() => {
    if (!isMoreOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMoreOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    sheetCloseRef.current?.focus()
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMoreOpen])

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
    if (target === '/track') return route === '/track' || route === '/tracking'
    return route === target
  }

  const activeAria = (target: string) => (isActive(target) ? 'page' : undefined)

  const placePill = (anchor: HTMLAnchorElement | null) => {
    const nav = navRef.current
    const pill = pillRef.current
    if (!nav || !pill || !anchor || !nav.offsetWidth) return
    pill.style.opacity = ''
    pill.style.insetInlineStart = `${nav.offsetWidth - anchor.offsetLeft - anchor.offsetWidth}px`
    pill.style.width = `${anchor.offsetWidth}px`
  }

  const syncPill = () => {
    const nav = navRef.current
    const pill = pillRef.current
    if (!nav || !pill) return
    const current = nav.querySelector<HTMLAnchorElement>('a[aria-current="page"]')
    if (!current && isDesktopMoreActive) {
      pill.style.opacity = '0'
      return
    }
    placePill(current ?? nav.querySelector<HTMLAnchorElement>('a'))
  }

  useEffect(() => {
    syncPill()
    const onResize = () => syncPill()
    window.addEventListener('resize', onResize)
    const fonts = (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts
    fonts?.ready?.then(() => syncPill()).catch(() => {})
    const t = window.setTimeout(syncPill, 120)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(t)
    }
  }, [route])

  const handleMenuMouseOver = (e: React.MouseEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null
    if (anchor && navRef.current?.contains(anchor)) placePill(anchor)
  }

  const handleMenuFocus = (e: React.FocusEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null
    if (anchor && navRef.current?.contains(anchor)) placePill(anchor)
  }

  return (
    <>
      <header className="sf-top">
        <a className="sf-logo" href="#/" aria-label="سفرة">
          <img src={import.meta.env.BASE_URL + 'logo.svg'} alt="" aria-hidden="true" />
          <b>سفرة</b>
        </a>

        <nav
          className="sf-menu"
          id="sf-menu"
          aria-label="التنقل الرئيسي"
          ref={navRef}
          onMouseOver={handleMenuMouseOver}
          onFocus={handleMenuFocus}
          onMouseLeave={syncPill}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) syncPill()
          }}
        >
          <span className="sf-pill" id="sf-pill" ref={pillRef} aria-hidden="true"></span>
          <a href="#/" aria-current={activeAria('/')}>الرئيسية</a>
          <a href="#/chefs" aria-current={activeAria('/chefs')}>الشيفات</a>
          <a href="#/dishes" aria-current={activeAria('/dishes')}>الأطباق</a>
          <a href="#/offers" aria-current={activeAria('/offers')}>عروض</a>
          <a href="#/favorites" aria-current={activeAria('/favorites')}>المفضلة</a>

          <details className="sf-more" ref={menuRef}>
            <summary className={isDesktopMoreActive ? 'sf-more-active' : undefined}>المزيد</summary>
            <ul className="sf-more-menu">
              {MORE_ITEMS.filter((item) => !item.mobileOnly).map((item) => (
                <li key={item.href}>
                  <a href={`#${item.href}`} className={isActive(item.href) ? 'sf-more-link-active' : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <div className="sf-acts">
          <button className="sf-ib" onClick={toggleTheme} aria-label={isDarkMode ? 'تبديل للوضع النهاري' : 'تبديل للوضع الليلي'} type="button">
            {isDarkMode ? <IconSun /> : <IconMoon />}
          </button>
          <a
            className={`sf-ib${isActive('/notifications') ? ' sf-ib-active' : ''}`}
            href="#/notifications"
            aria-label="الإشعارات"
            aria-current={activeAria('/notifications')}
          >
            <IconBell />
          </a>
          <a
            className={`sf-ib${isActive('/profile') ? ' sf-ib-active' : ''}`}
            href="#/profile"
            aria-label="حسابي"
            aria-current={activeAria('/profile')}
          >
            <IconUser />
          </a>
          <a className="sf-ib" href="#/cart" aria-label="السلة" aria-current={activeAria('/cart')}>
            <IconCart />
            {(cartCount ?? 0) > 0 && <span className="sf-badge sf-num sf-bump" key={`cart-${cartCount}`}>{cartCount}</span>}
          </a>
          <a className="sf-ib sf-ib-fav" href="#/favorites" aria-label="المفضلة" aria-current={activeAria('/favorites')}>
            <IconHeart />
            {(favoritesCount ?? 0) > 0 && <span className="sf-badge sf-num sf-bump" key={`fav-${favoritesCount}`}>{favoritesCount}</span>}
          </a>
        </div>
      </header>

      {isMoreOpen && (
        <div className="sf-sheet-backdrop" onClick={() => setIsMoreOpen(false)}>
          <div
            className="sf-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="المزيد"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sf-sheet-head">
              <h2>المزيد</h2>
              <button
                className="sf-sheet-close"
                type="button"
                aria-label="إغلاق"
                ref={sheetCloseRef}
                onClick={() => setIsMoreOpen(false)}
              >
                <IconClose />
              </button>
            </div>
            <div className="sf-sheet-grid">
              {MORE_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={`#${item.href}`}
                  className={`sf-sheet-item${isActive(item.href) ? ' sf-sheet-item-active' : ''}`}
                  aria-current={activeAria(item.href)}
                  onClick={() => setIsMoreOpen(false)}
                >
                  <span className="sf-sheet-icon">{item.icon}</span>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className="sf-dock" aria-label="التنقل">
        <a href="#/" aria-current={activeAria('/')}>
          <span className="sf-ni"><IconHome /></span>
          الرئيسية
        </a>
        <a href="#/chefs" aria-current={activeAria('/chefs')}>
          <span className="sf-ni"><IconChef /></span>
          الشيفات
        </a>
        <a href="#/dishes" aria-current={activeAria('/dishes')}>
          <span className="sf-ni"><IconDish /></span>
          الأطباق
        </a>
        <a href="#/favorites" aria-current={activeAria('/favorites')}>
          <span className="sf-ni"><IconHeart /></span>
          المفضلة
        </a>
        <button
          type="button"
          className={`sf-dock-btn${isMoreActive || isMoreOpen ? ' sf-dock-active' : ''}`}
          aria-expanded={isMoreOpen}
          aria-haspopup="dialog"
          aria-current={isMoreActive ? 'page' : undefined}
          onClick={() => setIsMoreOpen((open) => !open)}
        >
          <span className="sf-ni"><IconGrid /></span>
          المزيد
        </button>
      </nav>
    </>
  )
}

export default Header
