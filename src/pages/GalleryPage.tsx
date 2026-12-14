import { useMemo, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { galleryPhotos, galleryFilters } from '../data/photos'
import type { GalleryPhoto } from '../lib/types'
import { usePageMeta } from '../hooks/usePageMeta'
import { cn } from '../lib/utils'
import { PhotoCard } from '../components/cards'
import { PageHero } from '../components/ui'

export function GalleryPage() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState<'all' | GalleryPhoto['group']>('all')
  usePageMeta(`${t.nav.gallery} — Graa · Yayra Gracia KODZO`, t.meta.gallery)

  const visible = useMemo(
    () => galleryPhotos.filter((photo) => filter === 'all' || photo.group === filter),
    [filter],
  )

  return (
    <>
      <PageHero eyebrow={t.gallery.eyebrow} title={t.gallery.title} intro={t.gallery.intro} index="07" />
      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.gallery.filtersLabel}>
            {galleryFilters.map((item) => (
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
          <div className="mt-9 grid grid-cols-2 items-start gap-2 md:grid-cols-3 md:gap-3">
            {visible.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} all={visible} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
