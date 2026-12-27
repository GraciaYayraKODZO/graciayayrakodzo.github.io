import { useLanguage } from '../context/LanguageContext'
import { useViewer } from '../context/LightboxContext'
import { engagements } from '../data/engagements'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { ArrowUpRight } from 'lucide-react'
import { PageHero, Reveal } from '../components/ui'
import { ContactCta } from '../components/ContactCta'

export function CommitmentsPage() {
  const { lang, t } = useLanguage()
  const { open } = useViewer()

  usePageMeta(`${t.nav.commitments} — Graa · Yayra Gracia KODZO`, t.meta.commitments)

  return (
    <>
      <PageHero
        eyebrow={t.commitments.eyebrow}
        title={t.commitments.title}
        intro={t.commitments.intro}
        index="04"
      />

      <section className="section bg-paper">
        <div className="container-x space-y-16">
          {engagements.map((engagement) => (
            <Reveal key={engagement.id}>
              <article className="grid gap-8 border-t border-wine/20 pt-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <p className="eyebrow text-coral">{pick(engagement.role, lang)}</p>
                  <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.6rem)] text-wine">
                    {pick(engagement.org, lang)}
                  </h2>
                  {engagement.period.fr && (
                    <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                      {pick(engagement.period, lang)}
                    </p>
                  )}
                  <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                    {pick(engagement.intro, lang)}
                  </p>
                  {engagement.bullets.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {engagement.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex} className="flex gap-3 text-sm leading-relaxed text-ink">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-coral" />
                          {pick(bullet, lang)}
                        </li>
                      ))}
                    </ul>
                  )}

                  {engagement.closing && (
                    <p className="mt-5 border-l-2 border-coral pl-4 text-sm italic leading-relaxed text-wine">
                      {pick(engagement.closing, lang)}
                    </p>
                  )}

                  {engagement.link && (
                    <div className="mt-7 border border-wine/15 bg-paper p-4">
                      <a
                        href={engagement.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-wine hover:text-coral"
                      >
                        {pick(engagement.link.label, lang)}
                        <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      {engagement.credit && (
                        <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-muted">
                          {pick(engagement.credit, lang)}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {engagement.images.length > 0 && (
                  <div
                    className={
                      engagement.images.length > 2
                        ? 'grid grid-cols-2 gap-2'
                        : 'grid gap-2'
                    }
                  >
                    {engagement.images.map((image, imageIndex) => (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() =>
                          open(
                            engagement.images.map((item) => ({
                              kind: 'image' as const,
                              src: item.src,
                              alt: item.alt,
                              caption: item.caption,
                            })),
                            imageIndex,
                          )
                        }
                        className={`group relative overflow-hidden border border-wine/15 bg-wine ${
                          engagement.images.length > 2 && imageIndex === 0 ? 'col-span-2' : ''
                        }`}
                        aria-label={`${pick(image.caption, lang)} — agrandir`}
                      >
                        <img
                          src={image.src}
                          alt={pick(image.alt, lang)}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine/85 to-transparent p-3 pt-8 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-cream">
                          {pick(image.caption, lang)}
                        </span>
                      </button>
                    ))}
                    <p className="col-span-full text-[10px] uppercase tracking-[0.12em] text-muted">
                      {t.commitments.photosNote}
                    </p>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  )
}
