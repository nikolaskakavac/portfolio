import { useEffect, useRef, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { pagePath } from '../site.js'

export default function PremiumNavbar({ lang, project, home, sectionRoot, labels }) {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(null)
  const toggleRef = useRef(null)
  const headerRef = useRef(null)
  const isSerbian = lang === 'sr'
  const items = [
    [labels.work, '#work'],
    [labels.services, '#services'],
    [labels.process, '#process'],
    [labels.about, '#about'],
  ]

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 961px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (sectionRoot) return

    const sections = ['work', 'services', 'engineering-lab', 'process', 'about', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean)
    const contact = sections.find(section => section.id === 'contact')
    let frame = 0

    const updateActive = () => {
      frame = 0
      if (window.scrollY === 0) {
        setActiveSection(null)
        return
      }
      const line = headerRef.current.getBoundingClientRect().bottom + 20
      const visible = sections.find(section => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= line && bottom > line
      })
      const atBottom = !visible && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const id = visible?.id ?? (atBottom && contact?.getBoundingClientRect().bottom > line ? 'contact' : null)
      setActiveSection(id === 'engineering-lab' ? 'work' : id)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [sectionRoot])

  const currentSection = (href) => !sectionRoot && activeSection === href.slice(1) ? 'location' : undefined

  const closeMenu = () => setOpen(false)

  const handleEscape = (event) => {
    if (open && event.key === 'Escape') {
      closeMenu()
      toggleRef.current.focus()
    }
  }

  return (
    <header className="site-header" ref={headerRef}>
      <nav
        className="shell nav-inner"
        aria-label={isSerbian ? 'Glavna navigacija' : 'Primary navigation'}
        onKeyDown={handleEscape}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
        }}
      >
        <a className="brand" href={sectionRoot ? home : '#top'} aria-label={isSerbian ? 'SkaleDigitals početna' : 'SkaleDigitals home'} onClick={closeMenu}>
          <img className="brand-logo" src={import.meta.env.BASE_URL + 'brand/sd-monogram.png'} width="48" height="30" alt="" />
          <span>Skale<strong>Digitals</strong></span>
        </a>
        <div className="language-switch" role="group" aria-label={isSerbian ? 'Izbor jezika' : 'Language selection'}>
          <a lang="en" hrefLang="en" href={pagePath('en', project)} aria-label="EN — English" aria-current={lang === 'en' ? 'page' : undefined}>EN</a>
          <span aria-hidden="true">/</span>
          <a lang="sr-Latn" hrefLang="sr" href={pagePath('sr', project)} aria-label="SR — Srpski" aria-current={isSerbian ? 'page' : undefined}>SR</a>
        </div>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? (isSerbian ? 'Zatvori meni' : 'Close menu') : (isSerbian ? 'Otvori meni' : 'Open menu')}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiXMark aria-hidden="true" /> : <HiBars3 aria-hidden="true" />}
        </button>
        <div className={`nav-panel ${open ? 'is-open' : ''}`} id="mobile-navigation">
          <div className="nav-links">
            {items.map(([label, href]) => <a key={href} href={sectionRoot + href} aria-label={label} aria-current={currentSection(href)} onClick={closeMenu}>{`<${label.toLocaleLowerCase(isSerbian ? 'sr-Latn' : 'en')}>`}</a>)}
          </div>
          <a className="nav-cta nav-cta-mobile" href={sectionRoot + '#contact'} aria-current={currentSection('#contact')} onClick={closeMenu}>{isSerbian ? 'razgovarajmo' : 'let’s talk'}</a>
        </div>
        <a className="nav-cta nav-cta-desktop" href={sectionRoot + '#contact'} aria-current={currentSection('#contact')}>{isSerbian ? 'razgovarajmo' : 'let’s talk'}</a>
      </nav>
    </header>
  )
}
