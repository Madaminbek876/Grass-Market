import { useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../context/cartStore'
import { useLanguage } from '../context/LanguageContext'
import { categories, type Product } from '../data/store'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add, items, setQuantity } = useCart()
  const { t } = useLanguage()
  const [favorite, setFavorite] = useState(false)
  const quantity = items[product.slug] || 0
  const description = categories.find((category) => category.slug === product.category)?.subtitle

  const addToCart = () => {
    add(product)
  }

  return <article className="product shop-product">
    <div className="product-art shop-product-art" style={{ background: index % 2 ? '#edf5ee' : '#f7f8f5' }}>
      <span className="sale-pill"><small>{t('СКИДКА')}</small><strong>−20%</strong></span>
      <button className="favorite" aria-label={t(favorite ? 'Убрать из избранного' : 'Добавить в избранное')} aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>{favorite ? '♥' : '♡'}</button>
      <Link className="product-photo-link" to={`/product/${product.slug}`} aria-label={t(product.name)}><img src={product.photo} alt={t(product.name)} /></Link>
    </div>
    <div className="shop-product-body">
      <div className="product-card-topline"><span className="product-brand">{product.tag}</span><span className="product-stock">{t('В наличии')}</span></div>
      <Link className="product-name" to={`/product/${product.slug}`}>{t(product.name)}</Link>
      <p className="product-description">{description && t(description)}</p>
      <p className="product-article">{t('Артикул магазина: ')}<strong>{product.article}</strong></p>
      <div className="product-meta"><span>★ 4.9 <small>{t('(124 отзывов)')}</small></span></div>
      <div className="product-bottom"><div className="prices"><del>{product.old}</del><b>{product.price.replace(/\s*UZS$/, '')}<small> UZS</small></b></div><div className={`cart-control${quantity ? ' is-active' : ''}`}><button className="buy cart-expand cart-add" aria-label={`${t('Добавить в корзину')}: ${t(product.name)}`} aria-hidden={quantity > 0} tabIndex={quantity ? -1 : 0} onClick={addToCart}><span className="cart-button-label">{t('В корзину')}</span><svg className="cart-button-icon" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg></button><div className="cart-stepper" aria-hidden={quantity === 0}><button type="button" aria-label={`${t('Уменьшить количество')}: ${t(product.name)}`} disabled={!quantity} onClick={() => setQuantity(product.slug, quantity - 1)}>−</button><output aria-label={`${t('Количество')}: ${quantity}`}>{quantity || 1}</output><button type="button" aria-label={`${t('Увеличить количество')}: ${t(product.name)}`} disabled={!quantity} onClick={() => setQuantity(product.slug, quantity + 1)}>+</button></div></div></div>
    </div>
  </article>
}
