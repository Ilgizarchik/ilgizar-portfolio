'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import type { CaseStudy } from '@/data/cases'
import type { Locale } from '@/lib/site'

interface BeforeAfterShowcaseProps {
  caseData: CaseStudy
  locale?: Locale
}

const COPY: Record<
  Locale,
  {
    badgeAi: string
    badgeArch: string
    tabImpact: string
    tabPipeline: string
    modeBeforeAi: string
    modeAfterAi: string
    modeBeforeArch: string
    modeAfterArch: string
    baselineBadge: string
    replay: string
    beforePrefix: string
    afterPrefix: string
    pipelineHint: string
    autoLabel: string
    stepPrefix: string
  }
> = {
  ru: {
    badgeAi: 'Эффект внедрения ИИ',
    badgeArch: 'Эффект архитектуры',
    tabImpact: 'До и После',
    tabPipeline: 'Схема контура',
    modeBeforeAi: 'До ИИ',
    modeAfterAi: 'После ИИ',
    modeBeforeArch: 'До внедрения',
    modeAfterArch: 'После внедрения',
    baselineBadge: 'Базовый уровень',
    replay: 'Повторить',
    beforePrefix: 'Было:',
    afterPrefix: 'Стало:',
    pipelineHint: 'Нажмите на любой этап, чтобы посмотреть детали работы контура',
    autoLabel: 'Живой поток',
    stepPrefix: 'ШАГ',
  },
  en: {
    badgeAi: 'AI Implementation Impact',
    badgeArch: 'Architecture Impact',
    tabImpact: 'Before & After',
    tabPipeline: 'Pipeline Flow',
    modeBeforeAi: 'Before AI',
    modeAfterAi: 'With AI',
    modeBeforeArch: 'Before',
    modeAfterArch: 'After',
    baselineBadge: 'Baseline',
    replay: 'Replay',
    beforePrefix: 'Before:',
    afterPrefix: 'After:',
    pipelineHint: 'Click any stage to inspect pipeline architecture details',
    autoLabel: 'Live Flow',
    stepPrefix: 'STEP',
  },
}

