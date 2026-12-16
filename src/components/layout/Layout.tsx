import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { Petals } from '../Petals'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

function initialPetals(): boolean {
  try {
    const stored = window.localStorage.getItem('graa-petals')
    if (stored === 'on') return true
    if (stored === 'off') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const { t, lang } = useLanguage()
  const [petals, setPetals] = useState(initialPetals)
  const openingPlayed = useRef(false)
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`

  useEffect(() => {
    if (!isHome || openingPlayed.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    try {
      if (window.sessionStorage.getItem('graa-open')) return
    } catch {
      /* stockage indisponible */
    }
    openingPlayed.current = true
    document.body.classList.add('opening')
    try {
      window.sessionStorage.setItem('graa-open', '1')
    } catch {
      /* stockage indisponible */
    }
    const finish = () => document.body.classList.remove('opening')
    const timer = window.setTimeout(finish, 4700)
    const skip = () => {
      window.clearTimeout(timer)
      finish()
    }
    window.addEventListener('scroll', skip, { once: true, passive: true })
    window.addEventListener('click', skip, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', skip)
      window.removeEventListener('click', skip)
      document.body.classList.remove('opening')
    }
  }, [isHome])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('petals-off', !petals)
  }, [petals])

  const togglePetals = useCallback(() => {
    setPetals((value) => {
      const next = !value
      try {
        window.localStorage.setItem('graa-petals', next ? 'on' : 'off')
      } catch {
        /* ignore storage failures */
      }
      document.body.classList.toggle('petals-off', !next)
      return next
    })
  }, [])

  return (
    <div className="grain flex min-h-screen flex-col bg-cream" id="top">
      <a
        href="#contenu"
        className="sr-only z-[100] bg-coral px-4 py-2 text-xs font-bold uppercase tracking-widest text-wine focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.common.skip}
      </a>
      <Petals enabled={petals} />
      <SiteHeader petals={petals} onTogglePetals={togglePetals} />
      <main id="contenu" className="flex-1 pt-[68px] md:pt-[76px]">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
