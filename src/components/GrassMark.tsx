import roundLogo from '../assets/grass/grass-market-logo-round-concept.png'

export default function GrassMark({ className = '' }: { className?: string }) {
  return <svg className={`grass-mark ${className}`} viewBox="0 20 680 680" aria-hidden="true" focusable="false">
    <image href={roundLogo} width="2172" height="724" />
  </svg>
}
