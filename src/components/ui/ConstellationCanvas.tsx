'use client'

import { useEffect, useRef } from 'react'

type RgbTuple = readonly [number, number, number]

interface ConstellationCanvasProps {
  primaryRgb?: RgbTuple
  accentRgb?: RgbTuple
}

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  isAccent: boolean
}

function getResponsiveConfig(width: number) {
  if (width >= 1500) {
    return { tier: 3, count: 380, connectDist: 84, mouseRadius: 300 }
  }
  if (width >= 1100) {
    return { tier: 2, count: 290, connectDist: 74, mouseRadius: 265 }
  }
  if (width >= 768) {
    return { tier: 1, count: 180, connectDist: 66, mouseRadius: 210 }
  }
  return { tier: 0, count: 80, connectDist: 0, mouseRadius: 0 }
}

function createDots(count: number, width: number, height: number): Dot[] {
  const dots: Dot[] = []
  for (let i = 0; i < count; i++) {
    dots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.64,
      vy: (Math.random() - 0.5) * 0.64,
      radius: 0.75 + Math.random() * 1.15,
      isAccent: Math.random() < 0.22,
    })
  }
  return dots
}

/**
 * Интерактивный HiDPI-фон со звёздным дрейфом и соединяющимися линиями вокруг курсора.
 * Использует пространственную сетку (spatial grid) для стабильных 60 FPS без O(N^2) перебора.
 */
