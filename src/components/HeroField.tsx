import { useEffect, useRef } from 'react'

interface Petal {
  x: number
  y: number
  z: number
  r: number
  s: number
  vy: number
  vr: number
  color: string
}

const COLOURS = ['#ef6f87', '#d6a45d', '#f5d5d9']

/**
 * Champ de pétales en pseudo-3D : chaque pétale a une profondeur (z) qui
 * module sa taille, son opacité et sa réaction au pointeur. Canvas léger,
 * suspendu quand l'onglet est masqué, figé si l'utilisateur réduit les animations.
 */
export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame = 0
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const petals: Petal[] = Array.from({ length: 70 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.15 + Math.random() * 0.85,
      r: Math.random() * Math.PI * 2,
      s: 0.5 + Math.random() * 0.9,
      vy: 0.0006 + Math.random() * 0.0016,
      vr: (Math.random() - 0.5) * 0.012,
      color: COLOURS[index % COLOURS.length],
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawPetal = (x: number, y: number, size: number, rotation: number, alpha: number, color: string) => {
      context.save()
      context.translate(x, y)
      context.rotate(rotation)
      context.beginPath()
      context.moveTo(0, -size)
      context.bezierCurveTo(size * 0.95, -size * 0.35, size * 0.8, size * 0.55, 0, size)
      context.bezierCurveTo(-size * 0.8, size * 0.55, -size * 0.95, -size * 0.35, 0, -size)
      context.globalAlpha = alpha
      context.fillStyle = color
      context.fill()
      context.restore()
    }

    const render = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      context.clearRect(0, 0, width, height)

      for (const petal of petals) {
        petal.y += petal.vy * petal.z
        petal.r += petal.vr
        petal.x += Math.sin(petal.r * 0.6) * 0.0004
        if (petal.y > 1.08) {
          petal.y = -0.08
          petal.x = Math.random()
        }
        const size = 5 + petal.z * 17 * petal.s
        const alpha = 0.1 + petal.z * 0.3
        const px = petal.x * width + pointer.x * 26 * petal.z
        const py = petal.y * height + pointer.y * 26 * petal.z
        drawPetal(px, py, size, petal.r, alpha, petal.color)
      }
    }

    const loop = () => {
      render()
      frame = window.requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      pointer.tx = event.clientX / Math.max(width, 1) - 0.5
      pointer.ty = event.clientY / Math.max(height, 1) - 0.5
    }

    const stop = () => {
      window.cancelAnimationFrame(frame)
      frame = 0
      context.clearRect(0, 0, width, height)
    }

    const start = () => {
      if (frame || reduce) return
      frame = window.requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else {
        start()
      }
    }

    const petalsOff = () => document.body.classList.contains('petals-off')
    const observer = new MutationObserver(() => {
      if (petalsOff()) stop()
      else start()
    })

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })

    if (reduce) {
      render()
    } else if (!petalsOff()) {
      frame = window.requestAnimationFrame(loop)
    }

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />
}
