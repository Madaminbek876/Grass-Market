import { useRef, useState } from 'react'
import { Link } from 'react-router'
import ProductCard from './ProductCard'
import { products, type Product } from '../data/store'
import { useLanguage } from '../context/LanguageContext'
import mymuseGel from '../assets/grass/current-mymuse-pink-gel.jpg'
import mymuseShampoo from '../assets/grass/current-mymuse-pink-shampoo.jpg'
import mymuseMask from '../assets/grass/current-mymuse-hair-mask.jpg'
import mymuseFoam from '../assets/grass/current-mymuse-pink-foam.jpg'
import mymuseBalm from '../assets/grass/current-mymuse-pink-balm.jpg'
import mymuseLarge from '../assets/grass/current-mymuse-pink-1000.jpg'
import liderProducts from '../assets/grass/lider-products-row-1.png'
import liderMoreProducts from '../assets/grass/lider-products-row-2.png'
import kosatkaProducts from '../assets/grass/kosatka-products-cutout.png'
import kosatkaGrayTowel from '../assets/grass/kosatka-gray-towel-cutout.png'

type ShowcaseItem = { name: string; image: string; price?: string; href?: string; crop?: { x: number; width: number }; product?: Product }

const grass: ShowcaseItem[] = products.filter((product) => product.category === 'home').slice(0, 6).map((product) => ({
  name: product.name,
  image: product.photo,
  price: product.price,
  href: `/product/${product.slug}`,
  product,
}))

const brandRows: { title: string; subtitle: string; items: ShowcaseItem[] }[] = [
  { title: 'Бытовая химия GRASS', subtitle: 'Чистота для дома', items: grass },
  { title: 'Уход MYMUSE', subtitle: 'Для волос и тела', items: [
    { name: 'Гель для душа MYMUSE', image: mymuseGel, price: '89.000 UZS' },
    { name: 'Шампунь MYMUSE', image: mymuseShampoo, price: '105.000 UZS' },
    { name: 'Маска для волос MYMUSE SOS', image: mymuseMask, href: '/product/mymuse-hair-mask', product: products.find((product) => product.slug === 'mymuse-hair-mask') },
    { name: 'Пенка MYMUSE', image: mymuseFoam, price: '119.000 UZS' },
    { name: 'Бальзам MYMUSE', image: mymuseBalm, price: '99.000 UZS' },
    { name: 'Средство для ухода MYMUSE, 1 л', image: mymuseLarge, price: '189.000 UZS' },
  ] },
  { title: 'Аксессуары LIDER', subtitle: 'Микрофибра и губки', items: [
    { name: 'Салфетка LIDER Microfibre Cloth', image: liderProducts, crop: { x: 0, width: 390 }, price: '35.000 UZS' },
    { name: 'Губка LIDER SpongeBob', image: liderProducts, crop: { x: 410, width: 330 }, price: '28.000 UZS' },
    { name: 'Микрофибра LIDER Ultra Soft', image: liderProducts, crop: { x: 740, width: 280 }, price: '42.000 UZS' },
    { name: 'Микрофибра LIDER Premium Large', image: liderProducts, crop: { x: 1290, width: 530 }, price: '75.000 UZS' },
    { name: 'Рукавица LIDER Microfiber Mitt', image: liderProducts, crop: { x: 1830, width: 342 }, price: '49.000 UZS' },
    { name: 'Полотенце LIDER Fiber', image: liderMoreProducts, crop: { x: 0, width: 690 }, price: '65.000 UZS' },
  ] },
  { title: 'Микрофибра KOSATKA AVTO', subtitle: 'Уход за автомобилем', items: [
    { name: 'KOSATKA Microfiber Premium', image: kosatkaProducts, crop: { x: 35, width: 435 }, price: '89.000 UZS' },
    { name: 'KOSATKA салфетка для авто', image: kosatkaProducts, crop: { x: 1750, width: 422 }, price: '39.000 UZS' },
    { name: 'KOSATKA варежка из микрофибры', image: kosatkaProducts, crop: { x: 470, width: 380 }, price: '55.000 UZS' },
    { name: 'KOSATKA набор салфеток', image: kosatkaProducts, crop: { x: 850, width: 475 }, price: '79.000 UZS' },
    { name: 'KOSATKA Color Pack', image: kosatkaProducts, crop: { x: 1325, width: 425 }, price: '69.000 UZS' },
    { name: 'KOSATKA Microfiber для ухода', image: kosatkaGrayTowel, price: '45.000 UZS' },
  ] },
]

