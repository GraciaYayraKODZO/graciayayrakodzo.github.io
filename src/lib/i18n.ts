import type { Lang, Localized } from './types'

/** Shorthand to declare a bilingual string. */
export const l = (fr: string, en: string): Localized => ({ fr, en })

/** Pick the value for a language. Plain strings are returned as-is. */
export function pick(value: Localized | string | undefined, lang: Lang): string {
  if (value === undefined) return ''
  return typeof value === 'string' ? value : value[lang]
}

export function pickAll(values: Localized[] | undefined, lang: Lang): string[] {
  return (values ?? []).map((value) => pick(value, lang))
}

export const LANG_LABEL: Record<Lang, string> = { fr: 'FR', en: 'EN' }

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'fr' || value === 'en'
}

export function detectLang(): Lang {
  try {
    const stored = window.localStorage.getItem('graa-language')
    if (isLang(stored)) return stored
    const browser = window.navigator.language?.toLowerCase() ?? 'fr'
    return browser.startsWith('en') ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}
