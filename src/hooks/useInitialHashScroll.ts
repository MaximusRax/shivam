import { useEffect } from 'react'

/**
 * React renders the sections after the browser's native hash scroll attempt,
 * so deep links like /#projects would otherwise land at the top of the page.
 * Once the sections exist, scroll to the requested one.
 */
export function useInitialHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return

    const scrollToTarget = () => {
      const target = document.getElementById(id)
      if (!target) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    let secondFrame = 0
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(scrollToTarget)
    })

    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
    }
  }, [])
}
