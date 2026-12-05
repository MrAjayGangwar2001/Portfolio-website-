import { useEffect } from 'react'
import Lenis from 'lenis'

// Height of the fixed navbar, so anchor jumps don't hide section tops under it
const NAV_OFFSET = -72

/**
 * Buttery smooth wheel scrolling (Lenis) + smooth in-page anchor navigation.
 * Disabled automatically for users who prefer reduced motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const lenis = reduceMotion ? null : new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })
    window.__lenis = lenis

    let raf
    const loop = (time) => {
      lenis?.raf(time)
      raf = requestAnimationFrame(loop)
    }
    if (lenis) raf = requestAnimationFrame(loop)

    // Route every in-page "#section" link through Lenis (with navbar offset)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      const target = id === '#' ? null : document.querySelector(id)
      if (!target) return
      e.preventDefault()
      const offset = id === '#home' ? 0 : NAV_OFFSET
      if (lenis) {
        lenis.scrollTo(id === '#home' ? 0 : target, { offset, duration: 1.2 })
      } else {
        const top = id === '#home' ? 0 : target.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top })
      }
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis?.destroy()
      window.__lenis = null
    }
  }, [])
}
