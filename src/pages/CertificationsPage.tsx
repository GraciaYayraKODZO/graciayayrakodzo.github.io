import { useMemo, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { certifications, certificationFilters } from '../data/certifications'
import type { Certification } from '../lib/types'
import { usePageMeta } from '../hooks/usePageMeta'
import { cn } from '../lib/utils'
import { CertificationCard } from '../components/cards'
import { PageHero } from '../components/ui'

export function CertificationsPage() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState<'all' | Certification['category']>('all')
  usePageMeta(`${t.nav.certifications} — Graa · Yayra Gracia KODZO`, t.meta.certifications)

  const visible = useMemo(
    () => certifications.filter((item) => filter === 'all' || item.category === filter),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow={t.certifications.eyebrow}
        title={t.certifications.title}
        intro={t.certifications.intro}
        index="06"
      />
      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.certifications.filtersLabel}>
              {certificationFilters.map((item) => (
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
              {visible.length} {t.certifications.count}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((certification, index) => (
              <div key={certification.id} className="h-full" data-filter-item="certs" data-category={certification.category}>
              <CertificationCard
                certification={certification}
                all={visible}
                index={index}
              />
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">{t.certifications.note}</p>
        </div>
      </section>
    </>
  )
}
