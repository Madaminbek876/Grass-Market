import { useState, type FocusEvent, type PointerEvent } from 'react'
import branchOne from '../assets/grass/grass-market-branch-1.webp'
import branchTwo from '../assets/grass/grass-market-branch-2.webp'
import { useLanguage } from '../context/LanguageContext'

const stores = [
  { number: '01', name: 'Malika filiali', image: branchOne, latitude: '41.338704', longitude: '69.262198', phone: '+998999177707' },
  { number: '02', name: 'Chilonzor filiali', image: branchTwo, latitude: '41.263776', longitude: '69.221850', phone: '+998950017717' },
]

function StoreCard({ store }: { store: (typeof stores)[number] }) {
  const { tr } = useLanguage()
  const [flipped, setFlipped] = useState(false)
  const name = store.number === '01' ? tr('Филиал Малика', 'Malika filiali') : tr('Филиал Чиланзар', 'Chilonzor filiali')
  const mapEmbed = `https://maps.google.com/maps?q=${store.latitude},${store.longitude}&z=16&output=embed`
  const mapPoint = `${store.longitude},${store.latitude}`
  const yandexMap = `https://yandex.com/maps/?ll=${encodeURIComponent(mapPoint)}&z=16&pt=${encodeURIComponent(mapPoint)}`
  const onPointerEnter = (event: PointerEvent<HTMLElement>) => { if (event.pointerType === 'mouse') setFlipped(true) }
  const onPointerLeave = (event: PointerEvent<HTMLElement>) => { if (event.pointerType === 'mouse') setFlipped(false) }
  const onBlur = (event: FocusEvent<HTMLElement>) => { if (!event.currentTarget.contains(event.relatedTarget)) setFlipped(false) }

  return <article className={`our-store-card${flipped ? ' is-flipped' : ''}`} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
    <div className="our-store-inner">
      <div className="our-store-face our-store-front">
        <div className="our-store-visual"><img src={store.image} alt={tr(`Иллюстрация магазина GRASS Market, ${name}`, `GRASS Market ${name} uchun namunaviy do‘kon tasviri`)} loading="lazy" /><span className="our-store-number">{store.number}</span></div>
        <div className="our-store-details"><div><span>GRASS MARKET</span><h3>{name}</h3></div><button className="our-store-turn" type="button" aria-label={tr(`Посмотреть информацию: ${name}`, `${name} haqida ko‘rish`)} onClick={() => setFlipped(true)}>↗</button></div>
      </div>
      <div className="our-store-face our-store-back our-store-back-with-map">
        <span className="our-store-back-number">{store.number} / GRASS MARKET</span>
        <div className="our-store-back-copy"><span>{tr('НАШИ МАГАЗИНЫ', 'DO‘KONLARIMIZ')}</span><h3>{name}</h3><p>{tr('Познакомьтесь с товарами GRASS Market.', 'GRASS Market mahsulotlari bilan tanishing.')}</p></div>
        <a className="our-store-map" href={yandexMap} target="_blank" rel="noopener noreferrer" aria-label={tr(`Открыть ${name} в Яндекс Картах`, `${name} joylashuvini Yandex Maps’da ochish`)}>
          <iframe src={mapEmbed} title={tr(`${name} на карте`, `${name} joylashuvi xaritada`)} loading="lazy" tabIndex={-1} />
          <span>{tr('Посмотреть на карте ↗', 'Xaritada ko‘rish ↗')}</span>
        </a>
        <div className="our-store-back-actions"><a href={`tel:${store.phone}`}>{tr('Связаться с магазином', 'Do‘kon bilan bog‘lanish')} <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h4l1 5-2 1a15 15 0 0 0 6 6l1-2 5 1v4c0 2-2 3-4 3A16 16 0 0 1 3 7c0-2 1-4 3-4Z" /></svg></a></div>
      </div>
    </div>
  </article>
}

export default function OurStores() {
  const { tr } = useLanguage()
  return <section className="our-stores" aria-labelledby="our-stores-title">
    <div className="our-stores-heading"><div><span>GRASS market</span><h2 id="our-stores-title">{tr('Наши магазины', 'Do‘konlarimiz')}</h2></div><p>{tr('Филиалы GRASS Market', 'GRASS Market filiallari')}</p></div>
    <div className="our-stores-grid">
      {stores.map((store) => <StoreCard store={store} key={store.number} />)}
    </div>
  </section>
}
