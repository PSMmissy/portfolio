import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'psm-theme'

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function writeStored(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // ignore (private browsing / storage disabled)
  }
}

/** Manages the data-theme attribute on <html> and persists the viewer's choice. */
export function useTheme() {
  const [theme, setTheme] = useState(() => (readStored() === 'light' ? 'light' : 'dark'))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      writeStored(next)
      return next
    })
  }, [])

  return { theme, toggle }
}
