import { useCallback, useEffect, useState } from 'react'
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
  const { t } = useLanguage()
  const [petals, setPetals] = useState(initialPetals)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const togglePetals = useCallback(() => {
    setPetals((value) => {
      const next = !value
      try {
        window.localStorage.setItem('graa-petals', next ? 'on' : 'off')
      } catch {
        /* ignore storage failures */
      }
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
