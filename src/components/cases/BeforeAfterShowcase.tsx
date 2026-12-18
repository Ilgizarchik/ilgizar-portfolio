'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from 'framer-motion'
import { Activity, ArrowRight, GitBranch, RotateCcw } from 'lucide-react'
import type { CaseStudy } from '@/data/cases'
import type { Locale } from '@/lib/site'
import { ProcessDiagram } from './ProcessDiagram'

interface BeforeAfterShowcaseProps {
  caseData: CaseStudy
  locale?: Locale
}

const COPY: Record<
  Locale,
  {
    badge: string
    tabImpact: string
    tabPipeline: string
    before: string
    after: string
    replay: string
    pipelineHint: string
    autoLabel: string
    stepPrefix: string
  }
> = {
  ru: {
    badge: 'Что изменилось',
    tabImpact: 'Было и стало',
    tabPipeline: 'Этапы работы',
    before: 'Было',
    after: 'Стало',
    replay: 'Повторить',
    pipelineHint: 'Выберите этап, чтобы узнать подробности',
    autoLabel: 'Автопоказ',
    stepPrefix: 'ШАГ',
  },
  en: {
    badge: 'What changed',
    tabImpact: 'Before & After',
    tabPipeline: 'How it works',
    before: 'Before',
    after: 'After',
    replay: 'Replay',
    pipelineHint: 'Select a step for details',
    autoLabel: 'Autoplay',
    stepPrefix: 'STEP',
  },
}

function Comparison({ caseData, locale = 'ru' }: BeforeAfterShowcaseProps) {
  const copy = COPY[locale]
  const data = caseData.impactComparison.comparison
  const container = useRef<HTMLDivElement>(null)
  const visible = useInView(container, { once: true, amount: 0.35 })
  const reduced = useReducedMotion()
  const [replay, setReplay] = useState(0)
  const animate = (visible && !reduced) || replay > 0
  const playLabel = reduced && !replay
    ? (locale === 'ru' ? 'Показать анимацию' : 'Play animation')
    : copy.replay

  return (
    <div ref={container} className="mt-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-lg font-semibold leading-snug text-slate-50 sm:text-xl">{data.title}</h3>
        <button type="button" aria-label={playLabel} title={playLabel}
            onClick={() => setReplay(count => count + 1)}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg p-2 text-xs text-slate-400 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-300">
            <RotateCcw size={15} /><span className="hidden sm:inline">{playLabel}</span>
        </button>
      </div>
      <MotionConfig reducedMotion={replay ? 'never' : 'user'}>
      <div key={`${caseData.id}-${animate}-${replay}`} className="mt-6 space-y-6 sm:mt-7 sm:space-y-7">
        {[false, true].map(after => (
          <div key={after ? 'after' : 'before'} className="grid grid-cols-[60px_1fr] items-center gap-3 sm:grid-cols-[88px_1fr] sm:gap-4">
            <div className={visible || reduced || replay ? '' : 'invisible'}>
              <ProcessDiagram id={caseData.id} after={after} animate={animate} />
            </div>
            <motion.div initial={animate ? { opacity: 0.64, y: 4 } : false} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: after ? 0.62 : 0 }}>
              <h4 className={`text-[15px] font-bold leading-snug ${after ? 'text-emerald-300' : 'text-slate-100'}`}>
                {after ? copy.after : copy.before} · {after ? data.afterTitle : data.beforeTitle}
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-300 sm:text-sm">
                {after ? data.afterText : data.beforeText}
              </p>
            </motion.div>
          </div>
        ))}
        <motion.p initial={animate ? { opacity: 0.6 } : false} animate={{ opacity: 1 }}
          transition={{ delay: 1.45, duration: 0.38 }}
          className="border-t border-slate-700/70 pt-4 text-sm text-slate-300">
          <strong className="text-[15px] font-bold text-emerald-300">{data.result}</strong>{' '}{data.resultText}
        </motion.p>
      </div>
      </MotionConfig>
    </div>
  )
}

export function BeforeAfterShowcase({ caseData, locale = 'ru' }: BeforeAfterShowcaseProps) {
  const copy = COPY[locale]
  const badgeLabel = copy.badge
  const { impactComparison } = caseData
  const reduced = useReducedMotion()
  const [activeTab, setActiveTab] = useState<'impact' | 'pipeline'>('impact')
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(!reduced)

  useEffect(() => {
    setActiveStepIdx(0)
    setIsAutoPlaying(!reduced)
  }, [caseData.id, reduced])

  // Автоцикл узлов пайплайна на вкладке «Этапы работы»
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
    <MotionConfig reducedMotion="user">
      <section aria-label={badgeLabel} className="rounded-2xl border border-slate-700/70 bg-gradient-to-r from-[#0d1629] to-[#101a2d] p-4 sm:p-6">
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
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'impact'
                  ? 'bg-white/12 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="hidden sm:block h-3.5 w-3.5" />
              {copy.tabImpact}
            </button>
            <button
              id={pipelineTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === 'pipeline'}
              aria-controls={pipelinePanelId}
              onClick={() => setActiveTab('pipeline')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'pipeline'
                  ? 'bg-white/12 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GitBranch className="hidden sm:block h-3.5 w-3.5" />
              {copy.tabPipeline}
            </button>
          </div>

        <AnimatePresence mode="wait">
          {activeTab === 'impact' ? (
            <motion.div key="impact-view" id={impactPanelId} role="tabpanel" aria-labelledby={impactTabId}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
              <Comparison caseData={caseData} locale={locale} />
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
              <h3 className="font-display text-lg font-semibold text-slate-50 sm:text-xl">{impactComparison.headline}</h3>
              <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-300">{impactComparison.summary}</p>
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs text-slate-400">{copy.pipelineHint}</p>
                <button
                  type="button"
                  aria-pressed={isAutoPlaying}
                  onClick={() => setIsAutoPlaying((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] transition cursor-pointer ${
                    isAutoPlaying
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isAutoPlaying ? 'bg-emerald-400 motion-safe:animate-pulse' : 'bg-slate-500'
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
                            isActive ? 'text-amber-300' : 'text-slate-400'
                          }`}
                        >
                          {copy.stepPrefix} {step.stage}
                        </span>
                        <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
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
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{activeStep.detail}</p>
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  )
}
