'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { CaseStudy } from '@/data/cases'
import type { Locale } from '@/lib/site'
import { SpotlightCard } from '@/components/ui/MotionPrimitives'
import { CaseVisualPreview } from './CaseVisualPreview'
import { TechBadge } from './TechBadge'

interface CaseBentoCardProps {
  project: CaseStudy
  icon: React.ComponentType<{ className?: string }>
  iconColorClass: string
  spotlightColor: string
  onOpen: (caseId: string) => void
  featured?: boolean
  locale?: Locale
}

const CARD_COPY: Record<
  Locale,
  {
    openAriaPrefix: string
    flagshipBadge: string
    beforeLabel: string
    afterAiLabel: string
    afterArchLabel: string
    ctaLabel: string
  }
> = {
  ru: {
    openAriaPrefix: 'Открыть кейс:',
    flagshipBadge: 'Флагман · Коммерческая поставка',
    beforeLabel: 'До: ',
    afterAiLabel: 'После ИИ: ',
    afterArchLabel: 'После: ',
    ctaLabel: 'Разбор и анимация',
  },
  en: {
    openAriaPrefix: 'Open case study:',
    flagshipBadge: 'Flagship · Commercial Delivery',
    beforeLabel: 'Before: ',
    afterAiLabel: 'With AI: ',
    afterArchLabel: 'After: ',
    ctaLabel: 'Details & Animation',
  },
}

export function CaseBentoCard({
  project,
  icon: Icon,
  iconColorClass,
  spotlightColor,
  onOpen,
  featured = false,
  locale = 'ru',
}: CaseBentoCardProps) {
  const copy = CARD_COPY[locale]
  const isAiCase = (project.comparisonType ?? 'ai') === 'ai'
  const visibleTechs = project.technologies.slice(0, featured ? 6 : 4)
  const hiddenTechCount = Math.max(0, project.technologies.length - visibleTechs.length)

  return (
    <motion.article
      layout="position"
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={featured ? 'md:col-span-2' : 'md:col-span-1'}
    >
      <SpotlightCard
        role="button"
        tabIndex={0}
        aria-label={`${copy.openAriaPrefix} ${project.title}`}
        onClick={() => onOpen(project.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen(project.id)
          }
        }}
        spotlightColor={spotlightColor}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-slate-900/55 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
          featured
            ? 'border-amber-400/25 hover:border-amber-400/45'
            : 'border-white/[0.08] hover:border-white/20'
        }`}
      >
        {/* Верхний визуальный блок: единая живая SVG-архитектура для всех 6 кейсов */}
        <div
          className={`relative overflow-hidden border-b border-white/[0.07] ${
            featured ? 'h-44 sm:h-52' : 'h-40'
          }`}
        >
          <CaseVisualPreview project={project} variant="card" />

          {/* Верхние бейджи поверх превью */}
          <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {project.isFlagship ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  {copy.flagshipBadge}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-200 backdrop-blur-md">
                  {project.category}
                </span>
              )}
            </div>

            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${iconColorClass}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          </div>

          {/* Ключевая цифра эффекта (KPI overlay) */}
          <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-10 flex items-end justify-between gap-3">
            <div>
              <div
                className={`font-mono text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${project.accentColor}`}
              >
                {project.heroMetric.value}
              </div>
              <div className="text-xs font-medium text-slate-300 leading-tight mt-0.5">
                {project.heroMetric.label}
              </div>
            </div>
            <span className="shrink-0 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-300 backdrop-blur-md">
              {project.heroMetric.deltaBadge}
            </span>
          </div>
        </div>

        {/* Тело карточки */}
        <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug transition-colors group-hover:text-amber-300">
              {project.title}
            </h3>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 group-hover:border-amber-400/40 group-hover:bg-amber-400/10 group-hover:text-amber-300">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.roleSummary}
          </p>

          {/* Мини-блок «До -> После» прямо на карточке с анимацией при скролле */}
          <div className="mt-4 rounded-xl border border-white/[0.07] bg-slate-950/75 p-3.5">
            <div className="flex items-start justify-between gap-2 text-[11px] leading-snug">
              <div className="flex items-start gap-1.5 text-slate-400">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/75" />
                <span>
                  <span className="font-mono text-[10px] uppercase text-slate-500">{copy.beforeLabel}</span>
                  {project.heroMetric.beforeShort}
                </span>
              </div>
            </div>

            {/* Единая шкала: полупрозрачный след «До» + анимированная полоса «После» */}
            <div className="relative mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800/90 border border-white/[0.04]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-full bg-rose-400/20 border-r border-dashed border-rose-400/55"
                style={{ width: `${project.heroMetric.beforeBar}%` }}
              />
              <motion.div
                initial={{ width: `${project.heroMetric.beforeBar}%` }}
                whileInView={{ width: `${project.heroMetric.afterBar}%` }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`relative h-full overflow-hidden rounded-full bg-gradient-to-r ${project.accentColor}`}
              />
            </div>

            <div className="mt-2 flex items-start gap-1.5 text-xs font-medium text-emerald-200/95 leading-snug">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span>
                <span className="font-mono text-[10px] font-semibold uppercase text-emerald-300/90">
                  {isAiCase ? copy.afterAiLabel : copy.afterArchLabel}
                </span>
                {project.heroMetric.afterShort}
              </span>
            </div>
          </div>

          {/* Технологии и кнопка разбора */}
          <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.06]">
            <div className="flex flex-wrap gap-1.5">
              {visibleTechs.map((tech) => (
                <TechBadge key={tech} technology={tech} compact />
              ))}
              {hiddenTechCount > 0 && (
                <span className="inline-flex items-center rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                  +{hiddenTechCount}
                </span>
              )}
            </div>

            <span className="ml-auto inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-amber-300">
              {copy.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  )
}
