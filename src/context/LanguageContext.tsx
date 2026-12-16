/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DICTIONARIES, type UIDictionary } from '../i18n/ui'
import { alternatePath } from '../lib/routes'
import type { Lang } from '../lib/types'

interface LanguageContextValue {
  lang: Lang
  t: UIDictionary
  setLang: (lang: Lang) => void
  switchTo: (lang: Lang) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({
  lang,
  children,
}: {
  lang: Lang
  children: React.ReactNode
}) {
  const navigate = useNavigate()
  const location = useLocation()

  const switchTo = useCallback(
    (target: Lang) => alternatePath(location.pathname, target),
    [location.pathname],
  )

  const setLang = useCallback(
    (target: Lang) => {
      try {
        window.localStorage.setItem('graa-language', target)
      } catch {
        /* storage can be unavailable in private mode */
      }
      navigate(switchTo(target))
    },
    [navigate, switchTo],
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({ lang, t: DICTIONARIES[lang], setLang, switchTo }),
    [lang, setLang, switchTo],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return context
}
