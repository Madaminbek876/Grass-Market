import { Link, useParams } from 'react-router'
import { useCart } from '../../context/cartStore'
import { categories, products } from '../../data/store'
import { useLanguage } from '../../context/LanguageContext'

export default function ProductPage() {
  const { t } = useLanguage()
  const { productSlug } = useParams()
  const product = products.find((item) => item.slug === productSlug)
  const { add } = useCart()
  if (!product) return <main className="inner-page"><div className="page-panel"><h1>{t('Товар не найден')}</h1><Link to="/catalog">{t('Вернуться в каталог →')}</Link></div></main>
  const category = categories.find((item) => item.slug === product.category)

  return <main className="inner-page">
    <nav className="breadcrumbs"><Link to="/">{t('Главная')}</Link> / <Link to="/catalog">{t('Каталог')}</Link> / <Link to={`/catalog/${product.category}`}>{category && t(category.name)}</Link></nav>
    <article className="product-detail page-panel"><div className="detail-photo"><img src={product.photo} alt={t(product.name)} /></div><div className="detail-info"><p className="detail-tag">{product.tag} · {t('В наличии')}</p><h1>{t(product.name)}</h1><p className="detail-article">{t('Артикул магазина: ')}<strong>{product.article}</strong></p><p>{t('Оригинальная продукция GRASS. Для подробной информации о товаре свяжитесь с нами.')}</p><div className="detail-price"><b>{product.price}</b><del>{product.old}</del></div><button className="detail-buy" onClick={() => add(product)}>{t('Добавить в корзину')}</button><Link to="/cart">{t('Перейти в корзину →')}</Link></div></article>
  </main>
}
