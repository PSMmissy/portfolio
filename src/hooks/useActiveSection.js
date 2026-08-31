import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Drives the continuous-scroll experience: the page scrolls natively (no wheel/touch
 * hijack), and this hook just tracks which section currently sits closest to the
 * vertical center of the viewport — for nav highlighting, the status-bar readout, and
 * the dot nav — plus offers a smooth-scroll jump to any section id. Arrow/Page/Home/End
 * still jump a whole section at a time, matching the status bar's "↑↓ NAVIGATE" hint.
 */
export function useActiveSection(ids) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  const scrollToId = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotionRef.current ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  // Detect the motion preference, honor a deep-link hash on load.
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hash = window.location.hash.replace('#', '')
    if (hash && ids.includes(hash)) {
      // rAF: wait one paint so layout has settled before jumping.
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Which section is "active" — the one crossing the vertical center of the viewport.
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return undefined

    const intersecting = new Map(els.map((el) => [el, false]))

    function pickActive() {
      const centerY = window.innerHeight / 2
      let best = null
      let bestDist = Infinity
      for (const el of els) {
        if (!intersecting.get(el)) continue
        const rect = el.getBoundingClientRect()
        const dist = Math.abs(rect.top + rect.height / 2 - centerY)
        if (dist < bestDist) {
          bestDist = dist
          best = el
        }
      }
      if (!best) return
      const idx = els.indexOf(best)
      if (idx === activeIndexRef.current) return
      activeIndexRef.current = idx
      setActiveIndex(idx)
      const id = ids[idx]
      const hash = id === 'top' ? '' : `#${id}`
      window.history.replaceState(null, '', hash || window.location.pathname)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => intersecting.set(entry.target, entry.isIntersecting))
        pickActive()
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  // Arrow / Page / Home / End — jump a whole section at a time on top of free scrolling.
  useEffect(() => {
    function onKeyDown(e) {
      let target = null
      if (['ArrowDown', 'PageDown'].includes(e.key)) target = Math.min(ids.length - 1, activeIndexRef.current + 1)
      else if (['ArrowUp', 'PageUp'].includes(e.key)) target = Math.max(0, activeIndexRef.current - 1)
      else if (e.key === 'Home') target = 0
      else if (e.key === 'End') target = ids.length - 1
      if (target == null) return
      e.preventDefault()
      scrollToId(ids[target])
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [ids, scrollToId])

  return { activeIndex, scrollToId }
}
