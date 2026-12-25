import { Link } from 'react-router'
import { useLanguage } from '../../context/LanguageContext'

export default function AccountPage() {
  const { t } = useLanguage()
  return <main className="inner-page"><div className="page-heading"><p>{t('Личный кабинет')}</p><h1>{t('Вход и регистрация')}</h1></div><div className="page-panel account-panel"><div className="account-symbol">♙</div><h2>{t('Личный кабинет скоро появится')}</h2><p>{t('Мы готовим вход и историю заказов. Пока можно выбрать товары и добавить их в корзину.')}</p><Link className="detail-buy" to="/catalog">{t('Открыть каталог')}</Link></div></main>
}
