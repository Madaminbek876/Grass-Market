import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../context/cartStore'
import { useLanguage } from '../../context/LanguageContext'

const formatPrice = (amount: number) => `${amount.toLocaleString('ru-RU').replace(/\s/g, '.')} UZS`
const priceNumber = (price: string) => Number(price.replace(/\D/g, ''))

function TrashIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M10 4h4m-8 3 1 13h10l1-13M10 11v6m4-6v6" /></svg>
}

export default function CartPage() {
  const { lines, count, remove, setQuantity } = useCart()
  const { t } = useLanguage()
  const [excluded, setExcluded] = useState<string[]>([])
  const [delivery, setDelivery] = useState<'pickup' | 'courier'>('pickup')
  const [asideHeight, setAsideHeight] = useState(0)
  const asideRef = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const aside = asideRef.current
    if (!aside) return
    const updateHeight = () => setAsideHeight(Math.ceil(aside.getBoundingClientRect().height))
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(aside)
    return () => observer.disconnect()
  }, [lines.length])
  const selectedLines = lines.filter(({ product }) => !excluded.includes(product.slug))
  const selectedCount = selectedLines.reduce((sum, { quantity }) => sum + quantity, 0)
  const selectedTotal = selectedLines.reduce((sum, { product, quantity }) => sum + priceNumber(product.price) * quantity, 0)
  const selectedOriginalTotal = selectedLines.reduce((sum, { product, quantity }) => sum + priceNumber(product.old) * quantity, 0)
  const allSelected = lines.length > 0 && selectedLines.length === lines.length

  const toggleSelection = (slug: string) => setExcluded(current => current.includes(slug) ? current.filter(item => item !== slug) : [...current, slug])

  return <main className="inner-page cart-page cart-showcase-page">
    <div className="cart-showcase-heading"><div><span>{t('ВАШИ ПОКУПКИ')}</span><h1>{t('Моя корзина')} <small>{count} {t('товар(а)')}</small></h1></div><Link to="/catalog">{t('Продолжить покупки')} <span aria-hidden="true">↗</span></Link></div>
    {lines.length ? <div className="cart-showcase-layout">
      <section className="cart-showcase-products" aria-label={t('Товары в корзине')} style={asideHeight ? { '--cart-aside-height': `${asideHeight}px` } as CSSProperties : undefined}>
        <div className="cart-showcase-toolbar"><label><input type="checkbox" checked={allSelected} onChange={() => setExcluded(allSelected ? lines.map(({ product }) => product.slug) : [])} /> {t('Выбрать все товары')}</label><span>{selectedCount} {t('выбрано')}</span></div>
        <div className="cart-showcase-list">
          {lines.map(({ product, quantity }) => <article className={`cart-showcase-item${excluded.includes(product.slug) ? ' is-unselected' : ''}`} key={product.slug}>
            <Link className="cart-showcase-image" to={`/product/${product.slug}`} aria-label={t(product.name)}><span className="cart-showcase-sale">−{Math.round((1 - priceNumber(product.price) / priceNumber(product.old)) * 100)}%</span><img src={product.photo} alt={t(product.name)} /></Link>
            <div className="cart-showcase-item-main">
              <div className="cart-showcase-labels"><span className="cart-showcase-tag">{product.tag}</span><span className="cart-showcase-stock">● {t('В наличии')}</span></div>
              <Link className="cart-showcase-name" to={`/product/${product.slug}`}>{t(product.name)}</Link>
              <span className="cart-showcase-article">{t('Артикул: ')}{product.article}</span>
              <div className="cart-showcase-unit"><span>{t('Цена за 1 шт')}</span><strong>{product.price}</strong><del>{product.old}</del></div>
            </div>
            <div className="cart-showcase-item-side">
              <div className="cart-showcase-quantity"><span>{t('Количество')}</span><div className="cart-showcase-stepper" aria-label={`${t('Количество')}: ${quantity}`}><button type="button" onClick={() => setQuantity(product.slug, quantity - 1)} aria-label={`${t('Уменьшить количество')}: ${t(product.name)}`}>−</button><output>{quantity}</output><button type="button" onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${t('Увеличить количество')}: ${t(product.name)}`}>+</button></div></div>
              <div className="cart-showcase-price"><span>{t('Сумма')}</span><strong>{formatPrice(priceNumber(product.price) * quantity)}</strong><del>{formatPrice(priceNumber(product.old) * quantity)}</del></div>
              <div className="cart-showcase-item-tools"><label className="cart-showcase-select"><input type="checkbox" checked={!excluded.includes(product.slug)} onChange={() => toggleSelection(product.slug)} aria-label={`${t('Выбрать')}: ${t(product.name)}`} /><span>{t('В заказе')}</span></label><button type="button" onClick={() => remove(product.slug)} aria-label={`${t('Удалить')}: ${t(product.name)}`}><TrashIcon /></button></div>
            </div>
          </article>)}
        </div>
        <button className="cart-showcase-clear" type="button" disabled={selectedLines.length === 0} onClick={() => selectedLines.forEach(({ product }) => remove(product.slug))}>{t('Удалить выбранные')}</button>
      </section>
      <aside className="cart-showcase-aside" aria-label={t('Сведения о заказе')} ref={asideRef}>
        <div className="cart-showcase-panel cart-showcase-order">
          <h2>{t('Ваш заказ')}</h2>
          <div className="cart-showcase-order-line"><span>{t('Товары: ')}{selectedCount} {t('шт')}</span><strong>{formatPrice(selectedOriginalTotal)}</strong></div>
          <div className="cart-showcase-order-line"><span>{t('Скидка')}</span><strong className="discount">−{formatPrice(selectedOriginalTotal - selectedTotal)}</strong></div>
          <div className="cart-showcase-order-total"><span>{t('Итого')}</span><strong>{formatPrice(selectedTotal)}</strong></div>
          <p>{t('Стоимость доставки уточняется при оформлении заказа.')}</p>
        </div>
        <div className="cart-showcase-panel cart-showcase-delivery">
          <h2>{t('Способ получения')}</h2>
          <div className="cart-showcase-delivery-tabs" role="group" aria-label={t('Способ получения')}><button type="button" className={delivery === 'pickup' ? 'active' : ''} onClick={() => setDelivery('pickup')}>{t('Самовывоз')}</button><button type="button" className={delivery === 'courier' ? 'active' : ''} onClick={() => setDelivery('courier')}>{t('Доставка')}</button></div>
          {delivery === 'pickup' ? <div className="cart-showcase-pickup"><span>{t('Заберите заказ в удобном филиале')}</span><a href="/#our-stores-title">{t('Посмотреть магазины')} <span aria-hidden="true">↗</span></a></div> : <div className="cart-showcase-address"><label>{t('Адрес доставки')}<input type="text" placeholder={t('Улица, дом')} /></label><div><label>{t('Кв./офис')}<input type="text" /></label><label>{t('Подъезд')}<input type="text" /></label></div><div><label>{t('Этаж')}<input type="text" /></label><label>{t('Домофон')}<input type="text" /></label></div></div>}
        </div>
        <button className="cart-showcase-checkout" type="button" disabled>{t('Оформить заказ')}</button>
        <p className="cart-showcase-checkout-note">{t('Оформление заказа будет доступно после подключения магазина.')}</p>
      </aside>
    </div> : <div className="cart-empty-state"><h2>{t('Корзина пока пуста')}</h2><p>{t('Выберите товары в каталоге, и они появятся здесь.')}</p><Link to="/catalog">{t('Перейти в каталог')} <span aria-hidden="true">→</span></Link></div>}
  </main>
}
