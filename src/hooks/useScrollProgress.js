import { useEffect, useRef } from 'react'

/** Drives a progress bar straight from the scroll position: no React re-renders. */
export function useScrollProgressBar() {
  const barRef = useRef(null)
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const total = document.documentElement.scrollHeight - window.innerHeight
      const p = total > 0 ? window.scrollY / total : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return barRef
}
