import { useLanguage } from '../context/LanguageContext'
import { pressItems } from '../data/press'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/ui'
import { ContactCta } from '../components/ContactCta'

export function PressPage() {
  const { lang, t } = useLanguage()
  usePageMeta(`${t.nav.press} — Graa · Yayra Gracia KODZO`, t.meta.press)

  return (
    <>
      <PageHero eyebrow={t.press.eyebrow} title={t.press.title} intro={t.press.intro} index="08" />
      <section className="section bg-paper">
        <div className="container-x">
          <div className="border-t border-wine/20">
            {pressItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-3 border-b border-wine/20 py-7 md:grid-cols-[200px_1fr_28px] md:gap-8"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">{pick(item.kind, lang)}</p>
                  <p className="mt-1 text-xs text-muted">{pick(item.source, lang)}</p>
                  <p className="text-xs text-muted">{pick(item.date, lang)}</p>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold leading-snug text-wine transition-colors group-hover:text-coral md:text-2xl">
                    {pick(item.title, lang)}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{pick(item.desc, lang)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                    {pick(item.cta, lang)} <ArrowUpRight size={12} />
                  </span>
                </div>
                <ArrowUpRight size={20} className="hidden text-coral md:block" />
              </a>
            ))}
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-[0.12em] text-muted">{t.press.externalNote}</p>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
