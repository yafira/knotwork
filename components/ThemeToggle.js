'use client'

import { useEffect, useState } from 'react'

// switches between light and dark, and remembers the choice in this browser
export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = document.documentElement.dataset.theme
    setDark(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)
  }, [])

  function flip() {
    const next = dark ? 'light' : 'dark'
    setDark(!dark)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch (err) {}
    // the graph redraws its colors when it hears this
    window.dispatchEvent(new Event('themechange'))
  }

  return (
    <button className="theme" aria-pressed={dark} onClick={flip}>
      {dark ? 'light mode' : 'dark mode'}
    </button>
  )
}
