import { useEffect, useRef } from 'react'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  max?: number
}

/**
 * Carte en perspective : la carte suit le pointeur (rotation X/Y) et revient
 * doucement à plat. Désactivé si l'utilisateur réduit les animations.
 */
export function TiltCard({ children, className, max = 8 }: TiltCardProps) {
  const stage = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stageElement = stage.current
    const cardElement = card.current
    if (!stageElement || !cardElement) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const move = (event: PointerEvent) => {
      const rect = stageElement.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        cardElement.style.transform = `rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`
      })
    }
    const leave = () => {
      cardElement.style.transform = 'rotateX(0deg) rotateY(0deg)'
    }

    stageElement.addEventListener('pointermove', move)
    stageElement.addEventListener('pointerleave', leave)
    return () => {
      stageElement.removeEventListener('pointermove', move)
      stageElement.removeEventListener('pointerleave', leave)
      window.cancelAnimationFrame(frame)
    }
  }, [max])

  return (
    <div ref={stage} className={className} style={{ perspective: '1200px' }}>
      <div
        ref={card}
        className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  )
}
