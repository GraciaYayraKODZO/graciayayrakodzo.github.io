import { useLanguage } from '../context/LanguageContext'
import { useViewer } from '../context/LightboxContext'
import { profile } from '../data/profile'
import { awards } from '../data/awards'
import { certifications } from '../data/certifications'
import { galleryPhotos } from '../data/photos'
import { pressItems } from '../data/press'
import { projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { l, pick } from '../lib/i18n'
import { cn } from '../lib/utils'
import { ArrowLink, ButtonLink, Eyebrow, Reveal, RichText, SectionHead, Tag } from '../components/ui'
import { AwardRow, ProjectCard } from '../components/cards'
import { ContactCta } from '../components/ContactCta'
import { ArrowUpRight } from 'lucide-react'

const TECH_WORDS = ['HTML', 'CSS', 'JavaScript', 'React', 'Flutter', 'Produit']

export function HomePage() {
  const { lang, t } = useLanguage()
  const { open } = useViewer()
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const others = projects.filter((project) => project.slug !== featured.slug)
  const teaserPhotos = galleryPhotos.slice(0, 6)
  const teaserCerts = certifications.slice(0, 4)

  usePageMeta(
    `${pick(profile.motto, lang)} — Graa · ${profile.displayName}`,
    t.meta.home,
  )

  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <ProjectsSection featured={featured} others={others} />
      <AwardsSection />
      <NowSection />
      <CertificationsTeaser items={teaserCerts} />
      <GalleryTeaser photos={teaserPhotos} open={open} />
      <PressSection />
      <ContactCta />
    </>
  )
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  const { lang, t } = useLanguage()
  return (
    <section className="relative overflow-hidden bg-wine text-cream">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_65%_at_78%_30%,rgba(239,111,135,0.16),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-8 hidden w-px bg-cream/10 md:block" />
      <div className="pointer-events-none absolute inset-y-0 right-8 hidden w-px bg-cream/10 md:block" />

      <div className="container-x relative grid gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pb-24">
        <div className="relative z-10">
          <p className="eyebrow flex flex-wrap items-center gap-3 text-blush">
            <span>{t.hero.eyebrow}</span>
            <span className="text-coral">✽</span>
            <span>{t.hero.location}</span>
          </p>

          <h1 className="mt-7 font-display text-[clamp(3rem,8.2vw,6.8rem)] font-extrabold leading-[0.88] tracking-[-0.05em]">
            <span className="mb-3 block text-[0.3em] font-bold tracking-[0.02em] text-blush/80">
              {t.hero.hello}
            </span>
            <span className="display-outline block text-cream">Yayra</span>
            <span className="block text-coral">Gracia</span>
            <span className="block text-[0.64em] tracking-[-0.04em]">
              KODZO<span className="text-gold">.</span>
            </span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-blush/85 md:text-lg">
            {t.hero.callMe} <strong className="font-semibold text-cream">Graa</strong>.
            <br />
            {t.hero.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink to="projects" variant="cream">
              {t.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink to="cv" variant="outline-light">
              {t.hero.ctaCv}
            </ButtonLink>
          </div>

          <div className="mt-10 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-blush/65">
            <span className="h-px w-10 bg-coral" />
            {t.hero.motto}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[460px]">
          <div className="pointer-events-none absolute -right-6 top-[4%] h-24 w-24 rounded-full border border-coral/50" />
          <div className="pointer-events-none absolute -left-8 bottom-[12%] h-14 w-14 rounded-full border border-gold/40" />
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute inset-x-4 bottom-0 top-[7%] rounded-t-[999px] bg-blush" />
            <img
              src={profile.portraitCutout}
              alt={pick(profile.role, lang)}
              width={912}
              height={1140}
              className="absolute inset-x-0 bottom-0 mx-auto h-[97%] w-auto object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.35)]"
            />
            <div className="absolute -right-2 top-[5%] rotate-6 bg-coral px-4 py-3 text-wine shadow-lg md:-right-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em]">{t.hero.stickerTop}</p>
              <p className="mt-0.5 font-display text-sm font-extrabold">{t.hero.stickerBottom}</p>
            </div>
            <div className="absolute -bottom-1 -left-3 flex items-start gap-3 md:-left-6">
              <span className="font-display text-2xl font-extrabold leading-none text-coral">01</span>
              <p className="max-w-[120px] text-[9px] font-bold uppercase leading-snug tracking-[0.12em] text-blush/85">
                {t.hero.note}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/15">
        <div className="container-x flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blush/60">
            {t.hero.techLabel}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/80">
            {TECH_WORDS.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const { lang, t } = useLanguage()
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

/* ----------------------------------------------------------------- about */

function AboutSection() {
  const { lang, t } = useLanguage()
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <SectionHead
          label={t.sections.aboutLabel}
          titleA={t.sections.aboutTitleA}
          titleB={t.sections.aboutTitleB}
          intro={t.sections.aboutCta}
        />
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-16">
          <Reveal>
            <div className="relative max-w-md">
              <div className="absolute -left-3 -top-3 h-full w-full border border-coral/60" />
              <img
                src={profile.portrait}
                alt={profile.displayName}
                width={1122}
                height={1402}
                loading="eager"
                className="relative aspect-[4/5] w-full object-cover"
              />
              <span className="absolute bottom-0 right-0 bg-wine px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-cream">
                {t.hero.location} ✽
              </span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="max-w-xl">
              <RichText text={l(t.sections.aboutText, t.sections.aboutText)} className="text-lg leading-relaxed text-muted" />
              <RichText text={l(t.sections.aboutText2, t.sections.aboutText2)} className="mt-4 text-base leading-relaxed text-muted" />
              <div className="mt-8 flex flex-wrap gap-2">
                {profile.pillars.map((pillar) => (
                  <Tag key={pillar.id}>{pick(pillar.title, lang)}</Tag>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-7">
                <ArrowLink to="about">{t.common.readMore}</ArrowLink>
                <ArrowLink to="journey">{t.sections.aboutCta}</ArrowLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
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
      id: 'agriflash',
      title: l('AgriFlash', 'AgriFlash'),
      text: l(
        'Développement de la plateforme et validation de son modèle.',
        'Developing the platform and validating its model.',
      ),
      status: l('En cours', 'Ongoing'),
      to: 'project' as const,
      params: { slug: 'agriflash' },
    },
    {
      id: 'startup-loop',
      title: l('Startup Loop · Innov’Up (FEFA-TOGO)', 'Startup Loop · Innov’Up (FEFA-TOGO)'),
      text: l(
        'Accompagnement de six mois à Lomé : formation, coaching et suivi. Je travaille sur la proposition de valeur d’AgriFlash, sa validation auprès des producteurs et son pitch.',
        'Six months of support in Lomé: training, coaching and follow-up. I work on AgriFlash’s value proposition, field validation with farmers and its pitch.',
      ),
      status: l('En cours', 'Ongoing'),
    },
    {
      id: 'nana-tech',
      title: l('Nana Tech Summer Camp · Djanta Tech Hub', 'Nana Tech Summer Camp · Djanta Tech Hub'),
      text: l(
        'Préincubation de trois semaines pour les femmes dans la Tech. Membre de l’équipe AgriFlash ; attestation délivrée le 6 novembre 2026.',
        'Three-week pre-incubation for women in Tech. AgriFlash team member; certificate issued on 6 November 2026.',
      ),
      status: l('Terminé', 'Completed'),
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
        <div className="grid gap-px overflow-hidden border border-cream/15 bg-cream/15 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <article className="flex h-full flex-col bg-wine p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm font-extrabold tracking-widest text-coral">
                    0{index + 1}
                  </span>
                  <span className="border border-cream/25 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-blush">
                    {pick(item.status, lang)}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-cream">{pick(item.title, lang)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-blush/80">{pick(item.text, lang)}</p>
                {item.to && (
                  <ArrowLink to={item.to} params={item.params} className="mt-auto pt-6 text-coral">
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

/* -------------------------------------------------------- certifications */

function CertificationsTeaser({ items }: { items: typeof certifications }) {
  const { lang, t } = useLanguage()
  const { open } = useViewer()
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>{t.sections.certsLabel}</Eyebrow>
            <h2 className="mt-3 text-balance text-[clamp(2rem,4.6vw,3.6rem)] text-wine">
              {t.sections.certsTitleA}
              <br />
              <span className="text-coral">{t.sections.certsTitleB}</span>
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-sm text-muted">{t.sections.certsIntro}</p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
              {certifications.length} {t.certifications.count}
            </p>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((certification, index) => (
            <button
              key={certification.id}
              type="button"
              onClick={() =>
                open(
                  certifications.map((item) => ({
                    kind: item.isPdf ? 'pdf' : 'image',
                    src: item.file,
                    alt: item.title,
                    caption: item.title,
                    title: item.title,
                    meta: item.org,
                  })),
                  index,
                )
              }
              className="group border border-wine/15 bg-cream p-2 transition-colors hover:border-coral"
              aria-label={`${pick(certification.title, lang)} — ouvrir`}
            >
              <div
                className="overflow-hidden bg-paper"
                style={{ aspectRatio: String(certification.ratio) }}
              >
                <img
                  src={certification.preview}
                  alt={pick(certification.title, lang)}
                  loading="lazy"
                  className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </button>
          ))}
        </div>
        <div className="mt-7 flex justify-end">
          <ArrowLink to="certifications">{t.common.viewAll}</ArrowLink>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- gallery */

function GalleryTeaser({
  photos,
  open,
}: {
  photos: typeof galleryPhotos
  open: ReturnType<typeof useViewer>['open']
}) {
  const { lang, t } = useLanguage()
  return (
    <section className="section bg-cream">
      <div className="container-x">
        <SectionHead
          label={t.sections.galleryLabel}
          titleA={t.sections.galleryTitleA}
          titleB={t.sections.galleryTitleB}
          intro={t.sections.galleryIntro}
        />
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                open(
                  galleryPhotos.map((item) => ({
                    kind: 'image' as const,
                    src: item.src,
                    alt: item.alt,
                    caption: item.caption,
                  })),
                  galleryPhotos.findIndex((item) => item.id === photo.id),
                )
              }
              className={cn(
                'group relative overflow-hidden border border-wine/15 bg-wine',
                index === 0 && 'col-span-2 row-span-2',
              )}
              aria-label={`${pick(photo.caption, lang)} — agrandir`}
            >
              <img
                src={photo.src}
                alt={pick(photo.alt, lang)}
                loading="lazy"
                className={cn(
                  'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105',
                  index !== 0 && 'aspect-[4/3]',
                )}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine/85 to-transparent p-3 pt-8 text-left text-[9px] font-semibold uppercase tracking-[0.1em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {pick(photo.caption, lang)}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <ArrowLink to="gallery">{t.common.viewAll}</ArrowLink>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- press */

function PressSection() {
  const { lang, t } = useLanguage()
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <SectionHead
          label={t.sections.pressLabel}
          titleA={t.sections.pressTitleA}
          titleB={t.sections.pressTitleB}
          intro={t.press.intro}
        />
        <div className="border-t border-wine/20">
          {pressItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 border-b border-wine/20 py-6 md:grid-cols-[190px_1fr_28px] md:items-start md:gap-6"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-coral">
                  {pick(item.kind, lang)}
                </p>
                <p className="mt-1 text-xs text-muted">{pick(item.source, lang)}</p>
                <p className="text-xs text-muted">{pick(item.date, lang)}</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold leading-snug text-wine transition-colors group-hover:text-coral md:text-xl">
                  {pick(item.title, lang)}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{pick(item.desc, lang)}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                  {pick(item.cta, lang)} <ArrowUpRight size={12} />
                </span>
              </div>
              <ArrowUpRight size={20} className="hidden text-coral md:block" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
