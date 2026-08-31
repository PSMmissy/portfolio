import { useEffect } from 'react'

/**
 * Scroll-linked reveal for every `.reveal` element (see index.css) — two-way: an
 * element fades/rises in while it's in view and fades back out once it scrolls past
 * (either direction), so whatever's emphasized always tracks the current scroll
 * position instead of every section staying lit up forever after its first pass.
 * Content is static and fully mounted up front in this SPA, so a single query on
 * mount is enough; no MutationObserver needed.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.reveal'))
    if (!targets.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('in', entry.isIntersecting)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
