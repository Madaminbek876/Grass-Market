import GrassMark from './GrassMark'
import { useLanguage } from '../context/LanguageContext'

const brands = ['grass', 'mymuse', 'lider', 'kosatka'] as const
const logoStrip = [...brands, ...brands]

function BrandLogo({ brand }: { brand: (typeof brands)[number] }) {
  if (brand === 'grass') return <div className="brand-logo brand-logo-grass"><GrassMark className="brand-grass-mark" /><strong>GRASS</strong></div>
  if (brand === 'mymuse') return <div className="brand-logo brand-logo-mymuse">MYMUSE<span>®</span></div>
  if (brand === 'lider') return <div className="brand-logo brand-logo-lider"><span className="brand-logo-lion" aria-hidden="true">♛</span><strong>LiDER</strong></div>
  return <div className="brand-logo brand-logo-kosatka"><svg viewBox="0 0 42 42" aria-hidden="true"><path d="M4 28c9-1 13-13 21-13 5 0 8 5 13 4-4 4-8 7-14 7-7 0-11 5-20 2Z" fill="currentColor"/><path d="M9 32c8 0 13-5 20-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg><strong>KOSATKA<small>AVTO</small></strong></div>
}

export default function MixedProductCarousel() {
  const { t } = useLanguage()
  return <section className="mixed-carousel" aria-label="Brendlar">
    <div className="mixed-carousel-heading"><div><h2>{t('Бренды')}</h2><span>{t('Проверенные производители')}</span></div></div>
    <div className="mixed-marquee-window" tabIndex={0} aria-label="Brendlar karuseli">
      <div className="mixed-marquee-track">
        {[0, 1].map((copy) => <div className="mixed-marquee-set" key={copy} aria-hidden={copy === 1}>
          {logoStrip.map((brand, index) => <div className="brand-logo-card" key={`${copy}-${brand}-${index}`} aria-label={brand.toUpperCase()}><BrandLogo brand={brand} /></div>)}
        </div>)}
      </div>
    </div>
  </section>
}
