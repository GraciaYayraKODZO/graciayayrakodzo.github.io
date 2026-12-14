import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { ButtonLink, PageHero } from '../components/ui'

export function NotFoundPage() {
  const { t } = useLanguage()
  usePageMeta(`${t.notFound.title} — Graa`, t.meta.notFound)

  return (
    <>
      <PageHero eyebrow={t.notFound.eyebrow} title={t.notFound.title} intro={t.notFound.text} index="404">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="home" variant="cream">
            {t.notFound.cta}
          </ButtonLink>
          <ButtonLink to="projects" variant="outline-light">
            {t.notFound.projects}
          </ButtonLink>
        </div>
      </PageHero>
      <div className="section bg-paper">
        <div className="container-x">
          <p className="max-w-xl text-sm leading-relaxed text-muted">{t.notFound.text}</p>
        </div>
      </div>
    </>
  )
}
