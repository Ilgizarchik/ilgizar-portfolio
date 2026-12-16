'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

/**
 * Тонкая световая полоса прогресса чтения в верхней части экрана.
 */
export function ScrollProgressBar() {
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
    />
  )
}

/**
 * Плавное появление блока при скролле.
 * Не скрывает блоки выше или внутри первого экрана (включая переходы по #hash).
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'hidden' | 'visible'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top <= window.innerHeight + 60) {
      setState('visible')
      return
    }

    setState('hidden')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 60) {
          setState('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '60px 0px' }
    )
    observer.observe(el)

    const onHashChange = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 80) {
        setState('visible')
        observer.disconnect()
      }
    }
    window.addEventListener('hashchange', onHashChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const isHidden = state === 'hidden'

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHidden ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      } ${className}`}
      style={
        state === 'visible' && delay > 0
          ? { transitionDelay: `${Math.min(delay, 240)}ms` }
          : undefined
      }
    >
      {children}
    </div>
  )
}

/**
 * Контейнер с Linear-style световым пятном, следящим за курсором.
 * Обновляет только CSS custom properties на DOM-узле, без re-render React.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(251, 191, 36, 0.14)',
  onMouseMove,
  style,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  spotlightColor?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (el) {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
      el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
    }
    onMouseMove?.(event)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ '--spotlight-color': spotlightColor, ...style } as React.CSSProperties}
      className={`spotlight-card linear-specular ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

function parseAnimatableMetric(raw: string): {
  prefix: string
  target: number
  decimals: number
  suffix: string
} | null {
  // Не анимируем числовые соотношения вроде "24/7" или "60+ / 50+", но разрешаем единицы вроде "До 6 ч/день"
  if (/\d\+?\s*\/\s*\d/.test(raw)) return null

  const match = raw.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return null

  const [, prefix, numStr, suffix] = match
  const target = Number.parseFloat(numStr)
  if (!Number.isFinite(target) || target === 0) return null

  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0
  // Не анимируем крошечные целые (например, "1 админка", "~2 сек", "3 модуля"), чтобы не ломать склонения
  if (decimals === 0 && target < 5) return null

  return { prefix, target, decimals, suffix }
}

/**
 * Плавный счетчик числовых метрик (поддерживает префиксы, суффиксы и десятичные дроби).
 */
