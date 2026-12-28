import React, { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const sections = ['Home', 'About', 'Highlights', 'Experience', 'Contact']
const resumeUrl = null // Set to the updated PDF path to show the résumé button.

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Keep the selection for this page even if storage is blocked.
    }
  }

  useEffect(() => {
    const update = () => {
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter(name =>
        document.getElementById(name.toLowerCase()).getBoundingClientRect().top <= 110
      ).pop()
      setActive(bottom ? 'Contact' : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header onKeyDown={event => event.key === 'Escape' && setOpen(false)}>
      <nav className="wrap">
        <a href="#home" className="brand" aria-label="Adityaa Ravi home" onClick={() => setOpen(false)}>AR<span>.</span></a>
        <div id="links" className={open ? 'open' : ''}>
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} aria-current={active === name ? 'location' : undefined}
              onClick={() => setOpen(false)}>{name}</a>
          ))}
        </div>
        {resumeUrl && (
          <a className="resume" href={resumeUrl} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={17} />
          </a>
        )}
        <button
          className="theme-switch"
          role="switch"
          aria-label="Dark theme"
          aria-checked={dark}
          title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          <Sun size={18} aria-hidden="true" />
          <Moon size={18} aria-hidden="true" />
        </button>
        <button className="toggle" aria-label="Toggle navigation" aria-controls="links"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  )
}
