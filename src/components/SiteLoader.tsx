import { useEffect, useState } from 'react'
import grassLogo from '../assets/grass/grass-market-logo-round-concept.png'
import { useLanguage } from '../context/LanguageContext'

export default function SiteLoader() {
  const { t, tr } = useLanguage()
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>('visible')

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase('leaving'), 3100)
    const removeTimer = window.setTimeout(() => setPhase('gone'), 3600)
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (phase === 'gone') return null

  return <div className={`site-loader${phase === 'leaving' ? ' is-leaving' : ''}`} role="status" aria-live="polite" aria-label={tr('GRASS Market загружается', 'GRASS Market yuklanmoqda')}>
    <div className="site-loader-content">
      <svg className="site-loader-water-logo" viewBox="0 40 280 280" role="img" aria-label="GRASS MARKET logotipi suv bilan to‘lmoqda">
        <defs>
          <clipPath id="site-loader-g-clip"><circle cx="140" cy="180" r="139" /></clipPath>
          <filter id="site-loader-white-mark"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3 -2 0 0 0" /></filter>
        </defs>
        <circle cx="140" cy="180" r="139" fill="rgba(255,255,255,.035)" />
        <g className="site-loader-water-layer" clipPath="url(#site-loader-g-clip)"><path className="site-loader-water-fill" d="M0 125 C22 115 42 135 64 125 S108 115 130 125 S174 135 196 125 S240 115 280 125 V500 H0Z" fill="#16b83e" /></g>
        <image className="site-loader-actual-logo" href={grassLogo} x="-9" y="27" width="918" height="306" clipPath="url(#site-loader-g-clip)" filter="url(#site-loader-white-mark)" />
        <circle className="site-loader-glass-rim" cx="140" cy="180" r="139" fill="none" stroke="#c7ffe2" strokeWidth="2" opacity=".9" />
      </svg>
      <div className="site-loader-wordmark"><strong>GRASS MARKET</strong></div>
      <p>{t('Чистота начинается здесь')}</p>
    </div>
  </div>
}