export function AnimatedMetric({
  value,
  durationMs = 760,
  triggerKey,
  className = '',
}: {
  value: string
  durationMs?: number
  triggerKey?: string | number
  className?: string
}) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const parsed = parseAnimatableMetric(value)
    if (!parsed) {
      setDisplay(value)
      return
    }

    let rafId = 0
    const startTime = performance.now()
    const startVal = parsed.target > 10 ? parsed.target * 0.15 : 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = startVal + (parsed.target - startVal) * eased
      const formatted =
        parsed.decimals > 0
          ? current.toFixed(parsed.decimals)
          : Math.round(current).toString()

      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`)

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [value, durationMs, triggerKey])

  return <span className={className}>{display}</span>
}

interface TimelineGeometry {
  left: number
  top: number
  height: number
  ratios: number[]
}

/**
 * Точная скролл-анимированная линия таймлайна.
 * Измеряет фактические центры первого и последнего [data-timeline-node="true"],
 * чтобы трек никогда не торчал выше 01 и ниже последнего узла.
 */
export function ScrollTimelineTrack({
  containerRef,
  gradientClass = 'from-amber-400 via-cyan-400 to-emerald-400',
  onActiveIndexChange,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>
  gradientClass?: string
  onActiveIndexChange?: (maxActiveIndex: number) => void
}) {
  const [geom, setGeom] = useState<TimelineGeometry | null>(null)
  const lastActiveRef = useRef<number>(-1)
  const onActiveRef = useRef(onActiveIndexChange)

  useEffect(() => {
    onActiveRef.current = onActiveIndexChange
  }, [onActiveIndexChange])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 62%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  const beaconTop = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const beaconOpacity = useTransform(smoothProgress, [0, 0.03, 0.97, 1], [0.4, 1, 1, 0.5])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const syncActive = (ratios: number[], value: number) => {
      if (ratios.length === 0) return
      let nextIdx = 0
      for (let i = 0; i < ratios.length; i++) {
        if (value >= ratios[i] - 0.04) {
          nextIdx = i
        }
      }
      if (nextIdx !== lastActiveRef.current) {
        lastActiveRef.current = nextIdx
        onActiveRef.current?.(nextIdx)
      }
    }

    const measure = () => {
      const containerRect = container.getBoundingClientRect()
      const allNodes = Array.from(
        container.querySelectorAll<HTMLElement>('[data-timeline-node="true"]')
      )
      const visibleNodes = allNodes
        .map((node) => ({ node, rect: node.getBoundingClientRect() }))
        .filter(({ rect }) => rect.width > 0 && rect.height > 0)

      if (visibleNodes.length < 2) {
        setGeom(null)
        return
      }

      const firstRect = visibleNodes[0].rect
      const lastRect = visibleNodes[visibleNodes.length - 1].rect

      const left = firstRect.left - containerRect.left + firstRect.width / 2
      const top = firstRect.top - containerRect.top + firstRect.height / 2
      const bottom = lastRect.top - containerRect.top + lastRect.height / 2
      const height = Math.max(0, bottom - top)

      if (height <= 0) {
        setGeom(null)
        return
      }

      const ratios = visibleNodes.map(({ rect }, idx) => {
        if (idx === 0) return 0
        if (idx === visibleNodes.length - 1) return 1
        const centerY = rect.top - containerRect.top + rect.height / 2
        return Math.min(1, Math.max(0, (centerY - top) / height))
      })

      setGeom((prev) => {
        if (
          prev &&
          Math.abs(prev.left - left) < 0.5 &&
          Math.abs(prev.top - top) < 0.5 &&
          Math.abs(prev.height - height) < 0.5 &&
          prev.ratios.length === ratios.length &&
          prev.ratios.every((r, i) => Math.abs(r - ratios[i]) < 0.005)
        ) {
          return prev
        }
        return { left, top, height, ratios }
      })

      syncActive(ratios, scrollYProgress.get())
    }

    const rafId = window.requestAnimationFrame(measure)
    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure)
      ro.observe(container)
    }
    window.addEventListener('resize', measure, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      ro?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, scrollYProgress])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!geom || geom.ratios.length === 0) return

    let nextIdx = 0
    for (let i = 0; i < geom.ratios.length; i++) {
      if (latest >= geom.ratios[i] - 0.04) {
        nextIdx = i
      }
    }

    if (nextIdx !== lastActiveRef.current) {
      lastActiveRef.current = nextIdx
      onActiveRef.current?.(nextIdx)
    }
  })

  if (!geom) return null

  return (
    <div
      aria-hidden="true"
      data-timeline-track="true"
      style={{
        left: `${geom.left}px`,
        top: `${geom.top}px`,
        height: `${geom.height}px`,
      }}
      className="pointer-events-none absolute z-0 hidden w-[2px] -translate-x-1/2 sm:block"
    >
      {/* Базовая рельса */}
      <div className="absolute inset-0 rounded-full bg-white/[0.08]" />

      {/* Световая аура заполнения */}
      <motion.div
        style={{ scaleY: smoothProgress }}
        className={`absolute -inset-x-[3px] inset-y-0 origin-top rounded-full bg-gradient-to-b ${gradientClass} opacity-45 blur-[4px]`}
      />

      {/* Четкий заполняющийся луч */}
      <motion.div
        data-timeline-beam="true"
        style={{ scaleY: smoothProgress }}
        className={`absolute inset-0 origin-top rounded-full bg-gradient-to-b ${gradientClass}`}
      />

      {/* Светящаяся ведущая точка при скролле */}
      <motion.div
        data-timeline-beacon="true"
        style={{ top: beaconTop, opacity: beaconOpacity }}
        className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.95),0_0_24px_rgba(34,211,238,0.65)] ring-2 ring-amber-400/50"
      />
    </div>
  )
}