export function BeforeAfterShowcase({ caseData, locale = 'ru' }: BeforeAfterShowcaseProps) {
  const copy = COPY[locale]
  const isAiCase = (caseData.comparisonType ?? 'ai') === 'ai'
  const badgeLabel = isAiCase ? copy.badgeAi : copy.badgeArch
  const modeBeforeLabel = isAiCase ? copy.modeBeforeAi : copy.modeBeforeArch
  const modeAfterLabel = isAiCase ? copy.modeAfterAi : copy.modeAfterArch

  const { impactComparison } = caseData

  const sectionRef = useRef<HTMLElement>(null)
  const autoTimerRef = useRef<number | null>(null)
  const hasPlayedInitialRef = useRef(false)

  const [activeTab, setActiveTab] = useState<'impact' | 'pipeline'>('impact')
  const [phase, setPhase] = useState<'before' | 'after'>('before')
  const [isVisible, setIsVisible] = useState(false)
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const clearAutoTimer = () => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current)
      autoTimerRef.current = null
    }
  }

  // Сброс при смене кейса
  useEffect(() => {
    clearAutoTimer()
    hasPlayedInitialRef.current = false
    setActiveStepIdx(0)
    setIsAutoPlaying(true)
    setPhase('before')
  }, [caseData.id])

  // Отслеживаем появление блока в области видимости (работает и в desktop drawer, и на mobile при скролле)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [caseData.id])

  // Однократный автопереход До -> После, когда блок реально виден пользователю
  useEffect(() => {
    if (!isVisible || hasPlayedInitialRef.current) return

    hasPlayedInitialRef.current = true
    clearAutoTimer()
    autoTimerRef.current = window.setTimeout(() => {
      setPhase('after')
      autoTimerRef.current = null
    }, 650)

    return () => clearAutoTimer()
  }, [isVisible, caseData.id])

  const handleManualPhase = (nextPhase: 'before' | 'after') => {
    clearAutoTimer()
    hasPlayedInitialRef.current = true
    setPhase(nextPhase)
  }

  const handleReplay = () => {
    clearAutoTimer()
    hasPlayedInitialRef.current = true
    setPhase('before')
    // Даем 350ms на возврат полос к 100% базового уровня + 550ms паузы, чтобы глаз зафиксировал «До»
    autoTimerRef.current = window.setTimeout(() => {
      setPhase('after')
      autoTimerRef.current = null
    }, 900)
  }

  // Автоцикл узлов пайплайна на вкладке «Схема контура»
  useEffect(() => {
    if (activeTab !== 'pipeline' || !isAutoPlaying) return
    const total = impactComparison.pipelineSteps.length
    if (total <= 1) return

    const interval = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % total)
    }, 2600)

    return () => window.clearInterval(interval)
  }, [activeTab, isAutoPlaying, impactComparison.pipelineSteps.length])

  const activeStep = impactComparison.pipelineSteps[activeStepIdx] ?? impactComparison.pipelineSteps[0]
  const impactTabId = `showcase-tab-impact-${caseData.id}`
  const pipelineTabId = `showcase-tab-pipeline-${caseData.id}`
  const impactPanelId = `showcase-panel-impact-${caseData.id}`
  const pipelinePanelId = `showcase-panel-pipeline-${caseData.id}`

  return (
    <section
      ref={sectionRef}
      aria-label={badgeLabel}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 sm:p-6 linear-specular"
    >
      {/* Фоновая инженерная сетка + мягкий цветовой акцент кейса */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-[90px] opacity-20"
        style={{ backgroundColor: caseData.accentHex }}
      />

      <div className="relative z-10">
        {/* Верхняя строка: бейдж + переключение вкладок */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200">
              {badgeLabel}
            </span>
          </div>

          <div
            role="tablist"
            aria-label={badgeLabel}
            className="inline-flex rounded-xl border border-white/10 bg-slate-950/80 p-1"
          >
            <button
              id={impactTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === 'impact'}
              aria-controls={impactPanelId}
              onClick={() => setActiveTab('impact')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'impact'
                  ? 'bg-white/12 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              {copy.tabImpact}
            </button>
            <button
              id={pipelineTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === 'pipeline'}
              aria-controls={pipelinePanelId}
              onClick={() => setActiveTab('pipeline')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'pipeline'
                  ? 'bg-white/12 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              {copy.tabPipeline}
            </button>
          </div>
        </div>

        {/* Заголовок трансформации */}
        <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-white leading-snug">
          {impactComparison.headline}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {impactComparison.summary}
        </p>

        {/* Контент вкладок */}
        <AnimatePresence mode="wait">
          {activeTab === 'impact' ? (
            <motion.div
              key="impact-view"
              id={impactPanelId}
              role="tabpanel"
              aria-labelledby={impactTabId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-5"
            >
              {/* Переключатель состояния До / После + кнопка повтора */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                <div className="inline-flex items-center rounded-xl border border-white/10 bg-slate-950/90 p-1">
                  <button
                    type="button"
                    aria-pressed={phase === 'before'}
                    onClick={() => handleManualPhase('before')}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      phase === 'before' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {phase === 'before' && (
                      <motion.span
                        layoutId={`drawer-phase-pill-${caseData.id}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-rose-500/20 border border-rose-400/35"
                      />
                    )}
                    <span className="relative z-10">{modeBeforeLabel}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={phase === 'after'}
                    onClick={() => handleManualPhase('after')}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      phase === 'after' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {phase === 'after' && (
                      <motion.span
                        layoutId={`drawer-phase-pill-${caseData.id}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-emerald-500/20 border border-emerald-400/40"
                      />
                    )}
                    <span className="relative z-10">{modeAfterLabel}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  {copy.replay}
                </button>
              </div>

              {/* Анимированные шкалы сравнения */}
              <div className="mt-4 space-y-4">
                {impactComparison.metrics.map((metric, idx) => {
                  const isAfter = phase === 'after'
                  const activeWidth = isAfter ? metric.afterPercent : metric.beforePercent
                  const TrendIcon = metric.direction === 'lower-is-better' ? ArrowDownRight : ArrowUpRight

                  return (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.07] bg-slate-950/75 p-4 transition-colors hover:border-white/15"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-slate-200">
                          {metric.label}
                        </span>
                        <motion.span
                          key={isAfter ? 'after-badge' : 'before-badge'}
                          initial={{ opacity: 0.4, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25, delay: isAfter ? idx * 0.06 : 0 }}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${
                            isAfter
                              ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                              : 'border-rose-400/25 bg-rose-500/10 text-rose-200/90'
                          }`}
                        >
                          {isAfter && <TrendIcon className="h-3 w-3" />}
                          {isAfter ? metric.deltaBadge : copy.baselineBadge}
                        </motion.span>
                      </div>

                      {/* Визуальная шкала с маркером базового уровня */}
                      <div className="relative mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-800/90 border border-white/5">
                        {/* Полупрозрачный след исходного уровня «До» для наглядного контраста */}
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-0 rounded-full bg-rose-400/15 border-r border-dashed border-rose-400/45 transition-opacity duration-300"
                          style={{
                            width: `${metric.beforePercent}%`,
                            opacity: isAfter ? 1 : 0,
                          }}
                        />

                        {/* Основная анимируемая полоса */}
                        <motion.div
                          initial={false}
                          animate={{ width: `${activeWidth}%` }}
                          transition={{
                            duration: isAfter ? 0.82 : 0.34,
                            delay: isAfter ? idx * 0.08 : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`relative h-full overflow-hidden rounded-full ${
                            isAfter
                              ? `bg-gradient-to-r ${caseData.accentColor} shadow-[0_0_16px_rgba(52,211,153,0.28)]`
                              : 'bg-gradient-to-r from-slate-500 to-rose-400/80'
                          }`}
                        >
                          {isAfter && (
                            <span
                              aria-hidden="true"
                              className="animate-pulse-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                            />
                          )}
                        </motion.div>
                      </div>

                      {/* Читаемое текстовое сопоставление До -> После */}
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div
                          className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 transition-colors ${
                            !isAfter
                              ? 'bg-rose-500/12 border border-rose-400/25 text-rose-200'
                              : 'bg-white/[0.02] border border-transparent text-slate-400'
                          }`}
                        >
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 shrink-0 pt-0.5">
                            {copy.beforePrefix}
                          </span>
                          <span className="leading-snug">{metric.beforeValue}</span>
                        </div>

                        <div
                          className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 transition-colors ${
                            isAfter
                              ? 'bg-emerald-500/12 border border-emerald-400/25 text-emerald-200 font-medium'
                              : 'bg-white/[0.02] border border-transparent text-slate-500'
                          }`}
                        >
                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/80 shrink-0 pt-0.5">
                            {copy.afterPrefix}
                          </span>
                          <span className="leading-snug">{metric.afterValue}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="pipeline-view"
              id={pipelinePanelId}
              role="tabpanel"
              aria-labelledby={pipelineTabId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-5"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs text-slate-400">{copy.pipelineHint}</p>
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer ${
                    isAutoPlaying
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isAutoPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'
                    }`}
                  />
                  {copy.autoLabel}
                </button>
              </div>

              {/* Интерактивные узлы пайплайна */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {impactComparison.pipelineSteps.map((step, idx) => {
                  const isActive = idx === activeStepIdx
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setActiveStepIdx(idx)
                        setIsAutoPlaying(false)
                      }}
                      className={`group relative overflow-hidden rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-amber-400/45 bg-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.12)]'
                          : 'border-white/[0.08] bg-slate-950/60 hover:border-white/20 hover:bg-slate-950/90'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`pipeline-active-bar-${caseData.id}`}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${caseData.accentColor}`}
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            isActive ? 'text-amber-300' : 'text-slate-500'
                          }`}
                        >
                          {copy.stepPrefix} {step.stage}
                        </span>
                        <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                          {step.tag}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{step.title}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                            isActive
                              ? 'text-amber-400 translate-x-0.5'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Детальное описание выбранного этапа */}
              {activeStep && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 rounded-xl border border-white/10 bg-slate-950/90 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-amber-400/15 border border-amber-400/30 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                        {activeStep.stage}
                      </span>
                      <span className="text-sm font-bold text-white">{activeStep.title}</span>
                      <span className="ml-auto font-mono text-[11px] text-slate-400">{activeStep.tag}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeStep.detail}</p>
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
