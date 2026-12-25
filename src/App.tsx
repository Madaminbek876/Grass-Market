import { useEffect, useRef, useState, type FormEvent } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { CartProvider } from './context/CartContext'
import { useCart } from './context/cartStore'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { categories } from './data/store'
import HomePage from './pages/HomePage/HomePage'
import CatalogPage from './pages/CatalogPage/CatalogPage'
import CategoryPage from './pages/CategoryPage/CategoryPage'
import ProductPage from './pages/ProductPage/ProductPage'
import CartPage from './pages/CartPage/CartPage'
import AccountPage from './pages/AccountPage/AccountPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import natureVideo from './assets/grass/pov-fly-loop.mp4'
import SiteFooter from './components/SiteFooter'
import MobileNav from './components/MobileNav'
import AuthModal from './components/AuthModal'
import SiteLoader from './components/SiteLoader'
import GrassMark from './components/GrassMark'
import HolidayDecor, { HolidayIcicles } from './components/HolidayDecor'
import './App.css'

function CatalogIcon({ type }: { type: string }) {
  const icon = (() => {
    switch (type) {
      case 'home': return <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" /><path d="M9 21v-7h6v7" /></>
      case 'beauty': return <><path d="m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7Z" /></>
      case 'auto': return <><path d="m5 16 1.5-7A2 2 0 0 1 8.5 7h7a2 2 0 0 1 2 2l1.5 7" /><path d="M4 12h16v6H4zM7 18v2m10-2v2M7 15h.01M17 15h.01" /></>
      case 'equipment': return <><path d="M20 5a5 5 0 0 1-6.5 6.5L6 19a2 2 0 0 1-3-3l7.5-7.5A5 5 0 0 1 17 2l-3 3 2 2Z" /></>
      case 'business': return <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2" /></>
      case 'promo': return <><rect x="3" y="9" width="18" height="12" rx="2" /><path d="M12 9v12M3 13h18M12 9c-5 0-7-1-7-3a2 2 0 0 1 4-1c1 1 3 4 3 4Zm0 0c5 0 7-1 7-3a2 2 0 0 0-4-1c-1 1-3 4-3 4Z" /></>
      case 'detailing': return <><path d="M12 3c-5 0-9 4-9 9s4 9 9 9 9-4 9-9" /><path d="m16 3 1.1 2.9L20 7l-2.9 1.1L16 11l-1.1-2.9L12 7l2.9-1.1Z" /><path d="M8 15c1.5 1.5 4.5 2 7 0" /></>
      case 'sets': return <><path d="m3 7 9-4 9 4v10l-9 4-9-4Z" /><path d="m3 7 9 4 9-4M12 11v10" /></>
      default: return <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>
    }
  })()

  return <svg className="catalog-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function Storefront() {
  const { count, notice } = useCart()
  const { language, setLanguage, t } = useLanguage()
  const [menu, setMenu] = useState(false)
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const backgroundVideo = useRef<HTMLVideoElement>(null)
  const navigate = useNavigate()

  const keepMenuOpen = () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current)
    menuCloseTimer.current = null
    setMenu(true)
  }
  const closeMenuSoon = () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current)
    menuCloseTimer.current = setTimeout(() => setMenu(false), 180)
  }

  useEffect(() => () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current)
  }, [])

  useEffect(() => {
    const video = backgroundVideo.current
    if (!video) return
    const startVideo = () => {
      video.playbackRate = 0.62
      void video.play().catch(() => {})
    }
    video.addEventListener('canplay', startVideo)
    video.addEventListener('loadeddata', startVideo)
    startVideo()
    return () => {
      video.removeEventListener('canplay', startVideo)
      video.removeEventListener('loadeddata', startVideo)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled((current) => current ? window.scrollY > 18 : window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : '/catalog')
    setMenu(false)
  }

  return <div className="site-shell">
    <video ref={backgroundVideo} className="site-background-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true"><source src={natureVideo} type="video/mp4" /></video>
    <HolidayDecor />
    <ScrollToTop />
    {notice && <div className="toast" role="status">✓ {notice}</div>}
    <div className={`site-nav${scrolled ? ' is-scrolled' : ''}`}><div className="topline"><div className="topline-language" role="group" aria-label="Sayt tili"><button type="button" className={language === "ru" ? "is-active" : ""} aria-label="Русский язык" aria-pressed={language === "ru"} onClick={() => setLanguage("ru")}><span aria-hidden="true">🇷🇺</span> RU</button><button type="button" className={language === "uz" ? "is-active" : ""} aria-label="O‘zbek tili" aria-pressed={language === "uz"} onClick={() => setLanguage("uz")}><span aria-hidden="true">🇺🇿</span> UZ</button></div><a className="topline-item" href="tel:88005057577"><svg className="topline-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5 10 5l-1.5 3.5a13.5 13.5 0 0 0 7 7L19 14l1.5 3.5-2 2c-1 .9-3.4.2-5.5-.9a17.5 17.5 0 0 1-7.6-7.6C4.3 8.9 3.6 6.5 4.5 5.5l2-2Z" /></svg><span>95 001-77-17&nbsp;&nbsp;99 917-77-07</span></a><a className="topline-item" href="mailto:gs@grass.su"><svg className="topline-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg><span>grass-market@gmail.com</span></a><span className="topline-right"><svg className="topline-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></svg><span>{t('Пн–Сб с 9:00 до 18:30')}</span></span></div>
    <header className="header"><Link className="logo" to="/" onClick={() => setMenu(false)}><GrassMark className="header-grass-mark" /><b className="logo-copy"><strong>GRASS</strong><small>market</small></b></Link><button className="catalog-button" aria-expanded={menu} aria-controls="catalog-menu" onMouseEnter={keepMenuOpen} onMouseLeave={closeMenuSoon} onFocus={keepMenuOpen} onClick={keepMenuOpen}><span>{t('Каталог товаров')}</span><i>☰</i></button><form className="search" role="search" onSubmit={search}><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('Искать на Grass')} aria-label={t('Искать на Grass')} /><button type="submit" aria-label={t('Найти')}>⌕</button></form><button className="account" type="button" onClick={() => { setMenu(false); setAuthOpen(true) }}><span>♙</span><em>{language === "ru" ? <>Вход и<br />регистрация</> : <>Kirish va<br />ro‘yxatdan o‘tish</>}</em></button><Link className="cart" to="/cart" onClick={() => setMenu(false)}><span className="cart-icon"><svg className="cart-symbol" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 5h3l2.2 12h12.2l2.2-8H7" /><circle cx="11" cy="22" r="1.5" /><circle cx="20" cy="22" r="1.5" /></svg><sup>{count}</sup></span><em>{t('Корзина')}<br />{count ? `${count} ${t('товар(а)')}` : t('пуста')}</em></Link></header>
    {menu && <nav id="catalog-menu" className="catalog-menu" aria-label={t('Каталог')} onMouseEnter={keepMenuOpen} onMouseLeave={closeMenuSoon}><Link to="/catalog" onClick={() => setMenu(false)}><CatalogIcon type="all" /><strong>{t('Все товары')}</strong></Link>{categories.map((category) => <Link key={category.slug} to={`/catalog/${category.slug}`} onClick={() => setMenu(false)}><CatalogIcon type={category.slug} /><strong>{t(category.name)}</strong></Link>)}</nav>}<HolidayIcicles /></div>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/catalog/:categorySlug" element={<CategoryPage />} />
      <Route path="/product/:productSlug" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <SiteFooter />
    <MobileNav onAccountClick={() => setAuthOpen(true)} authOpen={authOpen} />
    {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
  </div>
}

export default function App() {
  return <BrowserRouter><LanguageProvider><CartProvider><SiteLoader /><Storefront /></CartProvider></LanguageProvider></BrowserRouter>
}
