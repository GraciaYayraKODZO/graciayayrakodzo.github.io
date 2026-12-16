import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

type PdfModule = typeof import('pdfjs-dist')
type PdfDocumentProxy = import('pdfjs-dist').PDFDocumentProxy

let pdfjsPromise: Promise<PdfModule> | null = null

/** Lazy-load PDF.js so the main bundle stays light. */
function getPdfJs(): Promise<PdfModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((module) => {
      module.GlobalWorkerOptions.workerSrc = workerUrl
      return module
    })
  }
  return pdfjsPromise
}

interface PdfDocumentProps {
  url: string
  page: number
  /** 1 = fit the available width. */
  zoom: number
  onPageCount?: (count: number) => void
  onRendered?: () => void
  className?: string
  /** 'width' fills the available width, 'contain' fits both width and height. */
  fit?: 'width' | 'contain'
}

/**
 * Renders one PDF page to a canvas with crisp device-pixel-ratio scaling.
 * Page navigation and zoom are controlled by the parent.
 */
export function PdfDocument({
  url,
  page,
  zoom,
  onPageCount,
  onRendered,
  className,
  fit = 'width',
}: PdfDocumentProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null)
  const [document, setDocument] = useState<PdfDocumentProxy | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [sizeTick, setSizeTick] = useState(0)

  useEffect(() => {
    let cancelled = false
    let loaded: PdfDocumentProxy | null = null

    getPdfJs()
      .then(async (pdfjs) => {
        if (cancelled) return
        setDocument(null)
        setStatus('loading')
        const task = pdfjs.getDocument({ url })
        loaded = await task.promise
        if (cancelled) {
          void (loaded as unknown as { destroy?: () => Promise<void> }).destroy?.()
          return
        }
        setDocument(loaded)
        onPageCount?.(loaded.numPages)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        console.error('[PDF] Unable to load document', error)
        setStatus('error')
      })

    return () => {
      cancelled = true
      void (loaded as unknown as { destroy?: () => Promise<void> } | null)?.destroy?.()
    }
    // onPageCount is a stable setter in practice; url drives the load.
 // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, attempt])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => setSizeTick((value) => value + 1))
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!document) return
    let cancelled = false

    ;(async () => {
      try {
        if (!cancelled) setStatus('loading')
        const pdfPage = await document.getPage(page)
        if (cancelled) return
        const canvas = canvasRef.current
        const wrap = wrapRef.current
        if (!canvas || !wrap) return

        const base = pdfPage.getViewport({ scale: 1 })
        const availableWidth = Math.max(wrap.clientWidth - 16, 220)
        const availableHeight =
          fit === 'contain' ? Math.max(wrap.clientHeight - 16, 220) : Number.POSITIVE_INFINITY
        const scale = Math.min(availableWidth / base.width, availableHeight / base.height) * zoom
        const viewport = pdfPage.getViewport({ scale })
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5)

        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        renderTaskRef.current?.cancel()
        const task = pdfPage.render({ canvas, viewport })
        renderTaskRef.current = task
        await task.promise
        if (!cancelled) {
          setStatus('ready')
          onRendered?.()
        }
      } catch (error) {
        if (cancelled) return
        console.error('[PDF] Unable to render page', error)
        setStatus('error')
      }
    })()

    return () => {
      cancelled = true
      renderTaskRef.current?.cancel()
    }
 // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [document, page, zoom, fit, sizeTick])

  return (
    <div
      ref={wrapRef}
      className={cn(
        fit === 'contain' && 'flex h-full w-full items-center justify-center',
        className,
      )}
    >
      <div className="relative mx-auto">
        <canvas ref={canvasRef} className="max-w-none bg-white shadow-2xl" />
        {status === 'loading' && (
          <div className="absolute inset-0 grid place-items-center bg-paper/80">
            <span className="eyebrow text-wine">PDF · …</span>
          </div>
        )}
      </div>
      {status === 'error' && (
        <div className="mt-4 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-blush">Document indisponible. / Document unavailable.</p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="border border-cream/40 px-3 py-1.5 text-xs font-bold uppercase tracking-widest hover:bg-cream hover:text-wine"
          >
            Réessayer / Retry
          </button>
        </div>
      )}
    </div>
  )
}
