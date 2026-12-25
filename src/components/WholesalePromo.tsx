import { Link } from 'react-router'
import { products } from '../data/store'
import { useLanguage } from '../context/LanguageContext'

const featured = ['alpi-color-5kg', 'azelit-kitchen-600ml', 'milana-oud-rood-300ml']
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product) => product !== undefined)

export default function WholesalePromo() {
  const { t } = useLanguage()
  return <section id="wholesale" className="wholesale-promo" aria-labelledby="wholesale-title">
    <div className="wholesale-copy">
      <span className="wholesale-eyebrow">{t('Для розничных и оптовых покупателей')}</span>
      <h2 id="wholesale-title">{t('Больше заказ — ')}<em>{t('выгоднее цена')}</em></h2>
      <p>{t('Подберём средства GRASS для магазина, клининга или вашего бизнеса. Напишите нам, чтобы узнать условия оптового заказа.')}</p>
      <div className="wholesale-actions">
        <a className="wholesale-cta" href="https://t.me/Akbar_Grass" target="_blank" rel="noopener noreferrer">{t('Купить оптом')} <span aria-hidden="true">↗</span></a>
        <Link className="wholesale-catalog" to="/catalog">{t('Смотреть каталог')} <span aria-hidden="true">→</span></Link>
      </div>
    </div>
    <div className="wholesale-visual" aria-label="Ассортимент продукции GRASS">
      <span className="wholesale-visual-label">GRASS <small>market</small></span>
      <div className="wholesale-product-set">
        {featured.map((product, index) => <div className={`wholesale-product wholesale-product-${index + 1}`} key={product.slug}>
          <img src={product.photo} alt={product.name} loading="lazy" />
        </div>)}
      </div>
      <span className="wholesale-visual-note">{t('Чистота в каждой детали')}</span>
    </div>
  </section>
}
