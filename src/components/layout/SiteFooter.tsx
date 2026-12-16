import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { profile } from '../../data/profile'
import { pick } from '../../lib/i18n'
import { hrefFor, type RouteKey } from '../../lib/routes'

const EXPLORE: RouteKey[] = ['about', 'projects', 'journey', 'commitments', 'awards', 'certifications', 'press', 'gallery']

export function SiteFooter() {
  const { lang, t } = useLanguage()
  const motto = pick(profile.motto, lang)
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean)

  return (
    <footer className="relative overflow-hidden bg-wine text-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-blush/15" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full border border-blush/10" />

      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.35fr_0.85fr_0.8fr]">
          <div>
            <p className="eyebrow text-blush">{t.footer.motto}</p>
            <p className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.02] tracking-tight">
              {motto.map((word, index) => (
                <span key={word} className={index === 1 ? 'block text-coral' : 'block'}>
                  {word}
                  {index < motto.length - 1 ? '.' : ''}
                  {index < motto.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-blush/80">{t.sections.contactText}</p>
            <Link
              to={hrefFor(lang, 'contact')}
              className="group mt-7 inline-flex items-center gap-3 border border-cream/40 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-wine"
            >
              {t.contact.cta}
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div>
            <p className="eyebrow text-blush">{t.footer.explore}</p>
            <ul className="mt-5 space-y-2.5">
              {EXPLORE.map((key) => (
                <li key={key}>
                  <Link to={hrefFor(lang, key)} className="link-line text-sm text-cream/85 hover:text-cream">
                    {t.nav[key as keyof typeof t.nav]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-blush">{t.footer.profiles}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line hover:text-cream"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line hover:text-cream"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="link-line hover:text-cream">
                  {profile.email}
                </a>
              </li>
            </ul>

            <p className="eyebrow mt-8 text-blush">{t.footer.cvTitle}</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="/cv/CV_KODZO_Yayra_Gracia_FR.pdf?v=20261216"
                  download
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-cream hover:text-coral"
                >
                  <Download size={13} />
                  {t.footer.cvFr}
                </a>
              </li>
              <li>
                <a
                  href="/cv/CV_KODZO_Yayra_Gracia_EN.pdf?v=20261216"
                  download
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-cream hover:text-coral"
                >
                  <Download size={13} />
                  {t.footer.cvEn}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6 text-[11px] text-blush/60">
          <span>{t.footer.rights}</span>
          <span className="hidden md:inline">{profile.displayName}</span>
          <a href={`#top`} className="inline-flex items-center gap-2 uppercase tracking-[0.14em] hover:text-cream">
            {t.footer.backToTop}
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