export function ConstellationCanvas({
  primaryRgb = [56, 189, 248],
  accentRgb = [251, 191, 36],
}: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const colorsRef = useRef<{ primary: RgbTuple; accent: RgbTuple }>({
    primary: primaryRgb,
    accent: accentRgb,
  })

  // Обновляем палитру роли на лету без сброса позиций частиц
  useEffect(() => {
    colorsRef.current = { primary: primaryRgb, accent: accentRgb }
  }, [primaryRgb, accentRgb])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let config = getResponsiveConfig(width)
    let dots = createDots(config.count, width, height)

    const targetMouse = { x: width * 0.24, y: height * 0.38 }
    const mouse = { x: targetMouse.x, y: targetMouse.y }

    const applySize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(nextWidth * dpr)
      canvas.height = Math.round(nextHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const nextConfig = getResponsiveConfig(nextWidth)
      if (nextConfig.tier !== config.tier || Math.abs(nextWidth - width) > 160) {
        dots = createDots(nextConfig.count, nextWidth, nextHeight)
      } else {
        for (let i = 0; i < dots.length; i++) {
          if (dots[i].x > nextWidth) dots[i].x = Math.random() * nextWidth
          if (dots[i].y > nextHeight) dots[i].y = Math.random() * nextHeight
        }
      }

      width = nextWidth
      height = nextHeight
      config = nextConfig
    }

    applySize()

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX
      targetMouse.y = e.clientY
    }

    let resizeTimer: number | null = null
    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(applySize, 150)
    }

    let rafId = 0
    let lastTime = performance.now()
    let isPaused = document.hidden

    // Переиспользуемая пространственная сетка: ключ ячейки -> список индексов частиц в кластере курсора
    const grid = new Map<number, number[]>()
    const clusterIndices: number[] = []
    const clusterCells: Array<{ cx: number; cy: number }> = []

    const drawPair = (
      a: Dot,
      b: Dot,
      connectDist: number,
      connectDistSq: number,
      mouseRadius: number,
      primary: RgbTuple,
      accent: RgbTuple
    ) => {
      const dx = a.x - b.x
      const dy = a.y - b.y
      const distSq = dx * dx + dy * dy
      if (distSq >= connectDistSq) return

      const pairDist = Math.sqrt(distSq)
      const midX = (a.x + b.x) * 0.5
      const midY = (a.y + b.y) * 0.5
      const distFromMouse = Math.hypot(midX - mouse.x, midY - mouse.y)
      if (distFromMouse > mouseRadius) return

      const pairFactor = 1 - pairDist / connectDist
      const radialRatio = distFromMouse / mouseRadius
      const mouseFactor = 1 - Math.max(0, (radialRatio - 0.25) / 0.75)
      const alpha = Math.min(0.55, pairFactor * mouseFactor * 0.68)
      if (alpha <= 0.01) return

      const rgb = a.isAccent && b.isAccent ? accent : primary
      ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }

    const renderFrame = (now: number) => {
      if (isPaused) return

      const dt = Math.min(now - lastTime, 40) / 16.67
      lastTime = now

      mouse.x += (targetMouse.x - mouse.x) * 0.22
      mouse.y += (targetMouse.y - mouse.y) * 0.22

      ctx.clearRect(0, 0, width, height)

      const { primary, accent } = colorsRef.current
      const { connectDist, mouseRadius } = config
      const spotlightRadius = mouseRadius > 0 ? mouseRadius * 1.4 : Math.max(width, height) * 0.45

      clusterIndices.length = 0
      clusterCells.length = 0
      grid.clear()

      const cellSize = connectDist > 0 ? connectDist : 1
      const cols = Math.ceil(width / cellSize) + 2

      // 1. Обновляем позиции, рисуем точки с мягким радиальным затуханием и собираем кластер у курсора
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        dot.x += dot.vx * dt
        dot.y += dot.vy * dt

        if (dot.x <= 0) {
          dot.x = 0
          dot.vx = Math.abs(dot.vx)
        } else if (dot.x >= width) {
          dot.x = width
          dot.vx = -Math.abs(dot.vx)
        }

        if (dot.y <= 0) {
          dot.y = 0
          dot.vy = Math.abs(dot.vy)
        } else if (dot.y >= height) {
          dot.y = height
          dot.vy = -Math.abs(dot.vy)
        }

        const dxm = dot.x - mouse.x
        const dym = dot.y - mouse.y
        const absDx = Math.abs(dxm)
        const absDy = Math.abs(dym)

        let alpha = 0.22
        if (absDx < spotlightRadius && absDy < spotlightRadius) {
          const distM = Math.hypot(dxm, dym)
          if (distM < spotlightRadius) {
            const boost = 1 - distM / spotlightRadius
            alpha += boost * 0.58
          }
        }

        const rgb = dot.isAccent ? accent : primary
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fill()

        if (connectDist > 0 && absDx <= mouseRadius && absDy <= mouseRadius) {
          const cx = Math.floor(dot.x / cellSize)
          const cy = Math.floor(dot.y / cellSize)
          const key = cy * cols + cx
          let bucket = grid.get(key)
          if (!bucket) {
            bucket = []
            grid.set(key, bucket)
          }
          bucket.push(i)
          clusterIndices.push(i)
          clusterCells.push({ cx, cy })
        }
      }

      // 2. Соединяем близкие узлы внутри прожектора курсора через 5 соседних ячеек
      if (connectDist > 0 && mouseRadius > 0) {
        const connectDistSq = connectDist * connectDist
        const anchorDist = connectDist * 1.15
        const anchorDistSq = anchorDist * anchorDist

        ctx.lineWidth = 0.85

        for (let idx = 0; idx < clusterIndices.length; idx++) {
          const i = clusterIndices[idx]
          const a = dots[i]
          const { cx, cy } = clusterCells[idx]

          // Связи внутри текущей ячейки (только j > i без дублей)
          const ownBucket = grid.get(cy * cols + cx)
          if (ownBucket) {
            for (let k = 0; k < ownBucket.length; k++) {
              const j = ownBucket[k]
              if (j > i) {
                drawPair(a, dots[j], connectDist, connectDistSq, mouseRadius, primary, accent)
              }
            }
          }

          // Связи с 4 прямыми соседними ячейками
          const neighborKeys = [
            cy * cols + (cx + 1),
            (cy + 1) * cols + (cx - 1),
            (cy + 1) * cols + cx,
            (cy + 1) * cols + (cx + 1),
          ]
          for (let n = 0; n < neighborKeys.length; n++) {
            const nb = grid.get(neighborKeys[n])
            if (!nb) continue
            for (let k = 0; k < nb.length; k++) {
              drawPair(a, dots[nb[k]], connectDist, connectDistSq, mouseRadius, primary, accent)
            }
          }

          // Прямые лучи от курсора-якоря к ближайшим узлам
          const dmx = a.x - mouse.x
          const dmy = a.y - mouse.y
          const dmSq = dmx * dmx + dmy * dmy
          if (dmSq < anchorDistSq) {
            const dm = Math.sqrt(dmSq)
            const lineAlpha = Math.min(0.42, (1 - dm / anchorDist) * 0.5)
            if (lineAlpha > 0.01) {
              const rgb = a.isAccent ? accent : primary
              ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${lineAlpha.toFixed(3)})`
              ctx.beginPath()
              ctx.moveTo(mouse.x, mouse.y)
              ctx.lineTo(a.x, a.y)
              ctx.stroke()
            }
          }
        }

        // Небольшая точка-якорь у курсора
        ctx.fillStyle = `rgba(${primary[0]}, ${primary[1]}, ${primary[2]}, 0.78)`
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(renderFrame)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true
        window.cancelAnimationFrame(rafId)
      } else {
        isPaused = false
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    if (!isPaused) {
      rafId = window.requestAnimationFrame(renderFrame)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-constellation-canvas="true"
      className="block h-full w-full opacity-75 md:opacity-90"
    />
  )
}
