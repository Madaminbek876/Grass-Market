import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext'

type FooterIconName = 'home' | 'catalog' | 'store' | 'cart' | 'user' | 'spark' | 'pin' | 'phone' | 'mail' | 'globe' | 'arrow'

export function FooterIcon({ name }: { name: FooterIconName }) {
  const paths: Record<FooterIconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H4V10Z" /><path d="M9 21v-7h6v7" /></>,
    catalog: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    store: <><path d="M3 9h18l-2-5H5L3 9Zm1 0v11h16V9M8 20v-7h8v7" /></>,
    cart: <><path d="M3 5h3l2.2 12h12.2l2.2-8H7" /><circle cx="11" cy="22" r="1" /><circle cx="20" cy="22" r="1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    spark: <><path d="m12 2 2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" /></>,
    pin: <><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M6 3h4l1 5-2 1a15 15 0 0 0 6 6l1-2 5 1v4c0 2-2 3-4 3A16 16 0 0 1 3 7c0-2 1-4 3-4Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18" /></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function SocialIcon({ name }: { name: 'telegram' | 'instagram' | 'facebook' }) {
  if (name === 'telegram') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.4 3.4a1.3 1.3 0 0 0-1.3-.1L2.8 10.2a1.2 1.2 0 0 0 .1 2.3l4.4 1.4 1.5 4.7a1.2 1.2 0 0 0 2 .5l2.4-2.4 4.2 3.1a1.3 1.3 0 0 0 2-.8l2.5-14.3a1.3 1.3 0 0 0-.5-1.3ZM9.5 14l8.6-7.2-6.7 8.4-.7 1.7L9.5 14Z" /></svg>
  if (name === 'instagram') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.7 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2H8.6v3h2.7V21h3.4Z" /></svg>
}

const marqueeItems = ['GRASS MARKET', 'ДЛЯ ДОМА', 'КОСМЕТИКА', 'ДЛЯ АВТО', 'ОБОРУДОВАНИЕ', 'ДЛЯ БИЗНЕСА', 'ДЕТЕЙЛИНГ']

function FooterMarquee() {
  const { t } = useLanguage()
  return <div className="site-footer-marquee" aria-hidden="true"><div className="site-footer-marquee-track">{[0, 1, 2, 3, 4, 5].map((copy) => <span className="site-footer-marquee-set" key={copy}>{marqueeItems.map((item) => <span key={item}>{t(item)}<i>✦</i></span>)}</span>)}</div></div>
}

// eslint-disable-next-line react-refresh/only-export-components
export function scrollToCurrentSection(id: string) {
  if (window.location.pathname !== '/' || window.location.hash !== `#${id}`) return
  if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function SiteFooter() {
  const { t } = useLanguage()
  return <footer className="site-footer">
    <FooterMarquee />
    <div className="site-footer-content">
      <nav className="site-footer-nav" aria-label={t('НАВИГАЦИЯ')}>
        <h2>{t('НАВИГАЦИЯ')}</h2>
        <Link to="/#top" onClick={() => scrollToCurrentSection('top')}><FooterIcon name="home" /><span>{t('Главная')}</span><FooterIcon name="arrow" /></Link>
        <Link to="/#categories" onClick={() => scrollToCurrentSection('categories')}><FooterIcon name="catalog" /><span>{t('Каталог')}</span><FooterIcon name="arrow" /></Link>
        <Link to="/#our-stores-title" onClick={() => scrollToCurrentSection('our-stores-title')}><FooterIcon name="store" /><span>{t('Магазины')}</span><FooterIcon name="arrow" /></Link>
        <Link to="/cart"><FooterIcon name="cart" /><span>{t('Корзина')}</span><FooterIcon name="arrow" /></Link>
        <Link to="/account"><FooterIcon name="user" /><span>{t('Личный кабинет')}</span><FooterIcon name="arrow" /></Link>
        <Link to="/#wholesale" onClick={() => scrollToCurrentSection('wholesale')}><FooterIcon name="spark" /><span>{t('Для бизнеса')}</span><FooterIcon name="arrow" /></Link>
      </nav>
      <div className="site-footer-center">
        <span className="site-footer-eyebrow">GRASS MARKET</span>
        <h2>{t('Чистота начинается здесь')}</h2>
        <p>{t('Товары для дома, автомобиля и бизнеса в одном месте.')}</p>
        <div className="site-footer-actions">
          <a className="site-footer-social" href="https://t.me/moyka_market1" target="_blank" rel="noopener noreferrer" aria-label="GRASS MARKET Telegram"><span className="site-footer-action-icon"><SocialIcon name="telegram" /></span><span><small>TELEGRAM</small><strong>GRASS MARKET</strong></span></a>
          <a className="site-footer-social" href="https://www.instagram.com/grass_uzbekistan?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="GRASS MARKET Instagram"><span className="site-footer-action-icon"><SocialIcon name="instagram" /></span><span><small>INSTAGRAM</small><strong>GRASS MARKET</strong></span></a>
          <div className="site-footer-social"><span className="site-footer-action-icon"><SocialIcon name="facebook" /></span><span><small>FACEBOOK</small><strong>GRASS MARKET</strong></span></div>
        </div>
      </div>
      <div className="site-footer-contact">
        <h2>{t('КОНТАКТЫ')}</h2>
        <Link to="/#our-stores-title" onClick={() => scrollToCurrentSection('our-stores-title')}><FooterIcon name="pin" /><span><small>{t('МАГАЗИНЫ')}</small><strong>{t('Малика · Чиланзар')}</strong></span></Link>
        <a href="tel:+998950017717"><FooterIcon name="phone" /><span><small>{t('ТЕЛЕФОН')}</small><strong>95 001-77-17</strong></span></a>
        <a href="mailto:grass-market@gmail.com"><FooterIcon name="mail" /><span><small>{t('ЭЛЕКТРОННАЯ ПОЧТА')}</small><strong>grass-market@gmail.com</strong></span></a>
        <Link to="/"><FooterIcon name="globe" /><span><small>{t('САЙТ')}</small><strong>GRASS market</strong></span></Link>
      </div>
    </div>
    <FooterMarquee />
  </footer>
}
