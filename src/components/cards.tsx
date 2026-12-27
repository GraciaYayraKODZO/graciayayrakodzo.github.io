import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useViewer } from '../context/LightboxContext'
import type { Award, Certification, GalleryPhoto, TimelineItem } from '../lib/types'
import { pick } from '../lib/i18n'
import { hrefFor } from '../lib/routes'
import { ACCENT } from '../lib/accents'
import { cn } from '../lib/utils'

/* -------------------------------------------------------------- projects */

export function ProjectCard({
  project,
  large = false,
  cover = false,
  className,
}: {
  project: import('../data/projects').Project
  large?: boolean
  cover?: boolean
  className?: string
}) {
  const { lang } = useLanguage()
  const accent = ACCENT[project.accent]

  if (cover) {
    return (
      <Link
        to={hrefFor(lang, 'project', { slug: project.slug })}
        className={cn('group block min-w-0 border border-wine/15 bg-paper transition-colors hover:border-coral', className)}
      >
        <div className="image-zoom relative aspect-[16/9] overflow-hidden">
          {project.cover ? (
            <img src={project.cover} alt={pick(project.coverAlt, lang)} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div
              className="flex h-full items-end p-6"
              style={{ background: `linear-gradient(135deg, ${accent.light}, ${accent.dark})` }}
            >
              <span className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold tracking-tight text-white/90">
                {project.name}
              </span>
            </div>
          )}
          <span className="absolute left-4 top-4 bg-cream/90 px-2 py-1 font-display text-xs font-bold text-wine">
            {project.index}
          </span>
        </div>
        <div className="p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
            {pick(project.category, lang)} · {pick(project.role, lang)}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-wine">{project.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{pick(project.tagline, lang)}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="border border-wine/15 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-wine-500">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    )
  }

  if (large) {
    return (
      <Link
        to={hrefFor(lang, 'project', { slug: project.slug })}
        className={cn('group block min-w-0 overflow-hidden border border-wine/20 bg-wine text-cream', className)}
      >
        <div className="image-zoom relative aspect-[16/10] overflow-hidden">
          <span className="pointer-events-none absolute left-5 top-4 z-[3] font-display text-5xl font-extrabold leading-none text-cream/20 md:text-6xl">
            {project.index}
          </span>
          {project.cover ? (
            <img
              src={project.cover}
              alt={pick(project.coverAlt, lang)}
              loading="eager"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full items-end p-6"
              style={{ background: `linear-gradient(135deg, ${accent.light}, ${accent.dark})` }}
            >
              <span className="font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold tracking-tight text-white/90">
                {project.name}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-wine/70 via-transparent to-transparent" />
          {project.logo && (
            <img
              src={project.logo}
              alt=""
              className="absolute bottom-5 left-5 h-9 w-auto brightness-0 invert"
            />
          )}
        </div>
        <div className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8">
          <div>
            <p className="eyebrow text-blush">
              {project.index} · {pick(project.category, lang)}
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">{project.name}</h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-blush/85">{pick(project.tagline, lang)}</p>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-coral">
              {pick(project.role, lang)} · {pick(project.period, lang)}
            </p>
          </div>
          <span className="hidden h-12 w-12 place-items-center border border-cream/30 text-cream transition-colors duration-300 group-hover:bg-coral group-hover:text-wine md:grid">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={hrefFor(lang, 'project', { slug: project.slug })}
      className={cn(
        'group flex h-full min-w-0 flex-col border border-wine/15 bg-paper p-6 transition-colors duration-300 hover:border-coral',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-sm font-bold tracking-widest text-coral">{project.index}</span>
        <span className="h-10 w-1" style={{ backgroundColor: accent.dark }} />
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-wine">{project.name}</h3>
      <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
        {pick(project.category, lang)} · {pick(project.role, lang)}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{pick(project.tagline, lang)}</p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="text-[10px] uppercase tracking-[0.14em] text-muted">{pick(project.period, lang)}</span>
        <span className="grid h-9 w-9 place-items-center border border-wine/20 text-wine transition-colors duration-300 group-hover:border-coral group-hover:bg-coral">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  )
}

/* ---------------------------------------------------------------- awards */

export function AwardRow({ award }: { award: Award }) {
  const { lang } = useLanguage()
  const { open } = useViewer()

  return (
    <article className="group grid grid-cols-[64px_1fr] gap-4 border-t border-wine/20 py-5 md:grid-cols-[84px_1fr_150px] md:gap-6 md:py-6">
      <span className="font-display text-lg font-extrabold text-coral">{award.year}</span>
      <div>
        <h3 className="font-display text-lg font-bold text-wine md:text-xl">{pick(award.title, lang)}</h3>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{pick(award.place, lang)}</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{pick(award.desc, lang)}</p>
        {award.date && <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-coral">{pick(award.date, lang)}</p>}
        {award.link && (
          <a
            href={award.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-wine"
          >
            {pick(award.link.label, lang)} <ArrowUpRight size={12} />
          </a>
        )}
      </div>
      {award.image && (
        <button
          type="button"
          onClick={() =>
            open(
              [
                {
                  kind: 'image',
                  src: award.image ?? '',
                  alt: award.imageAlt,
                  caption: award.title,
                  meta: award.place,
                },
              ],
              0,
            )
          }
          className="relative hidden aspect-[4/3] overflow-hidden border border-wine/20 md:block"
          aria-label={`${pick(award.title, lang)} — agrandir`}
        >
          <img
            src={award.image}
            alt={pick(award.imageAlt, lang)}
            loading="lazy"
            className="h-full w-full object-cover object-[50%_16%] transition-transform duration-500 group-hover:scale-105"
          />
        </button>
      )}
    </article>
  )
}

/* ------------------------------------------------------- certifications */

export function CertificationCard({
  certification,
  all,
  index,
}: {
  certification: Certification
  all: Certification[]
  index: number
}) {
  const { lang } = useLanguage()
  const { open } = useViewer()
  const [failed, setFailed] = useState(false)

  const openViewer = () =>
    open(
      all.map((item) => ({
        kind: item.isPdf ? 'pdf' : 'image',
        src: item.file,
        alt: item.title,
        caption: item.title,
        title: item.title,
        meta: item.org,
      })),
      index,
    )

  return (
    <button
      type="button"
      onClick={openViewer}
      className="group flex h-full flex-col border border-wine/15 bg-paper p-3 text-left transition-colors duration-300 hover:border-coral"
      aria-label={`${pick(certification.title, lang)} — ouvrir`}
    >
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-cream">
        {failed ? (
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <span className="font-display text-3xl font-extrabold text-coral">✽</span>
            <p className="font-display text-sm font-bold leading-snug text-wine">
              {pick(certification.title, lang)}
            </p>
            <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
              {certification.isPdf ? 'PDF' : 'IMG'}
            </span>
          </div>
        ) : (
          <img
            src={certification.preview}
            alt={pick(certification.title, lang)}
            loading="lazy"
            width={600}
            height={450}
            onError={() => setFailed(true)}
            className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        {!failed && (
          <span className="absolute right-2 top-2 bg-wine px-2 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-cream">
            {certification.isPdf ? 'PDF' : 'IMG'}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <p className="font-display text-[13px] font-bold leading-snug text-wine">
          {pick(certification.title, lang)}
        </p>
        <p className="mt-1 text-[11px] leading-snug text-muted">
          {pick(certification.org, lang)}
          {pick(certification.date, lang) ? ` · ${pick(certification.date, lang)}` : ''}
        </p>
        <p className="mt-auto pt-3 text-[9px] font-bold uppercase tracking-[0.14em] text-coral">
          {pick(certification.type, lang)}
        </p>
      </div>
    </button>
  )
}

/* --------------------------------------------------------------- photos */

export function PhotoCard({
  photo,
  all,
  index,
}: {
  photo: GalleryPhoto
  all: GalleryPhoto[]
  index: number
}) {
  const { lang } = useLanguage()
  const { open } = useViewer()

  return (
    <button
      type="button"
      onClick={() =>
        open(
          all.map((item) => ({
            kind: 'image' as const,
            src: item.src,
            alt: item.alt,
            caption: item.caption,
          })),
          index,
        )
      }
      className="group relative block w-full overflow-hidden border border-wine/15 bg-wine text-left"
      style={{ aspectRatio: String(photo.ratio) }}
      aria-label={`${pick(photo.caption, lang)} — agrandir`}
    >
      <img
        src={photo.src}
        alt={pick(photo.alt, lang)}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine/85 to-transparent p-3 pt-8 text-[10px] font-semibold uppercase tracking-[0.1em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {pick(photo.caption, lang)}
      </span>
    </button>
  )
}

/* ------------------------------------------------------------- timeline */

export function TimelineRow({ item }: { item: TimelineItem }) {
  const { lang } = useLanguage()
  const typeLabels: Record<string, { fr: string; en: string }> = {
    education: { fr: 'Formation', en: 'Education' },
    project: { fr: 'Projet', en: 'Project' },
    award: { fr: 'Distinction', en: 'Award' },
    leadership: { fr: 'Engagement', en: 'Leadership' },
    program: { fr: 'Programme', en: 'Program' },
    certificate: { fr: 'Certification', en: 'Certificate' },
  }
  const type = typeLabels[item.type]

  return (
    <article className="grid gap-2 border-t border-wine/15 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
      <div>
        <p className="font-display text-[11px] font-extrabold uppercase leading-snug tracking-[0.1em] text-coral">
          {pick(item.date, lang)}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">{item.year}</p>
      </div>
      <div>
        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-wine-500">
          {type[lang]}
        </span>
        <h3 className="mt-1 font-display text-base font-bold text-wine md:text-lg">{pick(item.title, lang)}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{pick(item.desc, lang)}</p>
      </div>
    </article>
  )
}
