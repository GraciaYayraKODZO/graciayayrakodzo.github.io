import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { PageHero } from '../components/ui'

export function ContactPage() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)
  usePageMeta(`${t.nav.contact} — Graa · Yayra Gracia KODZO`, t.meta.contact)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard can be unavailable */
    }
  }

  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} index="09" />
      <section className="section bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-wine">{t.contact.profilesTitle}</h2>
            <div className="mt-6 border border-wine/15 bg-cream p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">E-mail</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="link-line break-all text-lg font-semibold text-wine">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-1.5 border border-wine/25 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-wine hover:bg-wine hover:text-cream"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? t.common.copied : t.common.copyEmail}
                </button>
              </div>
            </div>

            <ul className="mt-4 divide-y divide-wine/10 border border-wine/15 bg-cream">
              {[
                { label: 'LinkedIn', href: profile.linkedin },
                { label: 'GitHub', href: profile.github },
                { label: 'Site', href: profile.website },
              ].map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-4 px-6 py-4">
                  <span className="text-sm font-semibold text-wine">{item.label}</span>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-coral hover:text-wine"
                  >
                    {t.common.openTab} <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs text-muted">{t.contact.note}</p>
          </div>

          <div className="space-y-6">
            <div className="border-l-2 border-coral bg-cream p-6">
              <h2 className="font-display text-xl font-bold text-wine">{t.contact.responseTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.contact.responseText}</p>
            </div>
            <div className="border border-wine/15 bg-cream p-6">
              <h2 className="font-display text-xl font-bold text-wine">{t.contact.locationTitle}</h2>
              <p className="mt-2 font-display text-2xl font-bold text-coral">{pick(profile.location, lang)}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted">{t.contact.availability}</p>
            </div>
            <div className="border border-wine/15 bg-wine p-6 text-cream">
              <p className="eyebrow text-blush">{t.sections.contactLabel}</p>
              <p className="mt-3 font-display text-2xl font-bold">{pick(profile.motto, lang)}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
