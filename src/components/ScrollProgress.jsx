import { useEffect, useRef } from 'react'

/**
 * A slim fixed bar under the topbar whose width tracks overall page-scroll progress.
 * Self-contained: mutates its own DOM node directly (rAF-throttled) instead of lifting
 * scroll position into React state, so this never triggers an app-wide re-render.
 */
export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let raf = null

    function update() {
      raf = null
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) * 100 : 0
      if (barRef.current) barRef.current.style.width = `${pct}%`
    }

    function onScroll() {
      if (raf == null) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf != null) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={barRef} />
    </div>
  )
}
