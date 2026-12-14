import { useEffect, useState } from 'react'

const sessionKey = 'portfolio:intro-seen'
const reducedMotion = '(prefers-reduced-motion: reduce)'

function initialIntro() {
  if (window.location.hash || window.scrollY || window.matchMedia(reducedMotion).matches) {
    return undefined
  }

  try {
    return sessionStorage.getItem(sessionKey) ? 'short' : 'full'
  } catch {
    return 'short'
  }
}

export function useLandingIntro(enabled: boolean) {
  const [intro, setIntro] = useState(() => enabled ? initialIntro() : undefined)

  useEffect(() => {
    if (!enabled || !intro) return

    if (intro === 'full') {
      try {
        sessionStorage.setItem(sessionKey, '1')
      } catch {
        // Storage may be disabled. The entrance still works without it.
      }
    }

    const dismiss = () => setIntro(undefined)
    const motion = window.matchMedia(reducedMotion)
    const events = ['keydown', 'pointerdown', 'scroll', 'hashchange']
    events.forEach(event => window.addEventListener(event, dismiss))
    motion.addEventListener('change', dismiss)
    const timer = window.setTimeout(dismiss, intro === 'full' ? 2350 : 500)

    return () => {
      window.clearTimeout(timer)
      events.forEach(event => window.removeEventListener(event, dismiss))
      motion.removeEventListener('change', dismiss)
    }
  }, [enabled, intro])

  return enabled ? intro : undefined
}
