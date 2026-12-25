import { Link, useLocation } from 'react-router'
import type { CSSProperties } from 'react'
import { useCart } from '../context/cartStore'
import { useLanguage } from '../context/LanguageContext'
import { FooterIcon, scrollToCurrentSection } from './SiteFooter'

const navIcons = ['home', 'catalog', 'store', 'cart', 'user'] as const

export default function MobileNav({ onAccountClick, authOpen }: { onAccountClick: () => void; authOpen: boolean }) {
  const { pathname, hash } = useLocation()
  const { count } = useCart()
  const { t } = useLanguage()

  const activeIndex = authOpen ? 4
    : pathname === '/cart' ? 3
    : pathname === '/account' ? 4
    : hash === '#our-stores-title' ? 2
    : pathname.startsWith('/catalog') || pathname.startsWith('/product') || hash === '#categories' ? 1
    : 0
  const activeProgress = (activeIndex + 0.5) / 5

  return <nav className="mobile-bottom-nav" aria-label="Mobil navigatsiya" style={{ '--active-progress': activeProgress } as CSSProperties}>
    <span className="mobile-bottom-nav-highlight" aria-hidden="true"><FooterIcon name={navIcons[activeIndex]} /></span>
    <Link to="/#top" className={activeIndex === 0 ? 'is-active' : ''} aria-label={t('Главная')} aria-current={activeIndex === 0 ? 'page' : undefined} onClick={() => scrollToCurrentSection('top')}><FooterIcon name="home" /></Link>
    <Link to="/#categories" className={activeIndex === 1 ? 'is-active' : ''} aria-label={t('Каталог')} aria-current={activeIndex === 1 ? 'page' : undefined} onClick={() => scrollToCurrentSection('categories')}><FooterIcon name="catalog" /></Link>
    <Link to="/#our-stores-title" className={activeIndex === 2 ? 'is-active' : ''} aria-label={t('Магазины')} aria-current={activeIndex === 2 ? 'page' : undefined} onClick={() => scrollToCurrentSection('our-stores-title')}><FooterIcon name="store" /></Link>
    <Link to="/cart" className={activeIndex === 3 ? 'is-active' : ''} aria-label={t('Корзина')} aria-current={activeIndex === 3 ? 'page' : undefined}><FooterIcon name="cart" />{count > 0 && <span className="mobile-bottom-nav-count">{count}</span>}</Link>
    <button type="button" className={activeIndex === 4 ? 'is-active' : ''} aria-label={t('Вход и регистрация')} onClick={onAccountClick}><FooterIcon name="user" /></button>
  </nav>
}
