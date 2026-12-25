import { Link, useSearchParams } from 'react-router'
import ProductCard from '../../components/ProductCard'
import { categories, products } from '../../data/store'
import { useLanguage } from '../../context/LanguageContext'

export default function CatalogPage() {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const query = (params.get('q') || '').trim().toLocaleLowerCase()
  const visible = products.filter((product) => product.name.toLocaleLowerCase().includes(query) || t(product.name).toLocaleLowerCase().includes(query))

  return <main className="inner-page">
    <div className="page-heading"><p>GRASS / {t('Каталог')}</p><h1>{query ? `${t('Результаты поиска: ')}${params.get('q')}` : t('Каталог товаров')}</h1><span>{t('Оригинальная продукция для дома, авто и бизнеса.')}</span></div>
    <nav className="category-chips" aria-label={t('Категории')}><Link to="/catalog" className="active">{t('Все товары')}</Link>{categories.map((category) => <Link key={category.slug} to={`/catalog/${category.slug}`}>{t(category.name)}</Link>)}</nav>
    {visible.length ? <section className="product-grid shop-product-grid">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</section> : <div className="page-panel"><p>{t('По вашему запросу ничего не найдено.')}</p><Link to="/catalog">{t('Показать все товары →')}</Link></div>}
  </main>
}
