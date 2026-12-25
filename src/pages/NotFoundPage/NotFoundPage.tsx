import { Link } from 'react-router'
import { useLanguage } from '../../context/LanguageContext'

export default function NotFoundPage() {
  const { t } = useLanguage()
  return <main className="inner-page"><div className="page-panel account-panel"><h1>{t('Страница не найдена')}</h1><p>{t('Возможно, адрес изменился.')}</p><Link className="detail-buy" to="/">{t('На главную')}</Link></div></main>
}
