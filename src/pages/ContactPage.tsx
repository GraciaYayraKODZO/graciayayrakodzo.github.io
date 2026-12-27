import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { pick } from '../lib/i18n'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { PageHero } from '../components/ui'

const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT ?? 'https://formsubmit.co/kodzoyayragracia@gmail.com'

const SUBJECTS = [
  { id: 'stage-emploi', label: { fr: 'Stage ou emploi', en: 'Internship or job' } },
  { id: 'cours-anglais', label: { fr: 'Cours d’anglais', en: 'English lessons' } },
  { id: 'bourse-programme', label: { fr: 'Bourse ou programme', en: 'Scholarship or programme' } },
  { id: 'collaboration', label: { fr: 'Collaboration', en: 'Collaboration' } },
  { id: 'autre', label: { fr: 'Autre', en: 'Other' } },
]

export function ContactPage() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const [subject, setSubject] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const timer = window.setTimeout(() => {
      const element = document.getElementById(id)
      if (element) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      }
    }, 60)
    return () => window.clearTimeout(timer)
  }, [])
  usePageMeta(`${t.nav.contact} — Graa · Yayra Gracia KODZO`, t.meta.contact)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard can be unavailable */
    }
  }

  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} index="09" />
      <section className="section bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-wine">{t.contact.profilesTitle}</h2>
            <div className="mt-6 border border-wine/15 bg-cream p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">E-mail</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="link-line break-all text-lg font-semibold text-wine">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-1.5 border border-wine/25 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-wine hover:bg-wine hover:text-cream"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? t.common.copied : t.common.copyEmail}
                </button>
              </div>
            </div>

            <ul className="mt-4 divide-y divide-wine/10 border border-wine/15 bg-cream">
              {[
                { label: 'LinkedIn', href: profile.linkedin },
                { label: 'Portfolio', href: profile.website },
              ].map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-4 px-6 py-4">
                  <span className="text-sm font-semibold text-wine">{item.label}</span>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-coral hover:text-wine"
                  >
                    {t.common.openTab} <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs text-muted">{t.contact.note}</p>
          </div>

          <div className="space-y-6">
            <div
              id={lang === 'fr' ? 'cours-anglais' : 'english-lessons'}
              className="scroll-mt-28 border-2 border-coral bg-blush p-6"
            >
              <p className="eyebrow">{lang === 'fr' ? 'Cours d’anglais' : 'English lessons'}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-wine">
                {lang === 'fr' ? 'Cours d’anglais' : 'English lessons'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {lang === 'fr'
                  ? 'Pour les élèves, les étudiants, les professionnels et toute personne qui veut progresser.'
                  : 'For pupils, students, professionals and anyone who wants to improve.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubject(lang === 'fr' ? 'Cours d’anglais' : 'English lessons')
                  window.setTimeout(() => {
                    document.getElementById('formulaire')?.scrollIntoView({
                      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                      block: 'start',
                    })
                  }, 30)
                }}
                className="mt-5 inline-flex items-center gap-2 bg-wine px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-coral hover:text-wine"
              >
                {lang === 'fr' ? 'Demander un cours' : 'Request a lesson'}
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="border-l-2 border-coral bg-cream p-6">
              <h2 className="font-display text-xl font-bold text-wine">{t.contact.responseTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.contact.responseText}</p>
            </div>
            <div className="border border-wine/15 bg-cream p-6">
              <h2 className="font-display text-xl font-bold text-wine">{t.contact.locationTitle}</h2>
              <p className="mt-2 font-display text-2xl font-bold text-coral">{pick(profile.location, lang)}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted">{t.contact.availability}</p>
            </div>
          </div>

          <div id="formulaire" className="scroll-mt-28 mt-16 border-t border-wine/15 pt-12">
            <div className="max-w-2xl">
              <p className="eyebrow text-coral">{lang === 'fr' ? 'Écrire à Gracia' : 'Write to Gracia'}</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,2.9rem)] text-wine">
                {lang === 'fr' ? 'Un message, un projet, une idée ?' : 'A message, a project, an idea?'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {lang === 'fr'
                  ? 'Tous les champs sont obligatoires. Votre message arrive directement dans ma boîte mail.'
                  : 'All fields are required. Your message goes straight to my inbox.'}
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={async (event) => {
                event.preventDefault()
                const form = event.currentTarget
                setStatus('sending')
                const data = new FormData(form)
                try {
                  const response = await fetch(FORM_ENDPOINT, {
                    method: 'POST',
                    headers: { Accept: 'application/json' },
                    body: data,
                  })
                  if (!response.ok) throw new Error('send failed')
                  setStatus('success')
                  form.reset()
                  setSubject('')
                } catch {
                  setStatus('error')
                }
              }}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                  {lang === 'fr' ? 'Nom' : 'Name'} *
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="mt-2 w-full border border-wine/25 bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-coral"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                  {lang === 'fr' ? 'E-mail' : 'Email'} *
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full border border-wine/25 bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-coral"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                  {lang === 'fr' ? 'Sujet' : 'Subject'} *
                </span>
                <select
                  name="subject"
                  required
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className="mt-2 w-full border border-wine/25 bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-coral"
                >
                  <option value="">{lang === 'fr' ? 'Choisir un sujet' : 'Choose a subject'}</option>
                  {SUBJECTS.map((option) => (
                    <option key={option.id} value={option.label[lang]}>
                      {option.label[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-wine">
                  {lang === 'fr' ? 'Message' : 'Message'} *
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-y border border-wine/25 bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-coral"
                />
              </label>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 bg-wine px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-wine disabled:opacity-60"
                >
                  {status === 'sending'
                    ? lang === 'fr'
                      ? 'Envoi…'
                      : 'Sending…'
                    : lang === 'fr'
                      ? 'Envoyer le message'
                      : 'Send the message'}
                </button>
              </div>
              {status === 'success' && (
                <p className="border-l-2 border-coral bg-blush px-4 py-3 text-sm text-wine sm:col-span-2" role="status">
                  {lang === 'fr'
                    ? 'Merci, votre message est bien parti. Je réponds en général sous quelques jours.'
                    : 'Thank you, your message has been sent. I usually reply within a few days.'}
                </p>
              )}
              {status === 'error' && (
                <p className="border-l-2 border-wine bg-paper px-4 py-3 text-sm text-wine sm:col-span-2" role="alert">
                  {lang === 'fr'
                    ? 'L’envoi a échoué. Écrivez-moi directement à '
                    : 'The message could not be sent. Email me directly at '}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
