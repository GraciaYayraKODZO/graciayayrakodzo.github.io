import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Flower2, Menu, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { profile } from '../../data/profile'
import { hrefFor, isNavActive, type RouteKey } from '../../lib/routes'
import { cn } from '../../lib/utils'

const NAV_ITEMS: RouteKey[] = ['about', 'projects', 'journey', 'commitments', 'awards', 'certifications', 'cv']
const SECONDARY_ITEMS: RouteKey[] = ['press', 'gallery', 'contact']

export function SiteHeader({ petals, onTogglePetals }: { petals: boolean; onTogglePetals: () => void }) {
  const { lang, t, setLang } = useLanguage()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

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
      <div className="container-x flex h-[68px] items-center gap-4 md:h-[76px] md:gap-6">
        <Link
          to={hrefFor(lang, 'home')}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${t.nav.home} — ${profile.displayName}`}
        >
          <span className="block h-10 w-10 overflow-hidden border border-wine bg-blush">
            <img
              src={profile.portraitCutout}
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

        <nav className="ml-auto hidden items-center lg:flex" aria-label={t.common.menu}>
          {NAV_ITEMS.map((key) => {
            const active = isNavActive(pathname, lang, key)
            return (
              <Link
                key={key}
                to={hrefFor(lang, key)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'px-2.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors',
                  active ? 'text-wine' : 'text-muted hover:text-wine',
                )}
              >
                {t.nav[key as keyof typeof t.nav]}
              </Link>
            )
          })}
          <Link
            to={hrefFor(lang, 'contact')}
            className="ml-2 bg-wine px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-coral hover:text-wine"
          >
            {t.nav.contact} ↗
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <button
            type="button"
            onClick={onTogglePetals}
            aria-pressed={petals}
            aria-label={petalLabel}
            title={petalLabel}
            className={cn(
              'flex h-9 items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors',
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
                  'px-2.5 py-1.5 text-[10px] font-extrabold tracking-widest transition-colors',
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
            className="grid h-9 w-9 place-items-center border border-wine/20 text-wine lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-wine/15 bg-paper lg:hidden">
          <nav className="container-x flex flex-col py-4" aria-label={t.common.menu}>
            {[...NAV_ITEMS, ...SECONDARY_ITEMS].map((key) => (
              <Link
                key={key}
                to={hrefFor(lang, key)}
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
