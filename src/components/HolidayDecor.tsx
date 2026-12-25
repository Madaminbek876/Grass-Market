import type { CSSProperties } from 'react'
import snowIcicles from '../assets/grass/holiday-snow-edge.svg'
import candyCane from '../assets/grass/holiday-candy-cane.png'

const flakes = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 73 + 19) % 100}%`,
  size: `${3 + (index * 7) % 7}px`,
  duration: `${10 + (index * 11) % 13}s`,
  delay: `${-((index * 17) % 24)}s`,
  drift: `${((index * 19) % 130) - 65}px`,
  opacity: `${0.42 + (index % 5) * 0.12}`,
  blur: `${index % 4 === 0 ? 1.4 : index % 3 === 0 ? 0.6 : 0}px`,
}))

export function HolidayIcicles() {
  return <div className="holiday-icicles" aria-hidden="true"><img src={snowIcicles} alt="" /></div>
}

export default function HolidayDecor() {
  return <div className="holiday-decor" aria-hidden="true">
    <div className="holiday-snow">{flakes.map((flake, index) => <i key={index} style={{
      '--flake-left': flake.left,
      '--flake-size': flake.size,
      '--flake-duration': flake.duration,
      '--flake-delay': flake.delay,
      '--flake-drift': flake.drift,
      '--flake-opacity': flake.opacity,
      '--flake-blur': flake.blur,
    } as CSSProperties} />)}</div>
    <img className="holiday-cane holiday-cane-left" src={candyCane} alt="" />
    <img className="holiday-cane holiday-cane-right" src={candyCane} alt="" />
  </div>
}
