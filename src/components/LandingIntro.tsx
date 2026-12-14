import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import '../styles/landing-intro.css'

// Each square in the burst has a permanent home in the 19 × 11 code mark.
const pixels = [
  ...Array.from({ length: 7 }, (_, i) => [-8.5 + Math.abs(i - 3), i - 3, 'primary']),
  ...Array.from({ length: 9 }, (_, i) => [Math.round((4 - i) / 2), i - 4, 'accent']),
  ...Array.from({ length: 7 }, (_, i) => [8.5 - Math.abs(i - 3), i - 3, 'success']),
].map(([x, y, tone], i, all) => ({
  fill: `var(--pixel-${tone})`,
  style: {
    transform: `translate(${x}px, ${y}px)`,
    '--angle': `${(i * 7 % all.length) * 360 / all.length}deg`,
    '--radius': `${14 + i % 5 * 2}px`,
    '--delay': `${330 + i % 4 * 20}ms`,
  } as CSSProperties,
}))

export default function LandingIntro({ full }: { full: boolean }) {
  const icon = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const target = icon.current
    if (!full || !target) return

    // Animate from the viewport center to the real badge, even as web fonts load.
    const measure = () => {
      const box = target.getBoundingClientRect()
      target.style.setProperty('--from-y', `${window.innerHeight / 2 - box.top - box.height / 2}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (target.parentElement) observer.observe(target.parentElement)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [full])

  return (
    <div ref={icon} className="pixel-hero__icon" aria-hidden="true">
      {full && <div className="intro-backdrop" />}
      <div className="intro-stage">
        {full && (
          <>
            <div className="intro-seed" />
            <svg className="intro-ring" viewBox="-50 -50 100 100" fill="none" strokeWidth="10">
              <circle r="40" stroke="var(--pixel-primary)" />
              <circle r="40" stroke="var(--pixel-accent)" strokeDasharray="75 177" />
              <circle r="40" stroke="var(--pixel-success)" strokeDasharray="44 208" strokeDashoffset="-75" />
            </svg>
            <div className="intro-name">
              <span>Dejel</span>
            </div>
          </>
        )}
        <svg className="intro-mark" viewBox="-9.5 -5.5 19 11">
          {pixels.map(({ fill, style }, i) => (
            <g key={i} fill={fill} style={style}>
              {full && <rect className="intro-trail" x="-0.5" y="1.6" width="1" height="1" />}
              <rect x="-1" y="-1" width="2" height="2" />
            </g>
          ))}
        </svg>
      </div>
      {full && <div className="intro-sparks" />}
    </div>
  )
}