function BrandRow({ title, subtitle, items }: (typeof brandRows)[number]) {
  const { t } = useLanguage()
  const track = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [showAll, setShowAll] = useState(false)

  const updateProgress = () => {
    const element = track.current
    if (!element) return
    const distance = element.scrollWidth - element.clientWidth
    setProgress(distance > 0 ? element.scrollLeft / distance : 0)
  }

  const move = (direction: number) => track.current?.scrollBy({ left: direction * (track.current.clientWidth * .78), behavior: 'smooth' })

  return <section className="brand-row" aria-label={t(title)}>
    <div className="brand-row-heading"><div><span>{t(subtitle)}</span><h2>{t(title)}</h2></div><div className="brand-row-actions"><button className="brand-row-all" type="button" aria-expanded={showAll} onClick={() => setShowAll((current) => !current)}>{t(showAll ? 'Свернуть' : 'Смотреть все')} <span aria-hidden="true">→</span></button><div className="brand-row-arrows"><button type="button" aria-label={`${t(title)}: ${t('назад')}`} disabled={showAll} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button><button type="button" aria-label={`${t(title)}: ${t('вперёд')}`} disabled={showAll} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button></div></div></div>
    <div className={`brand-row-track${showAll ? ' is-expanded' : ''}`} ref={track} onScroll={updateProgress}>
      {items.map((item, index) => <ShowcaseCard key={item.name} item={item} index={index} collection={title} subtitle={subtitle} />)}
    </div>
    {!showAll && <div className="brand-row-progress" aria-hidden="true"><span style={{ transform: `translateX(${progress * 194}%)` }} /></div>}
  </section>
}

function ShowcaseCard({ item, index, collection, subtitle }: { item: ShowcaseItem; index: number; collection: string; subtitle: string }) {
  const { t } = useLanguage()
  const [favorite, setFavorite] = useState(false)
  const scale = 170 / 724
  if (item.product) return <div className="showcase-slide"><ProductCard product={item.product} /></div>

  const brand = collection.includes('MYMUSE') ? 'MYMUSE' : collection.includes('LIDER') ? 'LIDER' : 'KOSATKA AVTO'
  const articlePrefix = brand === 'MYMUSE' ? 'MY' : brand === 'LIDER' ? 'LD' : 'KA'
  const article = `GM-${articlePrefix}-${String(index + 1).padStart(2, '0')}`
  const image = item.crop
    ? <div className="showcase-photo-crop" role="img" aria-label={t(item.name)} style={{ width: item.crop.width * scale, height: 170 }}><img src={item.image} alt="" loading="lazy" style={{ width: 2172 * scale, height: 170, maxWidth: 'none', left: -item.crop.x * scale }} /></div>
    : <img src={item.image} alt={t(item.name)} loading="lazy" />

  return <div className="showcase-slide"><article className="product shop-product showcase-product">
    <div className="product-art shop-product-art showcase-product-art">
      <button type="button" className="favorite" aria-label={t(favorite ? 'Убрать из избранного' : 'Добавить в избранное')} aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>{favorite ? '♥' : '♡'}</button>
      {item.href ? <Link className="product-photo-link" to={item.href} aria-label={t(item.name)}>{image}</Link> : <div className="product-photo-link">{image}</div>}
    </div>
    <div className="shop-product-body">
      <div className="product-card-topline"><span className="product-brand">{brand}</span><span className="showcase-availability">{t('Временная цена')}</span></div>
      {item.href ? <Link className="product-name" to={item.href}>{t(item.name)}</Link> : <strong className="product-name">{t(item.name)}</strong>}
      <p className="product-description">{t(subtitle)}</p>
      <p className="product-article">{t('Артикул магазина: ')}<strong>{article}</strong></p>
      <div className="product-bottom"><div className="prices"><b>{item.price}</b></div><a className="showcase-inquiry" href={`mailto:grass-market@gmail.com?subject=${encodeURIComponent(`Заказ: ${item.name}`)}`}>{t('Заказать')} <span aria-hidden="true">↗</span></a></div>
    </div>
  </article></div>
}

export default function BrandProductRows() {
  return <div className="brand-rows">{brandRows.map((row) => <BrandRow key={row.title} {...row} />)}</div>
}
