import { Link, useParams } from 'react-router'
import ProductCard from '../../components/ProductCard'
import { categories, products } from '../../data/store'
import { useLanguage } from '../../context/LanguageContext'

export default function CategoryPage() {
  const { t } = useLanguage()
  const { categorySlug } = useParams()
  const category = categories.find((item) => item.slug === categorySlug)
  if (!category) return <main className="inner-page"><div className="page-panel"><h1>{t('Категория не найдена')}</h1><Link to="/catalog">{t('Вернуться в каталог →')}</Link></div></main>
  const visible = products.filter((product) => product.category === category.slug || (category.slug === 'detailing' && ['active-foam-pink-6kg', 'interior-kit'].includes(product.slug)) || (category.slug === 'sets' && ['interior-kit', 'eva-flower-5kg'].includes(product.slug)))

  return <main className="inner-page">
    <div className="page-heading"><p><Link to="/catalog">{t('Каталог')}</Link> / {t(category.name)}</p><h1>{t(category.name)}</h1><span>{t(category.subtitle)}</span></div>
    <nav className="category-chips" aria-label={t('Категории')}><Link to="/catalog">{t('Все товары')}</Link>{categories.map((item) => <Link className={item.slug === category.slug ? 'active' : ''} key={item.slug} to={`/catalog/${item.slug}`}>{t(item.name)}</Link>)}</nav>
    {visible.length ? <section className="product-grid shop-product-grid">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</section> : <div className="page-panel"><p>{t('Товары этой категории скоро появятся.')}</p><Link to="/catalog">{t('Посмотреть весь каталог →')}</Link></div>}
  </main>
}
