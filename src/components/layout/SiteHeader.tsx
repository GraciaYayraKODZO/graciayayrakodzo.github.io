import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Flower2, Menu, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { profile } from '../../data/profile'
import { hrefFor, isNavActive, type RouteKey } from '../../lib/routes'
import { cn } from '../../lib/utils'

const NAV_ITEMS: RouteKey[] = ['home', 'about', 'projects', 'journey', 'awards', 'commitments', 'gallery']
const SECONDARY_ITEMS: RouteKey[] = ['press', 'gallery', 'contact']

export function SiteHeader({ petals, onTogglePetals }: { petals: boolean; onTogglePetals: () => void }) {
  const { lang, t, setLang } = useLanguage()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const petalLabel = petals ? t.common.petalsOn : t.common.petalsOff

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-wine/15 bg-cream/90 backdrop-blur-md">
      <div className="container-x flex h-[68px] items-center gap-2 md:h-[76px] md:gap-6">
        <Link
          to={hrefFor(lang, 'home')}
          className="flex min-w-0 shrink items-center gap-2.5"
          aria-label={`${t.nav.home} — ${profile.displayName}`}
        >
          <span className="block h-10 w-10 overflow-hidden border border-wine bg-blush">
            <img
              src="/photos/portrait-cutout-700.webp"
              alt=""
              width={40}
              height={40}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[22px] font-extrabold tracking-tight text-wine">
              Graa<span className="text-coral">.</span>
            </span>
            <span className="mt-1 hidden text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted sm:block">
              {profile.displayName}
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center xl:flex" aria-label={t.common.menu}>
          {NAV_ITEMS.map((key) => {
            const active = isNavActive(pathname, lang, key)
            return (
              <Link
                key={key}
                to={hrefFor(lang, key)}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'px-2 py-2 text-[10.5px] font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap',
                  active ? 'text-wine' : 'text-muted hover:text-wine',
                )}
              >
                {t.nav[key as keyof typeof t.nav]}
              </Link>
            )
          })}
          <Link
            to={hrefFor(lang, 'cv')}
            className="ml-2 border border-wine/30 px-3 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-wine transition-colors hover:border-wine hover:bg-wine hover:text-cream"
          >
            {t.nav.cv}
          </Link>
          <Link
            to={hrefFor(lang, 'contact')}
            className="ml-1.5 bg-wine px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-coral hover:text-wine"
          >
            {t.nav.contact} ↗
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 xl:ml-0">
          <button
            type="button"
            onClick={onTogglePetals}
            aria-pressed={petals}
            aria-label={petalLabel}
            title={petalLabel}
            className={cn(
              'flex h-9 items-center gap-1 px-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors',
              petals ? 'text-wine-500 hover:text-wine' : 'text-muted/60 hover:text-wine',
            )}
          >
            <Flower2 size={16} />
            <span className="hidden md:inline">{t.common.petals}</span>
          </button>

          <div className="flex border border-wine/20" role="group" aria-label={t.common.language}>
            {(['fr', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={code === 'fr' ? t.common.french : t.common.english}
                className={cn(
                  'px-2 py-1.5 text-[10px] font-extrabold tracking-widest transition-colors',
                  lang === code ? 'bg-wine text-cream' : 'text-muted hover:text-wine',
                )}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            className="grid h-8 w-8 shrink-0 place-items-center border border-wine/20 text-wine xl:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-wine/15 bg-paper xl:hidden">
          <nav className="container-x flex flex-col py-4" aria-label={t.common.menu}>
            {[...NAV_ITEMS, ...SECONDARY_ITEMS].map((key) => (
              <Link
                key={key}
                to={hrefFor(lang, key)}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'border-b border-wine/10 py-3 font-display text-lg font-bold text-wine',
                  isNavActive(pathname, lang, key) && 'text-coral',
                )}
              >
                {t.nav[key as keyof typeof t.nav]}
              </Link>
            ))}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                {t.common.language}
              </span>
              <div className="flex border border-wine/20">
                {(['fr', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cn(
                      'px-3 py-1.5 text-[11px] font-extrabold tracking-widest',
                      lang === code ? 'bg-wine text-cream' : 'text-muted',
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
