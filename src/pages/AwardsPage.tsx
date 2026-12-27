import { useLanguage } from '../context/LanguageContext'
import { awards, selectivePrograms } from '../data/awards'
import { certifications } from '../data/certifications'
import { pressItems } from '../data/press'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { AwardRow } from '../components/cards'
import { ArrowLink, PageHero, Reveal } from '../components/ui'
import { ArrowUpRight } from 'lucide-react'
import { ContactCta } from '../components/ContactCta'

export function AwardsPage() {
  const { lang, t } = useLanguage()
  usePageMeta(`${t.nav.awards} — Graa · Yayra Gracia KODZO`, t.meta.awards)

  const groups = [
    { key: 'cisco', title: 'Cisco Networking Academy' },
    { key: 'hp', title: 'HP LIFE' },
    { key: 'microsoft', title: 'Microsoft' },
    { key: 'program', title: lang === 'fr' ? 'Programmes' : 'Programmes' },
  ] as const

  return (
    <>
      <PageHero
        eyebrow={t.awards.eyebrow}
        title={t.awards.title}
        intro={t.awards.intro}
        index="05"
      />

      <section className="section bg-paper">
        <div className="container-x">
          <div className="border-b border-wine/20">
            {awards.map((award) => (
              <AwardRow key={award.id} award={award} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow text-coral">{t.awards.programsTitle}</p>
            <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] text-wine">{t.awards.programsTitle}</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{t.awards.programsIntro}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {selectivePrograms.map((program, index) => (
              <Reveal key={program.title.fr} delay={index * 60}>
                <article className="h-full border border-wine/15 bg-paper p-6">
                  <span className="font-display text-xs font-extrabold tracking-widest text-coral">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-wine">
                    {pick(program.title, lang)}
                  </h3>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                    {pick(program.org, lang)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{pick(program.desc, lang)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-coral">{t.awards.certsTitle}</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,2.9rem)] text-wine">
                {t.awards.certsTitle}
              </h2>
            </div>
            <ArrowLink to="certifications">{t.awards.certsCta}</ArrowLink>
          </div>

          <div className="grid gap-px overflow-hidden border border-wine/15 bg-wine/15 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => {
              const items = certifications.filter((certification) => certification.category === group.key)
              return (
                <div key={group.key} className="bg-cream p-5">
                  <h3 className="font-display text-sm font-bold text-wine">{group.title}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-coral">
                    {items.length} {lang === 'fr' ? 'pièces' : 'items'}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {items.map((item) => (
                      <li key={item.id} className="text-xs leading-snug text-muted">
                        {pick(item.title, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-coral">{t.press.eyebrow}</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,2.9rem)] text-wine">{t.press.title}</h2>
            </div>
            <ArrowLink to="press">{t.common.viewAll}</ArrowLink>
          </div>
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
                  <h3 className="font-display text-xl font-bold leading-snug text-wine transition-colors group-hover:text-coral md:text-2xl">
                    {pick(item.title, lang)}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{pick(item.desc, lang)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                    {pick(item.cta, lang)} <ArrowUpRight size={12} />
                  </span>
                </div>
                <ArrowUpRight size={20} className="hidden text-coral md:block" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
