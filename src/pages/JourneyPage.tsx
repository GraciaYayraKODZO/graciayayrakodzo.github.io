import { useMemo, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { timeline } from '../data/timeline'
import type { TimelineType } from '../lib/types'
import { usePageMeta } from '../hooks/usePageMeta'
import { l } from '../lib/i18n'
import { cn } from '../lib/utils'
import { TimelineRow } from '../components/cards'
import { ArrowLink, EmptyState, PageHero, Reveal } from '../components/ui'
import { ContactCta } from '../components/ContactCta'

const FILTERS: { key: 'all' | TimelineType; label: { fr: string; en: string } }[] = [
  { key: 'all', label: l('Tout', 'All') },
  { key: 'education', label: l('Formation', 'Education') },
  { key: 'project', label: l('Projet', 'Project') },
  { key: 'award', label: l('Distinction', 'Award') },
  { key: 'leadership', label: l('Engagement', 'Leadership') },
  { key: 'program', label: l('Programme', 'Program') },
  { key: 'certificate', label: l('Certification', 'Certificate') },
]

export function JourneyPage() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState<'all' | TimelineType>('all')

  usePageMeta(`${t.nav.journey} — Graa · Yayra Gracia KODZO`, t.meta.journey)

  const visible = useMemo(
    () => timeline.filter((item) => filter === 'all' || item.type === filter),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow={t.journey.eyebrow}
        title={t.journey.title}
        intro={t.journey.intro}
        index="03"
      />

      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.journey.filtersLabel}>
              {FILTERS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={filter === item.key}
                  className={cn(
                    'border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors',
                    filter === item.key
                      ? 'border-wine bg-wine text-cream'
                      : 'border-wine/25 text-muted hover:border-wine hover:text-wine',
                  )}
                >
                  {item.label[lang]}
                </button>
              ))}
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
              {visible.length} {visible.length > 1 ? (lang === 'fr' ? 'étapes' : 'milestones') : (lang === 'fr' ? 'étape' : 'milestone')}
            </p>
          </div>

          <div className="mt-10">
            {visible.length === 0 ? (
              <EmptyState>{t.journey.empty}</EmptyState>
            ) : (
              visible.map((item) => <TimelineRow key={item.id} item={item} />)
            )}
          </div>

          <Reveal className="mt-14 border border-wine/15 bg-cream p-7 md:p-9">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-wine">{t.journey.ctaTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{t.journey.ctaText}</p>
              </div>
              <ArrowLink to="cv">{t.journey.ctaCv}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
