import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Download, ExternalLink, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import type { ViewerItem } from '../context/LightboxContext'
import { pick } from '../lib/i18n'
import { PdfDocument } from './PdfDocument'
import { cn } from '../lib/utils'

interface LightboxProps {
  items: ViewerItem[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Lightbox({ items, index, onIndexChange, onClose }: LightboxProps) {
  const { lang, t } = useLanguage()
  const item = items[index]
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const [zoom, setZoom] = useState(1)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)

  const isPdf = item?.kind === 'pdf'
  const minZoom = isPdf ? 0.5 : 1
  const maxZoom = 3
  const many = items.length > 1

  // Reset view when the visitor moves to another document.
  useEffect(() => {
    setZoom(1)
    setPage(1)
    setPageCount(1)
  }, [index])

  // Focus, restore focus, lock scroll and handle keyboard.
  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => closeRef.current?.focus(), 20)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % items.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + items.length) % items.length)
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        setZoom((value) => Math.min(maxZoom, +(value + 0.25).toFixed(2)))
      }
      if (event.key === '-') {
        event.preventDefault()
        setZoom((value) => Math.max(minZoom, +(value - 0.25).toFixed(2)))
      }
      if (event.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
        if (!nodes || nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
      restoreRef.current?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, items.length, minZoom, maxZoom, onClose, onIndexChange])

  if (!item) return null

  const title = pick(item.title ?? item.caption, lang)
  const caption = pick(item.caption, lang)
  const meta = pick(item.meta, lang)
  const alt = pick(item.alt ?? item.caption, lang)

  const changeZoom = (delta: number) =>
    setZoom((value) => Math.min(maxZoom, Math.max(minZoom, +(value + delta).toFixed(2))))

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title || t.viewer.close}
      className="viewer-backdrop fixed inset-0 z-[90] flex flex-col text-cream"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/15 px-4 py-3 md:px-6">
        <div className="min-w-0">
          <p className="eyebrow text-blush">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            {isPdf && pageCount > 1 && (
              <span className="ml-3">
                {t.viewer.page} {page} {t.viewer.of} {pageCount}
              </span>
            )}
          </p>
          <p className="truncate text-sm font-semibold text-cream">{title}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="mr-1 hidden items-center border border-cream/25 sm:flex">
            <button
              type="button"
              onClick={() => changeZoom(-0.25)}
              aria-label={t.viewer.zoomOut}
              className="grid h-9 w-9 place-items-center hover:bg-cream/10"
            >
              <Minus size={16} />
            </button>
            <span className="w-12 text-center text-xs tabular-nums text-blush">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => changeZoom(0.25)}
              aria-label={t.viewer.zoomIn}
              className="grid h-9 w-9 place-items-center hover:bg-cream/10"
            >
              <Plus size={16} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label={t.viewer.resetZoom}
              className="grid h-9 w-9 place-items-center hover:bg-cream/10"
            >
            <RotateCcw size={15} />
            </button>
          </div>

          {isPdf && (
            <div className="flex items-center border border-cream/25">
              <button
                type="button"
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                disabled={page <= 1}
                aria-label={t.common.previous}
                className="grid h-9 w-9 place-items-center hover:bg-cream/10 disabled:opacity-30"
              >
                <ArrowLeft size={16} />
              </button>
              <span className="px-2 text-xs tabular-nums text-blush">
                {page}/{pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                disabled={page >= pageCount}
                aria-label={t.common.next}
                className="grid h-9 w-9 place-items-center hover:bg-cream/10 disabled:opacity-30"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          <a
            href={item.src}
            download={isPdf ? '' : undefined}
            className="hidden h-9 items-center gap-2 border border-cream/25 px-3 text-xs font-bold uppercase tracking-widest hover:bg-cream hover:text-wine sm:flex"
          >
            <Download size={14} />
            <span className="sr-only">{t.viewer.download}</span>
          </a>
          <a
            href={item.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.viewer.openTab}
            className="hidden h-9 items-center gap-2 border border-cream/25 px-3 text-xs font-bold uppercase tracking-widest hover:bg-cream hover:text-wine sm:flex"
          >
            <ExternalLink size={14} />
            <span className="sr-only">{t.viewer.openTab}</span>
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.viewer.close}
            className="ml-1 grid h-9 w-9 place-items-center border border-coral bg-coral text-wine hover:bg-cream"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      <div
        className="viewer-scroll relative flex-1 overflow-auto"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        {isPdf ? (
          <div className="mx-auto w-full max-w-4xl px-4 py-6 md:px-8">
            <PdfDocument
              url={item.src}
              page={page}
              zoom={zoom}
              onPageCount={setPageCount}
            />
          </div>
        ) : (
          <div
            className="flex min-h-full items-center justify-center p-4 md:p-10"
            onDoubleClick={() => setZoom((value) => (value > 1 ? 1 : 2))}
          >
            <img
              src={item.src}
              alt={alt}
              className={cn(
                'max-h-[70vh] object-contain shadow-2xl transition-transform duration-300 ease-out',
                zoom > 1 && 'max-h-none',
              )}
              style={
                zoom > 1
                  ? { width: `${zoom * 100}%`, maxWidth: `${zoom * 100}%` }
 : undefined
              }
            />
          </div>
        )}

        {many && (
          <>
            <button
              type="button"
              onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
              aria-label={t.viewer.prev}
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-cream/30 bg-wine/60 text-cream backdrop-blur hover:bg-coral hover:text-wine md:left-5"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => onIndexChange((index + 1) % items.length)}
              aria-label={t.viewer.next}
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-cream/30 bg-wine/60 text-cream backdrop-blur hover:bg-coral hover:text-wine md:right-5"
            >
              <ArrowRight size={20} />
            </button>
          </>
        )}
      </div>

      <footer className="border-t border-cream/15 px-4 py-3 text-center md:px-6">
        {(caption || meta) && (
          <p className="text-xs text-blush md:text-sm">
            {caption}
            {meta && <span className="ml-2 text-cream/60">· {meta}</span>}
          </p>
        )}
        <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-cream/45">
          {t.viewer.hint}
        </p>
      </footer>
    </div>,
    document.body,
  )
}
