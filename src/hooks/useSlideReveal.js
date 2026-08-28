import { useEffect, useRef } from 'react'

/**
 * Triggers the `.reveal` cascade (see index.css) for whichever slide just
 * became active, instead of an IntersectionObserver — the page no longer
 * scrolls in the normal document sense, so "on screen" simply means "the
 * active slide now."
 */
export function useSlideReveal(activeIndex, innerRefs) {
  const revealed = useRef(new Set())

  useEffect(() => {
    if (revealed.current.has(activeIndex)) return
    const el = innerRefs.current[activeIndex]
    if (!el) return
    const raf = requestAnimationFrame(() => {
      el.querySelectorAll('.reveal').forEach((node) => node.classList.add('in'))
    })
    revealed.current.add(activeIndex)
    return () => cancelAnimationFrame(raf)
  }, [activeIndex, innerRefs])
}
