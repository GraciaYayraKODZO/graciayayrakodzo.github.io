import type { CSSProperties } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { HeroField } from '../components/HeroField'
import { TiltCard } from '../components/TiltCard'
import { profile } from '../data/profile'
import { awards } from '../data/awards'
import { projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { l, pick } from '../lib/i18n'
import { ArrowLink, ButtonLink, Reveal, SectionHead } from '../components/ui'
import { AwardRow, ProjectCard } from '../components/cards'
import { ContactCta } from '../components/ContactCta'

const TECH_WORDS = ['HTML', 'CSS', 'JavaScript', 'React', 'Flutter']

export function HomePage() {
  const { lang, t } = useLanguage()
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const others = projects.filter((project) => project.slug !== featured.slug).slice(0, 2)

  usePageMeta(
    `${pick(profile.motto, lang)} — Graa · ${profile.displayName}`,
    t.meta.home,
  )

  return (
    <>
      <Hero />
      <Marquee />
      <ProjectsSection featured={featured} others={others} />
      <AwardsSection />
      <NowSection />
      <ContactCta />
    </>
  )
}

/* ------------------------------------------------------------------ hero */

function Letters({
  text,
  className,
  start,
  dot,
}: {
  text: string
  className?: string
  start: number
  dot?: boolean
}) {
  return (
    <>
      {text.split('').map((char, index) => (
        <span
          key={`${char}-${index}`}
          className={`hero-letter ${className ?? ''}`}
          style={{ '--i': start + index } as CSSProperties}
        >
          {char}
        </span>
      ))}
      {dot && (
        <span className="hero-letter text-gold" style={{ '--i': start + text.length } as CSSProperties}>
          .
        </span>
      )}
    </>
  )
}

function Hero() {
  const { lang, t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-wine text-cream">
      <HeroField />
      <span className="hero__watermark" aria-hidden="true">Graa</span>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_65%_at_78%_30%,rgba(239,111,135,0.16),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-8 hidden w-px bg-cream/10 md:block" />
      <div className="pointer-events-none absolute inset-y-0 right-8 hidden w-px bg-cream/10 md:block" />
      <span className="hero__rail" aria-hidden="true">Portfolio · 2026 · Lomé</span>

      <div className="container-x relative grid gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pb-24">
        <div className="relative z-10">
          <p className="hero__eyebrow eyebrow rule-label flex flex-wrap items-center gap-3 text-blush">
            <span>{t.hero.eyebrow}</span>
            <span className="text-coral">✽</span>
            <span>{t.hero.location}</span>
          </p>

          <h1
            aria-label="Yayra Gracia KODZO"
            className="hero-title mt-7 font-display text-[clamp(2.7rem,8vw,6.6rem)] font-extrabold leading-[0.9] tracking-[-0.05em]"
          >
            <span className="sr-only">Yayra Gracia KODZO</span>{' '}
            <span aria-hidden="true" className="block">
              <span className="hero__hello mb-3 block text-[0.3em] font-bold tracking-[0.02em] text-blush/80">
                {t.hero.hello}
              </span>{' '}
              <span className="hero-line block text-cream">
                <Letters text="Yayra" className="display-outline text-cream" start={0} />
              </span>{' '}
              <span className="hero-line block text-coral">
                <Letters text="Gracia" className="text-coral" start={6} />
              </span>{' '}
              <span className="hero-line block text-[0.64em] text-cream">
                <Letters text="KODZO" start={13} dot />
              </span>
            </span>
          </h1>

          <p className="hero__call mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-blush/75">
            {t.hero.callMe}
          </p>

          <p className="hero-signature mt-2 flex items-center gap-3.5">
            <span className="h-px w-5 bg-gold/70 md:w-9" aria-hidden="true" />
            <span className="hero-signature__wrap">
              <span className="hero-signature__text">
                Graa<span className="hero-signature__dot" aria-hidden="true">.</span>
              </span>
              <svg
                className="hero-signature__stroke"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path className="hero-signature__stroke-main" d="M4 9 C50 4 120 5 196 8" pathLength={1} />
                <path className="hero-signature__stroke-second" d="M12 16 C70 12 130 13 186 15" pathLength={1} />
              </svg>
            </span>
            <span className="h-px w-5 bg-gold/70 md:w-9" aria-hidden="true" />
          </p>

          <p className="hero__lead mt-6 max-w-md text-base leading-relaxed text-blush/85 md:text-lg">
            {t.hero.lead}
          </p>

          <div className="hero__actions mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink to="projects" variant="cream">
              {t.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink to="cv" variant="outline-light">
              {t.hero.ctaCv}
            </ButtonLink>
          </div>

          <div className="mt-10 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-blush/85">
            <span className="h-px w-10 bg-coral" />
            {t.hero.motto}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[480px]">
          <span className="hero__frame" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-6 top-[4%] h-24 w-24 rounded-full border border-coral/50" />
          <div className="pointer-events-none absolute -left-8 bottom-[12%] h-14 w-14 rounded-full border border-coral/40" />
          <div className="hero-photo">
            <TiltCard className="relative aspect-[4/5] w-full">
              <div className="absolute inset-x-4 bottom-0 top-[7%] rounded-t-[999px] bg-blush" />
              <img
                src={profile.portraitCutout}
                srcSet="/photos/portrait-cutout-700.webp 700w, /photos/portrait-cutout-1100.webp 1100w, /photos/portrait-cutout.webp 1824w"
                sizes="(max-width: 1024px) 78vw, 460px"
                alt={pick(profile.role, lang)}
                width={912}
                height={1140}
                decoding="async"
                className="absolute inset-x-0 bottom-0 mx-auto h-[97%] w-auto object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.35)]"
                style={{ transform: 'translateZ(28px)' }}
              />
              <div
                className="hero__sticker absolute right-2 top-[2%] rotate-6 bg-coral px-3 py-2 text-wine shadow-lg md:-right-4 md:top-[5%] md:px-4 md:py-3"
                style={{ transform: 'rotate(6deg) translateZ(56px)' }}
              >
                <p className="text-[8px] font-bold uppercase tracking-[0.14em] md:text-[9px] md:tracking-[0.16em]">{t.hero.stickerTop}</p>
                <p className="mt-0.5 font-display text-xs font-extrabold md:text-sm">{t.hero.stickerBottom}</p>
              </div>
              <div
                className="hero__note absolute -bottom-14 left-0 flex items-start gap-3 bg-wine px-3 py-2 shadow-lg md:-left-6"
                style={{ transform: 'translateZ(44px)' }}
              >
                <span className="font-display text-2xl font-extrabold leading-none text-coral">01</span>
                <p className="max-w-[120px] text-[9px] font-bold uppercase leading-snug tracking-[0.12em] text-blush/85">
                  {t.hero.note}
                </p>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      <div className="hero__strip relative border-t border-cream/15">
        <div className="container-x flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blush/80">
            {t.hero.techLabel}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/90">
            {[...TECH_WORDS, lang === 'fr' ? 'Produit' : 'Product'].map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const { lang } = useLanguage()
  const words = pick(profile.motto, lang)
    .split('.')
    .map((word) => word.trim())
    .filter(Boolean)

  return (
    <div className="marquee overflow-hidden border-b border-wine/15 bg-blush py-3" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center gap-8 pr-8">
            {[...words, ...words, ...words].map((word, index) => (
              <span key={`${half}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="font-display text-lg font-bold uppercase tracking-[0.12em] text-wine">
                  {word}
                </span>
                <span className="text-coral">✽</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- projects */

function ProjectsSection({
  featured,
  others,
}: {
  featured: (typeof projects)[number]
  others: (typeof projects)[number][]
}) {
  const { t } = useLanguage()
  return (
    <section className="section bg-cream">
      <div className="container-x">
        <SectionHead
          label={t.sections.projectsLabel}
          titleA={t.sections.projectsTitleA}
          titleB={t.sections.projectsTitleB}
          intro={t.sections.projectsIntro}
        />
        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal className="lg:row-span-3">
            <ProjectCard project={featured} large />
          </Reveal>
          {others.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-end">
          <ArrowLink to="projects">{t.common.viewAll}</ArrowLink>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- awards */

function AwardsSection() {
  const { t } = useLanguage()
  const visible = awards.slice(0, 3)
  return (
    <section className="section bg-blush">
      <div className="container-x">
        <SectionHead
          label={t.sections.awardsLabel}
          titleA={t.sections.awardsTitleA}
          titleB={t.sections.awardsTitleB}
          intro={t.sections.awardsIntro}
        />
        <div className="border-b border-wine/20">
          {visible.map((award) => (
            <AwardRow key={award.id} award={award} />
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <ArrowLink to="awards">{t.common.viewAll}</ArrowLink>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------- now */

function NowSection() {
  const { lang, t } = useLanguage()
  const items = [
    {
      id: 'ecole',
      title: l('École', 'School'),
      text: l(
        '2e année de développement web et mobile à iPNet Institute of Technology.',
        '2nd year in web & mobile development at iPNet Institute of Technology.',
      ),
      to: undefined,
    },
    {
      id: 'anglais',
      title: l('English Access Scholarship Program', 'English Access Scholarship Program'),
      text: l('Programme de deux ans, de 2026 à 2028.', 'Two-year programme, 2026–2028.'),
    },
    {
      id: 'agriflash',
      title: 'AgriFlash',
      text: l(
        'Nous cherchons nos premiers utilisateurs : producteurs et acheteurs au Togo.',
        'We are looking for our first users: farmers and buyers in Togo.',
      ),
      to: 'project' as const,
      params: { slug: 'agriflash' },
    },
    {
      id: 'innovup',
      title: l('Innov’Up', 'Innov’Up'),
      text: l('Accompagnement à l’incubateur.', 'Support at the incubator.'),
    },
    {
      id: 'ecocomfort',
      title: 'EcoComfort',
      text: l('Production et ventes.', 'Production and sales.'),
      to: 'project' as const,
      params: { slug: 'ecocomfort' },
    },
  ]

  return (
    <section className="section bg-wine text-cream">
      <div className="container-x">
        <SectionHead
          label={t.sections.nowLabel}
          titleA={t.sections.nowTitleA}
          titleB={t.sections.nowTitleB}
          dark
        />
        <div className="grid gap-px overflow-hidden border border-cream/15 bg-cream/15 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 60}>
              <article className="flex h-full flex-col bg-wine p-5 md:p-6">
                <span className="font-display text-sm font-extrabold tracking-widest text-gold">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-balance font-display text-lg font-bold leading-snug text-cream">{pick(item.title, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blush/80">{pick(item.text, lang)}</p>
                {item.to && (
                  <ArrowLink to={item.to} params={item.params} className="mt-auto pt-5 text-coral">
                    {t.projects.label}
                  </ArrowLink>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
