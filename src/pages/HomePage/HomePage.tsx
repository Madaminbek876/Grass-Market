import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router'
import BrandProductRows from '../../components/BrandProductRows'
import MixedProductCarousel from '../../components/MixedProductCarousel'
import OurStores from '../../components/OurStores'
import CategoryGrid from '../../components/CategoryGrid'
import ProductCard from '../../components/ProductCard'
import WholesalePromo from '../../components/WholesalePromo'
import { heroImage, products } from '../../data/store'
import { useLanguage } from '../../context/LanguageContext'
import grassCleanBanner from '../../assets/grass/banner-grass-milana-with-sprays.png'
import mymuseBeautyBanner from '../../assets/grass/banner-mymuse-real-pink-pump.jpg'
import liderCreativeBanner from '../../assets/grass/banner-lider-creative.png'
import kosatkaCreativeBanner from '../../assets/grass/banner-kosatka-creative.png'

const banners = [
  { image: grassCleanBanner, eyebrow: 'GRASS — качество в каждой детали', title: <>Чистота, которая<br />вдохновляет</>, action: 'Смотреть каталог', href: '/catalog' },
  { image: mymuseBeautyBanner, eyebrow: 'MYMUSE BEAUTY', title: <>Красота и уход<br />в каждой детали</>, action: 'Смотреть коллекцию', href: '/catalog/beauty' },
  { image: heroImage, eyebrow: 'LIDER', title: <>Чистота в каждой<br />детали</>, action: 'Смотреть товары', href: '/catalog' },
  { image: kosatkaCreativeBanner, eyebrow: 'KOSATKA AVTO', title: <>Professional<br />microfiber</>, action: 'Смотреть товары', href: '/catalog' },
]

export default function HomePage() {
  const { t } = useLanguage()
  const [activeBanner, setActiveBanner] = useState(0)
  const swipeStart = useRef<number | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setActiveBanner((current) => (current + 1) % banners.length), 5500)
    return () => window.clearInterval(timer)
  }, [])

  const moveBanner = (direction: number) => setActiveBanner((current) => (current + direction + banners.length) % banners.length)
  const startSwipe = (event: PointerEvent<HTMLElement>) => { swipeStart.current = event.clientX }
  const endSwipe = (event: PointerEvent<HTMLElement>) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    if (Math.abs(distance) > 45) moveBanner(distance < 0 ? 1 : -1)
    swipeStart.current = null
  }

  return <main id="top">
    <section className="hero hero-carousel" aria-label="Reklama bannerlari" onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { swipeStart.current = null }}>
      <div className="hero-track" style={{ transform: `translateX(-${activeBanner * 100}%)` }}>
        {banners.map((banner, index) => index === 2 ? <article className="hero-slide lider-slide" key={banner.eyebrow} aria-label="LIDER mahsulotlari reklamasi" style={{ backgroundImage: `linear-gradient(90deg, rgba(5, 7, 6, .55), transparent 45%), url(${liderCreativeBanner})` }}>
          <div className="lider-copy"><span className="lider-kicker">LIDER · MICROFIBER</span><h2>{t('Чистота')}<br /><em>{t('в каждой детали')}</em></h2><p>{t('Салфетки, губки и аксессуары для безупречного ухода за домом и автомобилем.')}</p><Link to="/catalog" className="lider-action">{t('Смотреть товары')} <span aria-hidden="true">→</span></Link></div>
        </article> : index === 3 ? <article className="hero-slide kosatka-slide" key={banner.eyebrow} aria-label="KOSATKA AVTO mahsulotlari reklamasi" style={{ backgroundImage: `linear-gradient(90deg, rgba(1, 14, 32, .68), transparent 43%), url(${kosatkaCreativeBanner})` }}>
          <div className="kosatka-copy"><span className="kosatka-kicker">KOSATKA AVTO</span><h2>PROFESSIONAL<br /><em>MICROFIBER</em></h2><p>{t('Профессиональная микрофибра и аксессуары для ухода за автомобилем.')}</p><Link to="/catalog" className="kosatka-action">{t('Смотреть товары')} <span aria-hidden="true">→</span></Link></div>
        </article> : <article className="hero-slide hero-image-slide" key={banner.eyebrow} aria-label={banner.eyebrow} style={{ backgroundImage: `url(${banner.image})` }}><Link className="hero-shop-link" to={banner.href}>{t('Смотреть товары')} <span aria-hidden="true">→</span></Link></article>)}
      </div>
      <button className="hero-arrow hero-arrow-prev" type="button" aria-label="Oldingi banner" onClick={() => moveBanner(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
      <button className="hero-arrow hero-arrow-next" type="button" aria-label="Keyingi banner" onClick={() => moveBanner(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
      <div className="hero-dots" role="tablist" aria-label="Banner tanlash">{banners.map((banner, index) => <button key={banner.eyebrow} className={index === activeBanner ? 'is-active' : ''} type="button" role="tab" aria-selected={index === activeBanner} aria-label={`${index + 1}-banner`} onClick={() => setActiveBanner(index)} />)}</div>
    </section>
    <CategoryGrid />
    <section className="section-heading"><div><p>{t('Выбирают чаще всего')}</p><h2>{t('Популярные товары')}</h2></div><Link to="/catalog">{t('Смотреть все →')}</Link></section>
    <section className="product-grid shop-product-grid">{products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</section>
    <BrandProductRows />
    <WholesalePromo />
    <MixedProductCarousel />
    <OurStores />
  </main>
}
