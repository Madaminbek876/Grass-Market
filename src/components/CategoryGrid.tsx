import { Link } from 'react-router'
import { categories } from '../data/store'
import { useLanguage } from '../context/LanguageContext'

export default function CategoryGrid() {
  const { t } = useLanguage()
  return <section id="categories" className="category-grid" aria-label={t('Категории')}>
    {categories.slice(0, 4).map((category) => <Link className={`category ${category.slug}`} to={`/catalog/${category.slug}`} key={category.slug}><span className="category-backdrop" style={{ backgroundImage: `url(${category.banner})` }} aria-hidden="true" /><strong>{t(category.name)}</strong><small>{t(category.subtitle)}</small></Link>)}
  </section>
}
