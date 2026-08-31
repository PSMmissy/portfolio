import { useEffect, useState } from 'react'
import { useNav } from '../context/NavContext.jsx'

// Short mono labels for the HUD's center readout — mirrors App.jsx's SLIDES order.
const SLIDE_LABELS = {
  top: 'HOME',
  fit: 'FIT',
  about: 'ABOUT',
  experience: 'EXPERIENCE',
  skills: 'SKILLS',
  projects: 'PROJECTS',
  'case-kins': 'KINS',
  'case-fems': 'FEMS',
  'case-kraken': 'KRAKEN',
  contact: 'CONTACT',
}

const clockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Seoul',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

/**
 * A fixed bottom HUD bar — live Seoul time, current slide readout, and a hint
 * for the keyboard shortcuts the app already supports (paging + theme toggle).
 * Purely decorative/read-only, so it stays pointer-events:none (see index.css).
 */
export default function StatusBar() {
  const { activeId, activeIndex, total } = useNav()
  const [time, setTime] = useState(() => clockFormatter.format(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setTime(clockFormatter.format(new Date())), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="status-bar mono" aria-hidden="true">
      <span className="sb-cell sb-left">
        SUWON, KR · {time} KST
      </span>
      <span className="sb-cell sb-center">
        {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {SLIDE_LABELS[activeId] ?? activeId.toUpperCase()}
      </span>
      <span className="sb-cell sb-right">↑↓ NAVIGATE · D THEME</span>
    </div>
  )
}
