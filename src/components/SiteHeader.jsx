'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from '@/lib/useTheme'

const LINKS = [
  ['#work', 'Work'],
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#contact', 'Contact'],
]

export function SiteHeader({ name }) {
  const { theme, toggle } = useTheme('portfolio:theme')
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  // Close the mobile menu with Escape and return focus to its button.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur dark:border-white/10 dark:bg-ink/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-ink dark:text-white">
          {name}
          <span className="text-accent dark:text-accent-bright">.</span>
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex items-center gap-1">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-ink/5 hover:text-ink dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={theme === 'dark'}
            aria-label="Dark mode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-ink/5 dark:text-white dark:hover:bg-white/10"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
            )}
          </button>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-ink/5 sm:hidden dark:text-white dark:hover:bg-white/10"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-ink/10 px-5 pb-4 sm:hidden dark:border-white/10">
          <ul className="flex flex-col">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold text-ink dark:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
