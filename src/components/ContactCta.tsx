import { useLanguage } from '../context/LanguageContext'
import { hrefFor } from '../lib/routes'
import { profile } from '../data/profile'
import { ButtonLink, LangLink } from './ui'

/**
 * Sage contact block used at the end of long pages. It deliberately avoids a
 * form: there is no backend, so the call to action is the real email address.
 */
export function ContactCta() {
  const { t, lang } = useLanguage()

  return (
    <section className="section bg-cream">
      <div className="container-x">
        <div className="relative overflow-hidden border border-wine bg-sage p-7 md:p-14">
          <span className="pointer-events-none absolute -right-8 -top-12 select-none font-display text-[11rem] leading-none text-white/45">
            ✽
          </span>
          <span className="pointer-events-none absolute -bottom-10 left-1/3 h-40 w-40 rounded-full border border-white/30" />

          <div className="relative grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <p className="eyebrow text-sage-deep">{t.sections.contactLabel}</p>
              <h2 className="mt-4 text-balance text-[clamp(2.2rem,5.4vw,4.4rem)] text-wine">
                {t.sections.contactTitleA}
                <br />
                <span className="text-oxblood">{t.sections.contactTitleB}</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-sage-deep md:text-base">
                {t.sections.contactText}
              </p>
              <p className="mt-3 max-w-lg text-sm font-semibold text-wine">
                {lang === 'fr'
                  ? 'Ouverte aux stages, aux jobs, aux bourses et aux collaborations.'
                  : 'Open to internships, jobs, scholarships and collaborations.'}
              </p>
            </div>
            <div className="md:justify-self-end">
              <ButtonLink to="contact" variant="wine">
                {t.sections.contactCta}
              </ButtonLink>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line"
                >
                  LinkedIn ↗
                </a>
                <LangLink to="cv" className="link-line">
                  {t.nav.cv} ↓
                </LangLink>
                <a
                  href={`${hrefFor(lang, 'contact')}#${lang === 'fr' ? 'cours-anglais' : 'english-lessons'}`}
                  className="link-line"
                >
                  {lang === 'fr' ? 'Je donne aussi des cours d’anglais' : 'I also teach English'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
