import { useEffect, useState } from 'react'

export function useScrollSpy(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const probe = window.scrollY + Math.min(window.innerHeight * 0.32, 280)
      let next = ''

      for (const id of ids) {
        const section = document.getElementById(id)
        if (
          section &&
          section.offsetTop <= probe &&
          section.offsetTop + section.offsetHeight > probe
        ) {
          next = id
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4

      if (nearBottom) {
        next = ids[ids.length - 1] ?? next
      }

      setActiveId(next)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return activeId
}
