import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { ContactCta } from '../components/ContactCta'
import { ArrowLink, ButtonLink, PageHero, Reveal, Tag } from '../components/ui'
import type { Localized } from '../lib/types'

export function AboutPage() {
  const { lang, t } = useLanguage()
  usePageMeta(`${t.nav.about} — Graa · ${profile.displayName}`, t.meta.about)

  return (
    <>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        intro={t.about.intro}
        index="01"
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink to="projects" variant="cream">
            {t.about.ctaProjects}
          </ButtonLink>
          <ButtonLink to="cv" variant="outline-light">
            {t.about.ctaCv}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-paper">
        <div className="container-x">
          <p className="eyebrow text-coral">{t.about.storyTitle}</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-ink md:text-lg">{t.about.story1}</p>
              <p className="text-base leading-relaxed text-muted md:text-lg">{t.about.story2}</p>
            </div>
            <div>
              <div className="mt-8 flex flex-wrap gap-2">
                {profile.pillars.map((pillar) => (
                  <Tag key={pillar.id}>{pick(pillar.title, lang)}</Tag>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-7">
                <ArrowLink to="projects">{t.about.ctaProjects}</ArrowLink>
                <ArrowLink to="cv">{t.about.ctaCv}</ArrowLink>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-5 border-t border-wine/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {profile.pillars.map((pillar, index) => (
              <div key={pillar.id} className="border-l-2 border-coral/70 pl-4">
                <span className="font-display text-xs font-extrabold text-coral">0{index + 1}</span>
                <h3 className="mt-1 font-display text-base font-bold text-wine">
                  {pick(pillar.title, lang)}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{pick(pillar.text, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-coral">{t.cv.profileTitle}</p>
              <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] text-wine">
                {t.about.skillsTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">{t.about.skillsIntro}</p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <SkillGroup title={t.about.techTitle} items={profile.skills.technical} />
            <SkillGroup title={t.about.toolsTitle} items={profile.skills.tools} />
            <SkillGroup title={t.about.softTitle} items={profile.skills.transversal} />
          </div>

          <div className="mt-14 grid gap-10 border-t border-wine/15 pt-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-bold text-wine">{t.about.languagesTitle}</h3>
              <ul className="mt-4 divide-y divide-wine/10">
                {profile.languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-sm font-semibold text-wine">{language.name}</span>
                    <span className="text-xs text-muted">{pick(language.level, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-wine">{t.about.interestsTitle}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <Tag key={interest.fr}>{pick(interest, lang)}</Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow text-coral">{t.about.valuesTitle}</p>
            <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] text-wine">{t.about.valuesIntro}</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {t.about.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <article className="h-full border border-wine/15 bg-cream p-6">
                  <span className="font-display text-3xl font-extrabold text-coral">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-wine">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-7">
            <ArrowLink to="journey">{t.nav.journey}</ArrowLink>
            <ArrowLink to="contact">{t.nav.contact}</ArrowLink>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  )
}

function SkillGroup({ title, items }: { title: string; items: (string | Localized)[] }) {
  const { lang } = useLanguage()
  return (
    <div>
      <h3 className="font-display text-lg font-bold text-wine">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-coral" />
            {pick(item, lang)}
          </li>
        ))}
      </ul>
    </div>
  )
}
