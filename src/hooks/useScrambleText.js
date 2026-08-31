import { useEffect, useState } from 'react'

const DURATION_MS = 650
const FRAME_MS = 40
// Random Hangul syllables (가–힣) as scramble noise — Latin glyphs would look like
// mojibake next to a Korean name instead of a "decoding" effect.
const HANGUL_START = 0xac00
const HANGUL_END = 0xd7a3
const randomHangul = () => String.fromCharCode(HANGUL_START + Math.floor(Math.random() * (HANGUL_END - HANGUL_START)))

/**
 * Classic "text scramble" reveal: characters resolve left-to-right into `text`,
 * showing random Hangul noise ahead of the reveal point. Runs once on mount;
 * respects prefers-reduced-motion by rendering the final text immediately.
 */
export function useScrambleText(text) {
  const [display, setDisplay] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text : text.replace(/\S/g, () => randomHangul())
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text)
      return undefined
    }
    const steps = Math.ceil(DURATION_MS / FRAME_MS)
    let frame = 0
    const id = window.setInterval(() => {
      frame += 1
      const revealCount = Math.floor((frame / steps) * text.length)
      setDisplay(
        Array.from(text)
          .map((ch, i) => (ch === ' ' || i < revealCount ? ch : randomHangul()))
          .join('')
      )
      if (frame >= steps) window.clearInterval(id)
    }, FRAME_MS)
    return () => window.clearInterval(id)
    // Runs once for the string this component mounted with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return display
}
