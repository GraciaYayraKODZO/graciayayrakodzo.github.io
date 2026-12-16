import { useState } from 'react'
import { ArrowLeft, ArrowRight, Download, ExternalLink, Minus, Plus, RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { awards } from '../data/awards'
import { engagements } from '../data/engagements'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { timeline } from '../data/timeline'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { PdfDocument } from '../components/PdfDocument'
import { LangLink, PageHero } from '../components/ui'

export function CvPage() {
  const { lang, t } = useLanguage()
  const [version, setVersion] = useState<'fr' | 'en'>(lang)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const [zoom, setZoom] = useState(1)

  usePageMeta(`${t.nav.cv} — Graa · Yayra Gracia KODZO`, t.meta.cv)

  const pdfUrl = `/cv/CV_KODZO_Yayra_Gracia_${version.toUpperCase()}.pdf?v=20261216`
  const education = timeline.filter((item) => item.type === 'education')
  const programs = timeline.filter((item) => item.type === 'program').slice(0, 4)

  return (
    <>
      <PageHero eyebrow={t.cv.eyebrow} title={t.cv.title} intro={t.cv.intro} index="10" />

      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex border border-wine/20" role="group" aria-label={t.cv.languageLabel}>
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setVersion(code)
                    setPage(1)
                    setZoom(1)
                  }}
                  aria-pressed={version === code}
                  className={`px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors ${
                    version === code ? 'bg-wine text-cream' : 'text-muted hover:text-wine'
                  }`}
                >
                  {code === 'fr' ? t.cv.french : t.cv.english}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={pdfUrl}
                download
                className="inline-flex items-center gap-2 bg-wine px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream hover:bg-coral hover:text-wine"
              >
                <Download size={13} /> {t.cv.download}
              </a>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-wine/30 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-wine hover:bg-wine hover:text-cream"
              >
                <ExternalLink size={13} /> {t.common.openTab}
              </a>
            </div>
          </div>

          <div className="mt-6 overflow-hidden border border-wine/20 bg-wine text-cream shadow-[0_30px_60px_rgba(43,7,22,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/15 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-coral" aria-hidden="true" />
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blush">CV · A4 · 1 page</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={page <= 1}
                  aria-label={t.common.previous}
                  className="grid h-8 w-8 place-items-center hover:bg-cream/10 disabled:opacity-30"
                >
                  <ArrowLeft size={15} />
                </button>
                <span className="px-2 text-xs tabular-nums text-blush">
                  {t.cv.page} {page} {t.cv.of} {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                  disabled={page >= pageCount}
                  aria-label={t.common.next}
                  className="grid h-8 w-8 place-items-center hover:bg-cream/10 disabled:opacity-30"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.max(0.5, +(value - 0.25).toFixed(2)))}
                  aria-label={t.common.zoomOut}
                  className="grid h-8 w-8 place-items-center hover:bg-cream/10"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-xs tabular-nums text-blush">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.min(3, +(value + 0.25).toFixed(2)))}
                  aria-label={t.common.zoomIn}
                  className="grid h-8 w-8 place-items-center hover:bg-cream/10"
                >
                  <Plus size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label={t.cv.fitWidth}
                  className="grid h-8 w-8 place-items-center hover:bg-cream/10"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>
            <div className="viewer-scroll relative h-[78vh] overflow-auto bg-[radial-gradient(80%_60%_at_50%_15%,rgba(239,111,135,0.14),transparent_70%)] p-4 md:p-10">
              <PdfDocument
                url={pdfUrl}
                page={page}
                zoom={zoom}
                fit="width"
                onPageCount={setPageCount}
                className="w-full"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream/15 px-4 py-2.5">
              <p className="text-[10px] uppercase tracking-[0.14em] text-blush/70">{t.cv.note}</p>
              <a
                href={pdfUrl}
                download
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-coral hover:text-cream"
              >
                <Download size={12} /> {t.cv.download}
              </a>
            </div>
          </div>

          <div className="mt-16 grid gap-12 border-t border-wine/15 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="space-y-10">
              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.profileTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pick(profile.shortBio, lang)}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pick(profile.availability, lang)}</p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.experienceTitle}</h2>
                <div className="mt-4 space-y-5">
                  {projects.map((project) => (
                    <article key={project.slug} className="border-l-2 border-coral/60 pl-4">
                      <h3 className="font-display text-base font-bold text-wine">{project.name}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                        {pick(project.role, lang)} · {pick(project.period, lang)}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{pick(project.summary, lang)}</p>
                      <LangLink to="project" params={{ slug: project.slug }} className="link-line mt-2 inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-coral">
                        {t.projects.label} ↗
                      </LangLink>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.leadershipTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {engagements.slice(0, 4).map((item) => (
                    <li key={item.id}>
                      <p className="text-sm font-semibold text-wine">{pick(item.org, lang)}</p>
                      <p className="text-[11px] text-muted">
                        {pick(item.role, lang)}
                        {item.period.fr ? ` · ${pick(item.period, lang)}` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.educationTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {education.map((item) => (
                    <li key={item.id}>
                      <p className="text-sm font-semibold text-wine">{pick(item.title, lang)}</p>
                      <p className="text-[11px] text-muted">
                        {pick(item.date, lang)} · {pick(item.desc, lang)}
                      </p>
                    </li>
                  ))}
                  {programs.map((item) => (
                    <li key={item.id}>
                      <p className="text-sm font-semibold text-wine">{pick(item.title, lang)}</p>
                      <p className="text-[11px] text-muted">{pick(item.date, lang)}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.awardsTitle}</h2>
                <ul className="mt-4 space-y-2">
                  {awards.map((item) => (
                    <li key={item.id} className="text-sm text-muted">
                      <span className="font-semibold text-wine">{item.year}</span> — {pick(item.title, lang)}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.skillsTitle}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[...profile.skills.technical, ...profile.skills.tools].map((skill, index) => (
                    <span key={index} className="border border-wine/20 px-2 py-1 text-[11px] text-wine">
                      {pick(skill, lang)}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-wine">{t.cv.languagesTitle}</h2>
                <ul className="mt-3 space-y-1 text-sm text-muted">
                  {profile.languages.map((language) => (
                    <li key={language.name}>
                      {language.name} · {pick(language.level, lang)}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
