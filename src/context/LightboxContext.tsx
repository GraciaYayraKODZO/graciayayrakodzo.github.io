/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { Localized } from '../lib/types'
import { Lightbox } from '../components/Lightbox'

export interface ViewerItem {
  kind: 'image' | 'pdf'
  src: string
  caption?: Localized
  alt?: Localized
  title?: Localized
  meta?: Localized
}

interface LightboxContextValue {
  open: (items: ViewerItem[], index?: number) => void
  close: () => void
}

const LightboxContext = createContext<LightboxContextValue | null>(null)

/**
 * Global viewer state. The provider renders the dialog once, so any component
 * (gallery, certificate card, photo) can open a document without extra wiring.
 * It must live inside <LanguageProvider> because the dialog is bilingual.
 */
export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ViewerItem[]>([])
  const [index, setIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const open = useCallback((nextItems: ViewerItem[], nextIndex = 0) => {
    if (nextItems.length === 0) return
    setItems(nextItems)
    setIndex(Math.min(Math.max(nextIndex, 0), nextItems.length - 1))
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      {isOpen && (
        <Lightbox items={items} index={index} onIndexChange={setIndex} onClose={close} />
      )}
    </LightboxContext.Provider>
  )
}

export function useViewer(): LightboxContextValue {
  const context = useContext(LightboxContext)
  if (!context) throw new Error('useViewer must be used inside <LightboxProvider>')
  return context
}
