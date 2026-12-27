import { useState } from 'react'
import { Download } from 'lucide-react'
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

  usePageMeta(`${t.nav.cv} — Graa · Yayra Gracia KODZO`, t.meta.cv)

  const pdfUrl = `/cv/CV_KODZO_Yayra_Gracia_${version.toUpperCase()}.pdf?v=20261216`
  const education = timeline.filter((item) => item.type === 'education')
  const programs = timeline.filter((item) => item.type === 'program').slice(0, 4)

  return (
    <>
      <PageHero eyebrow={t.cv.eyebrow} title={t.cv.title} intro={t.cv.intro} index="09" />

      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex border border-wine/20" role="group" aria-label={t.cv.languageLabel}>
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setVersion(code)}
                  aria-pressed={version === code}
                  className={`px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors ${
                    version === code ? 'bg-wine text-cream' : 'text-muted hover:text-wine'
                  }`}
                >
                  {code === 'fr' ? t.cv.french : t.cv.english}
                </button>
              ))}
            </div>
            <a
              href={pdfUrl}
              download
              className="inline-flex items-center gap-2 bg-wine px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-coral hover:text-wine"
            >
              <Download size={13} /> {t.cv.download}
            </a>
          </div>

          <div className="mt-6 border border-wine/15 bg-[#FFFDF8] p-3 md:p-6">
            <PdfDocument url={pdfUrl} page={1} zoom={1} fit="width" className="w-full" />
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
