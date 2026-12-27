import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Quote } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useViewer } from '../context/LightboxContext'
import { getProject, projects, type Project } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { hrefFor } from '../lib/routes'
import { ACCENT } from '../lib/accents'
import { Reveal } from '../components/ui'
import { NotFoundPage } from './NotFoundPage'

export function ProjectCaseStudyPage() {
  const { lang, t } = useLanguage()
  const { slug } = useParams()
  const project = getProject(slug)

  usePageMeta(
    project ? `${project.name} — ${t.projects.label} — Graa · Yayra Gracia KODZO` : t.notFound.title,
    project ? pick(project.summary, lang) : t.meta.notFound,
  )

  if (!project) return <NotFoundPage />

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[(currentIndex - 1 + projects.length) % projects.length]
  const next = projects[(currentIndex + 1) % projects.length]
  const accent = ACCENT[project.accent]

  const sections = [
    project.problem && { id: 'probleme', label: t.projects.problem },
    project.context && { id: 'contexte', label: t.projects.problemLabel },
    project.solution.length > 0 && { id: 'solution', label: t.projects.solution },
    { id: 'role', label: t.projects.roleSection },
    project.features && project.features.length > 0 && { id: 'fonctionnalites', label: t.projects.features },
    project.steps && project.steps.length > 0 && { id: 'etapes', label: t.projects.steps },
    project.tech && project.tech.length > 0 && { id: 'technologies', label: t.projects.tech },
    project.results && project.results.length > 0 && { id: 'resultats', label: t.projects.results },
    project.where && project.where.length > 0 && { id: 'avancement', label: t.projects.where },
    project.takeaway && { id: 'enseignements', label: t.projects.learnings },
    project.gallery.length > 0 && { id: 'galerie', label: t.projects.gallery },
  ].filter(Boolean) as { id: string; label: string }[]

  return (
    <>
      <section className="relative overflow-hidden bg-wine text-cream">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_10%,rgba(239,111,135,0.16),transparent_70%)]" />
        <div className="container-x relative pb-12 pt-10 md:pb-16 md:pt-14">
          <Link
            to={hrefFor(lang, 'projects')}
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-blush transition-colors hover:text-coral"
          >
            <ArrowLeft size={14} />
            {t.common.backToProjects}
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div>
              <p className="eyebrow text-blush">
                {t.projects.label} · {project.index}
              </p>
              <h1 className="mt-4 text-[clamp(3rem,7.4vw,6rem)] text-cream">{project.name}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blush/85">
                {pick(project.tagline, lang)}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-cream/25 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-blush"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <dl className="border border-cream/20 bg-white/5 p-5">
              {project.facts.map((fact) => (
                <div
                  key={fact.label.fr}
                  className="flex items-start justify-between gap-4 border-b border-cream/10 py-2.5 last:border-b-0"
                >
                  <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-blush/80">
                    {pick(fact.label, lang)}
                  </dt>
                  <dd className="text-right text-xs font-medium leading-snug text-cream">
                    {pick(fact.value, lang)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="image-zoom mt-10 aspect-[21/9] overflow-hidden border border-cream/20">
            {project.cover ? (
              <img
                src={project.cover}
                alt={pick(project.coverAlt, lang)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-full items-end p-8"
                style={{ background: `linear-gradient(135deg, ${accent.light}, ${accent.dark})` }}
              >
                <span className="font-display text-[clamp(3rem,9vw,7rem)] font-extrabold tracking-tight text-white/90">
                  {project.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[210px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 py-14" aria-label={t.projects.label}>
              <p className="eyebrow text-coral">{t.projects.label}</p>
              <ul className="mt-4 space-y-2 border-l border-wine/15">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-1 pl-4 text-xs text-muted transition-colors hover:border-l hover:border-coral hover:text-wine"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-3xl py-14">
            {project.lookingFor && (
              <div className="mb-8 border-l-2 border-coral bg-blush px-5 py-4 text-sm leading-relaxed text-wine">
                {pick(project.lookingFor, lang)}
              </div>
            )}
            {project.problem && (
              <CaseBlock id="probleme" label={t.projects.problem}>
                <p className="text-base leading-relaxed text-muted md:text-lg">
                  {pick(project.problem, lang)}
                </p>
              </CaseBlock>
            )}

            {project.context && (
              <CaseBlock id="contexte" label={t.projects.problemLabel}>
                <p className="text-base leading-relaxed text-muted md:text-lg">
                  {pick(project.context, lang)}
                </p>
              </CaseBlock>
            )}

            {project.solution.length > 0 && (
              <CaseBlock id="solution" label={t.projects.solution}>
                <ul className="space-y-3">
                  {project.solution.map((line, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-relaxed text-ink md:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-coral" />
                      {pick(line, lang)}
                    </li>
                  ))}
                </ul>
              </CaseBlock>
            )}

            <CaseBlock id="role" label={t.projects.roleSection}>
              <p className="text-base leading-relaxed text-ink md:text-lg">
                {pick(project.roleDetail, lang)}
              </p>
              {project.contributions && (
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {project.contributions.map((line, index) => (
                    <li key={index} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-px w-4 shrink-0 bg-coral" />
                      {pick(line, lang)}
                    </li>
                  ))}
                </ul>
              )}
            </CaseBlock>

            {project.features && project.features.length > 0 && (
              <CaseBlock id="fonctionnalites" label={t.projects.features}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature, index) => (
                    <div key={index} className="border border-wine/15 bg-cream p-4">
                      <span className="font-display text-xs font-extrabold text-coral">
                        0{index + 1}
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-ink">{pick(feature, lang)}</p>
                    </div>
                  ))}
                </div>
              </CaseBlock>
            )}

            {project.steps && project.steps.length > 0 && (
              <CaseBlock id="etapes" label={t.projects.steps}>
                <ol className="space-y-4 border-l border-wine/20 pl-5">
                  {project.steps.map((step, index) => (
                    <li key={index} className="relative">
                      <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 border-2 border-paper bg-coral" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-coral">
                        {pick(step.date, lang)}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">{pick(step.text, lang)}</p>
                    </li>
                  ))}
                </ol>
              </CaseBlock>
            )}

            {project.tech && project.tech.length > 0 && (
              <CaseBlock id="technologies" label={t.projects.tech}>
                <div className="grid gap-5 sm:grid-cols-2">
                  {project.tech.map((group) => (
                    <div key={group.label.fr}>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                        {pick(group.label, lang)}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={pick(item, lang)}
                            className="border border-wine/20 bg-cream px-2.5 py-1 text-[11px] font-medium text-wine"
                          >
                            {pick(item, lang)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CaseBlock>
            )}

            {project.results && project.results.length > 0 && (
              <CaseBlock id="resultats" label={t.projects.results}>
                <ul className="space-y-3">
                  {project.results.map((result, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-relaxed text-ink md:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                      {pick(result, lang)}
                    </li>
                  ))}
                </ul>
              </CaseBlock>
            )}

            {project.where && project.where.length > 0 && (
              <CaseBlock id="avancement" label={t.projects.where}>
                <div className="grid gap-4 sm:grid-cols-3">
                  {project.where.map((item, index) => (
                    <div key={index} className="border-t-2 border-coral bg-cream p-4">
                      <span className="font-display text-lg font-extrabold text-coral">0{index + 1}</span>
                      <h3 className="mt-2 font-display text-sm font-bold text-wine">
                        {pick(item.title, lang)}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{pick(item.text, lang)}</p>
                    </div>
                  ))}
                </div>
              </CaseBlock>
            )}

            {project.takeaway && (
              <CaseBlock id="enseignements" label={t.projects.learnings}>
                <p className="border-l-2 border-coral pl-5 text-base leading-relaxed text-ink md:text-lg">
                  {pick(project.takeaway, lang)}
                </p>
              </CaseBlock>
            )}

            {project.quote && (
              <figure className="border-t border-wine/15 py-12">
                <Quote size={26} className="text-coral" />
                <blockquote className="mt-4 font-serif text-[clamp(1.5rem,3.4vw,2.4rem)] italic leading-snug text-wine">
                  « {pick(project.quote, lang)} »
                </blockquote>
              </figure>
            )}

            {project.gallery.length > 0 && (
              <CaseBlock id="galerie" label={t.projects.gallery}>
                <ProjectGallery project={project} />
              </CaseBlock>
            )}

            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-4 border-t border-wine/15 py-8">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-wine px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-wine"
                  >
                    {pick(link.label, lang)}
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            )}
          </article>
        </div>
      </div>

      <section className="border-t border-wine/15 bg-cream">
        <div className="container-x grid gap-px overflow-hidden md:grid-cols-2">
          <Link
            to={hrefFor(lang, 'project', { slug: previous.slug })}
            className="group flex flex-col gap-2 bg-cream p-7 transition-colors hover:bg-blush md:p-9"
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              <ArrowLeft size={13} /> {t.projects.previous}
            </span>
            <span className="font-display text-2xl font-bold text-wine">{previous.name}</span>
          </Link>
          <Link
            to={hrefFor(lang, 'project', { slug: next.slug })}
            className="group flex flex-col items-end gap-2 bg-cream p-7 text-right transition-colors hover:bg-blush md:p-9"
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              {t.projects.next} <ArrowUpRight size={13} />
            </span>
            <span className="font-display text-2xl font-bold text-wine">{next.name}</span>
          </Link>
        </div>
      </section>
    </>
  )
}

function CaseBlock({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="grid scroll-mt-28 gap-4 border-t border-wine/15 py-9 md:grid-cols-[150px_1fr] md:gap-8">
      <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-coral">{label}</h2>
      <div>{children}</div>
    </section>
  )
}

function ProjectGallery({ project }: { project: Project }) {
  const { lang } = useLanguage()
  const { open } = useViewer()
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {project.gallery.map((image, index) => (
        <Reveal key={image.src} delay={index * 60}>
          <button
            type="button"
            onClick={() =>
              open(
                project.gallery.map((item) => ({
                  kind: 'image' as const,
                  src: item.src,
                  alt: item.alt,
                  caption: item.caption,
                })),
                index,
              )
            }
            className="group block w-full overflow-hidden border border-wine/15 text-left"
            aria-label={`${pick(image.caption, lang)} — agrandir`}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={image.src}
                alt={pick(image.alt, lang)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="bg-paper px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              {pick(image.caption, lang)}
            </p>
          </button>
        </Reveal>
      ))}
    </div>
  )
}
