import type { Lang } from './types'

/**
 * Bilingual route table. Slugs differ per language so both audiences get
 * readable URLs (e.g. /fr/a-propos and /en/about).
 */
export const ROUTES = {
  home: { fr: '', en: '' },
  about: { fr: 'a-propos', en: 'about' },
  projects: { fr: 'projets', en: 'projects' },
  project: { fr: 'projets/:slug', en: 'projects/:slug' },
  journey: { fr: 'parcours', en: 'journey' },
  commitments: { fr: 'engagements', en: 'commitments' },
  awards: { fr: 'distinctions', en: 'awards' },
  certifications: { fr: 'certifications', en: 'certifications' },
  press: { fr: 'presse', en: 'press' },
  gallery: { fr: 'galerie', en: 'gallery' },
  cv: { fr: 'cv', en: 'resume' },
  contact: { fr: 'contact', en: 'contact' },
} as const

export type RouteKey = keyof typeof ROUTES

export function hrefFor(lang: Lang, key: RouteKey, params?: Record<string, string>): string {
  const template = ROUTES[key][lang]
  let path: string = template
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      path = path.replace(`:${name}`, value)
    }
  }
  return path === '' ? `/${lang}` : `/${lang}/${path}`
}

/**
 * Returns the equivalent path in the other language, keeping the current page
 * (including project slugs) so the language switch never sends the visitor home.
 */
export function alternatePath(pathname: string, target: Lang): string {
  const segments = pathname.split('/').filter(Boolean)
  const current = segments[0]
  if (current !== 'fr' && current !== 'en') return `/${target}`
  const rest = segments.slice(1)
  const restPath = rest.join('/')

  for (const [key, route] of Object.entries(ROUTES)) {
    if (key === 'project') continue
    if (route[current] === restPath) {
      return route[target] === '' ? `/${target}` : `/${target}/${route[target]}`
    }
  }

  const projectPrefix = ROUTES.project[current].split('/:')[0]
  if (rest[0] === projectPrefix && rest[1]) {
    return `/${target}/${ROUTES.project[target].replace(':slug', rest[1])}`
  }
  return `/${target}`
}

export function isNavActive(pathname: string, lang: Lang, key: RouteKey, prefixOnly = false): boolean {
  const target = hrefFor(lang, key)
  if (target === `/${lang}`) return pathname === target
  return prefixOnly ? pathname.startsWith(target) : pathname === target
}
