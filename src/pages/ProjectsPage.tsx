import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero, Reveal } from '../components/ui'
import { ProjectCard } from '../components/cards'
import { ContactCta } from '../components/ContactCta'

export function ProjectsPage() {
  const { t } = useLanguage()
  usePageMeta(`${t.nav.projects} — Graa · ${profile.displayName}`, t.meta.projects)

  return (
    <>
      <PageHero
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        intro={t.projects.intro}
        index="02"
      />

      <section className="section bg-paper">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 60} className="min-w-0">
                <ProjectCard project={project} cover />
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
            {t.projects.roleNote}
          </p>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
