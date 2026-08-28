import { useCallback, useEffect, useRef, useState } from 'react'

const TRANSITION_MS = 700
const SWIPE_THRESHOLD = 50

/**
 * Drives a full-page, one-slide-per-scroll experience: wheel/touch/keyboard
 * each move exactly one slide, the outgoing slide moves fully off-screen,
 * and a slide taller than the viewport still scrolls normally inside itself
 * (a page change only fires once that inner scroll hits its edge).
 *
 * Respects prefers-reduced-motion by not hijacking scroll at all — the
 * stylesheet falls back to a normal stacked, natively-scrollable page in
 * that case (see index.css), so this hook simply becomes a no-op there.
 */
export function usePagedSlides(ids) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const lockedRef = useRef(false)
  const innerRefs = useRef([])
  const touchStartY = useRef(null)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  const setInnerRef = useCallback((index, el) => {
    innerRefs.current[index] = el
  }, [])

  const goTo = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(ids.length - 1, index))
      if (clamped === activeIndexRef.current) return
      activeIndexRef.current = clamped
      setActiveIndex(clamped)
      const id = ids[clamped]
      const hash = id === 'top' ? ' ' : `#${id}`
      window.history.replaceState(null, '', hash.trim() ? hash : window.location.pathname)

      if (reducedMotionRef.current) {
        // No paging hijack in this mode (see index.css) — the page is a normal stacked
        // document, so a nav click has to move the viewport itself.
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
        return
      }
      lockedRef.current = true
      window.setTimeout(() => {
        lockedRef.current = false
      }, TRANSITION_MS)
    },
    [ids]
  )

  const goToId = useCallback((id) => goTo(ids.indexOf(id)), [ids, goTo])

  // Honor a deep link / refresh on a hash, and detect the motion preference once.
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hash = window.location.hash.replace('#', '')
    const idx = ids.indexOf(hash)
    if (idx >= 0) {
      activeIndexRef.current = idx
      setActiveIndex(idx)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (reducedMotionRef.current) return undefined

    function atEdge(el, deltaY) {
      if (!el || el.scrollHeight <= el.clientHeight + 1) return true
      if (deltaY < 0) return el.scrollTop <= 0
      return el.scrollTop + el.clientHeight >= el.scrollHeight - 1
    }

    function onWheel(e) {
      if (lockedRef.current) {
        e.preventDefault()
        return
      }
      const inner = e.target.closest('.slide-inner')
      if (inner && !atEdge(inner, e.deltaY)) return // let the slide's own content scroll
      e.preventDefault()
      goTo(activeIndexRef.current + (e.deltaY > 0 ? 1 : -1))
    }

    function onKeyDown(e) {
      if (lockedRef.current) return
      if (['ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        goTo(activeIndexRef.current + 1)
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        goTo(activeIndexRef.current - 1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        goTo(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goTo(ids.length - 1)
      }
    }

    function onTouchStart(e) {
      touchStartY.current = e.touches[0].clientY
    }

    function onTouchMove(e) {
      if (touchStartY.current == null || lockedRef.current) return
      const delta = touchStartY.current - e.touches[0].clientY
      const inner = e.target.closest('.slide-inner')
      if (inner && !atEdge(inner, delta)) return
      if (Math.abs(delta) > SWIPE_THRESHOLD) {
        e.preventDefault()
        goTo(activeIndexRef.current + (delta > 0 ? 1 : -1))
        touchStartY.current = null
      }
    }

    function onTouchEnd() {
      touchStartY.current = null
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [goTo, ids.length])

  return { activeIndex, goTo, goToId, setInnerRef, innerRefs }
}
