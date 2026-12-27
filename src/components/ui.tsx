import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { pick } from '../lib/i18n'
import { hrefFor, type RouteKey } from '../lib/routes'
import type { Localized } from '../lib/types'
import { cn } from '../lib/utils'

/* ------------------------------------------------------------------ links */

export function LangLink({
  to,
  params,
  className,
  children,
  ...rest
}: {
  to: RouteKey
  params?: Record<string, string>
  className?: string
  children: ReactNode
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>) {
  const { lang } = useLanguage()
  return (
    <Link to={hrefFor(lang, to, params)} className={className} {...rest}>
      {children}
    </Link>
  )
}

/** External link that always opens safely in a new tab. */
export function ExternalLink({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string
  className?: string
  children: ReactNode
  ariaLabel?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  )
}

/* --------------------------------------------------------------- buttons */

type ButtonVariant = 'wine' | 'cream' | 'coral' | 'outline-light' | 'outline-dark'

const buttonStyles: Record<ButtonVariant, string> = {
  wine: 'bg-wine text-cream hover:bg-coral hover:text-wine',
  cream: 'bg-cream text-wine hover:bg-coral',
  coral: 'bg-coral text-wine hover:bg-cream',
  'outline-light': 'border border-cream/45 text-cream hover:bg-cream hover:text-wine',
  'outline-dark': 'border border-wine/45 text-wine hover:bg-wine hover:text-cream',
}

interface ButtonBaseProps {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  icon?: boolean
}

const buttonBase =
  'group inline-flex items-center justify-center gap-3 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300'

export function Button({ variant = 'wine', className, children, icon = true }: ButtonBaseProps) {
  return (
    <span className={cn(buttonBase, buttonStyles[variant], className)}>
      {children}
      {icon && <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </span>
  )
}

export function ButtonLink({
  to,
  params,
  variant = 'wine',
  className,
  children,
  icon = true,
}: ButtonBaseProps & { to: RouteKey; params?: Record<string, string> }) {
  return (
    <LangLink to={to} params={params} className={cn('group inline-flex', className)}>
      <Button variant={variant} icon={icon} className="w-full">
        {children}
      </Button>
    </LangLink>
  )
}

export function ButtonExternal({
  href,
  variant = 'wine',
  className,
  children,
  icon = true,
  download,
}: ButtonBaseProps & { href: string; download?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download={download || undefined}
      className={cn('group inline-flex', className)}
    >
      <Button variant={variant} icon={icon} className="w-full">
        {children}
      </Button>
    </a>
  )
}

export function ArrowLink({
  to,
  href,
  children,
  className,
}: {
  to?: RouteKey
  params?: Record<string, string>
  href?: string
  children: ReactNode
  className?: string
}) {
  const classes = cn(
    'group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]',
    className,
  )
  const content = (
    <>
      <span className="link-line">{children}</span>
      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }
  return (
    <LangLink to={to ?? 'home'} className={classes}>
      {content}
    </LangLink>
  )
}

/* ------------------------------------------------------------------ text */

export function RichText({
  text,
  className,
}: {
  text: Localized
  className?: string
}) {
  const { lang } = useLanguage()
  const parts = pick(text, lang).split(/(\*\*[^*]+\*\*)/g)
  return (
    <p className={className}>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-semibold text-wine">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow text-coral', className)}>{children}</p>
}

export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]',
        dark ? 'border-cream/30 text-blush' : 'border-wine/25 text-wine-500',
      )}
    >
      {children}
    </span>
  )
}

/* --------------------------------------------------------------- section */

export function SectionHead({
  label,
  titleA,
  titleB,
  intro,
  dark = false,
}: {
  label: string
  titleA: string
  titleB?: string
  intro?: string
  dark?: boolean
}) {
  return (
    <div className={cn("mb-10 grid gap-6 border-t pt-7 md:mb-14 md:grid-cols-[1.15fr_0.85fr] md:items-end", dark ? "border-cream/15" : "border-wine/15")}>
      <div>
        <p className={cn('eyebrow', dark ? 'text-blush' : 'text-coral')}>{label}</p>
        <h2
          className={cn(
            'mt-4 text-balance text-[clamp(2.15rem,5.2vw,4.1rem)]',
            dark ? 'text-cream' : 'text-wine',
          )}
        >
          {titleA}
          {titleB && (
            <>
              <br />
              <span className="text-coral">{titleB}</span>
            </>
          )}
        </h2>
      </div>
      {intro && (
        <p className={cn('max-w-md text-sm leading-relaxed md:justify-self-end', dark ? 'text-blush/85' : 'text-muted')}>
          {intro}
        </p>
      )}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  intro,
  index,
  children,
}: {
  eyebrow: string
  title: string
  intro?: string
  index?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-wine px-5 pb-14 pt-16 text-cream md:px-8 md:pb-20 md:pt-24">
      <div className="pointer-events-none absolute inset-y-0 left-8 hidden w-px bg-cream/10 md:block" />
      <div className="pointer-events-none absolute inset-y-0 right-8 hidden w-px bg-cream/10 md:block" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-blush/20" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full border border-blush/10" />
      <div className="container-x relative">
        <div className="flex items-start justify-between gap-6">
          <p className="eyebrow text-blush">{eyebrow}</p>
          {index && <span className="font-display text-sm font-bold tracking-widest text-coral">{index}</span>}
        </div>
        <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,7vw,5.6rem)] text-cream">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-blush/85 md:text-lg">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- reveal */

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const element = ref.current
    if (!element || visible) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ misc */

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="border border-dashed border-wine/25 px-6 py-14 text-center">
      <p className="text-sm text-muted">{children}</p>
    </div>
  )
}
