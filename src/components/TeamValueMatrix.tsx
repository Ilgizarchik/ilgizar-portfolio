'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SpotlightCard } from '@/components/ui/MotionPrimitives'
import type { Locale } from '@/lib/site'

type ViewMode = 'compare' | 'before' | 'after'

interface TeamValueRow {
  code: string
  tag: string
  label: string
  before: string
  after: string
  artifact: string
}

const TEAM_VALUE_COPY: Record<
  Locale,
  {
    headerBadge: string
    tablistAria: string
    colTask: string
    colBefore: string
    colAfter: string
    deliverablesLabel: string
    deliverables: readonly string[]
    viewModes: { id: ViewMode; label: string; shortLabel: string }[]
    rows: TeamValueRow[]
  }
> = {
  ru: {
    headerBadge: 'МАТРИЦА ВЗАИМОДЕЙСТВИЯ · 5 ЗОН ОТВЕТСТВЕННОСТИ',
    tablistAria: 'Режим просмотра матрицы',
    colTask: 'Задача в команде',
    colBefore: 'Без AI-контура',
    colAfter: 'В связке с командой',
    deliverablesLabel: 'Артефакты на передаче в команду:',
    deliverables: ['ТЗ + контракты API', 'SQL-миграции + автотесты', 'Логи + документация'],
    viewModes: [
      { id: 'compare', label: 'Сравнение', shortLabel: 'Сравнение' },
      { id: 'before', label: 'Узкое место', shortLabel: 'Узкое место' },
      { id: 'after', label: 'В связке с командой', shortLabel: 'С командой' },
    ],
    rows: [
      {
        code: '01',
        tag: 'MVP',
        label: 'Проверка гипотез и сборка MVP',
        before: 'Долгие согласования до первого рабочего демо',
        after: 'Рабочий прототип за 2-5 дней для быстрой валидации',
        artifact: '2-5 дней',
      },
      {
        code: '02',
        tag: 'ТЗ И СХЕМЫ',
        label: 'Перевод запросов бизнеса в ТЗ',
        before: 'Разрыв между ожиданиями бизнеса и разработкой',
        after: 'Схемы BPMN, контракты API и логическая структура БД',
        artifact: 'BPMN · API · БД',
      },
      {
        code: '03',
        tag: 'ИНТЕГРАЦИИ',
        label: 'Интеграции AI, RAG и внешних API',
        before: 'Отвлекает основную разработку от продукта',
        after: 'Выделенный контур интеграций, очередей и автоматизаций',
        artifact: 'Разгрузка команды',
      },
      {
        code: '04',
        tag: 'КАЧЕСТВО LLM',
        label: 'Надежность и контроль ответов LLM',
        before: 'Ручная проверка промптов на глаз без метрик',
        after: 'Двухэтапная валидация (ИИ-критик), Human-in-the-Loop и автотесты',
        artifact: 'Критик · Автотесты',
      },
      {
        code: '05',
        tag: 'ПЕРЕДАЧА',
        label: 'Передача и сопровождение',
        before: '«Черный ящик» без логов, миграций и документации',
        after: 'SQL-миграции, журнал задач и понятная документация для команды',
        artifact: 'Миграции · Логи',
      },
    ],
  },
  en: {
    headerBadge: 'COLLABORATION MATRIX · 5 OWNERSHIP AREAS',
    tablistAria: 'Matrix view mode',
    colTask: 'Team Responsibility',
    colBefore: 'Without AI Loop',
    colAfter: 'Paired with Your Team',
    deliverablesLabel: 'Handoff deliverables to engineering:',
    deliverables: ['Specs + API Contracts', 'SQL Migrations + Autotests', 'Logs + Documentation'],
    viewModes: [
      { id: 'compare', label: 'Compare', shortLabel: 'Compare' },
      { id: 'before', label: 'Bottleneck', shortLabel: 'Bottleneck' },
      { id: 'after', label: 'With Your Team', shortLabel: 'With Team' },
    ],
    rows: [
      {
        code: '01',
        tag: 'MVP',
        label: 'Hypothesis validation & MVP assembly',
        before: 'Long alignment cycles before the first working demo',
        after: 'Functional prototype in 2–5 days for rapid validation',
        artifact: '2–5 days',
      },
      {
        code: '02',
        tag: 'SPECS & DIAGRAMS',
        label: 'Translating business needs into specs',
        before: 'Gap between stakeholder expectations and engineering',
        after: 'BPMN workflows, API contracts, and logical DB design',
        artifact: 'BPMN · API · DB',
      },
      {
        code: '03',
        tag: 'INTEGRATIONS',
        label: 'AI, RAG & external API wiring',
        before: 'Pulls core engineers away from roadmap features',
        after: 'Dedicated loop for integrations, queues, and workflows',
        artifact: 'Team Focus Saved',
      },
      {
        code: '04',
        tag: 'LLM QUALITY',
        label: 'Reliability & LLM output guardrails',
        before: 'Ad-hoc eyeballing of prompts without metrics',
        after: 'Two-stage AI-critic evaluation, HITL gates, and autotests',
        artifact: 'Critic · Autotests',
      },
      {
        code: '05',
        tag: 'HANDOFF',
        label: 'Handoff & operational maintainability',
        before: 'Unlogged black box lacking migrations or docs',
        after: 'Clean SQL migrations, diagnostic job logs, and clear docs',
        artifact: 'Migrations · Logs',
      },
    ],
  },
}

export function TeamValueMatrix({ locale = 'ru' }: { locale?: Locale }) {
  const [viewMode, setViewMode] = useState<ViewMode>('compare')
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)
  const copy = TEAM_VALUE_COPY[locale]

  return (
    <SpotlightCard
      spotlightColor={
        viewMode === 'before'
          ? 'rgba(244, 63, 94, 0.12)'
          : viewMode === 'after'
            ? 'rgba(52, 211, 153, 0.14)'
            : 'rgba(251, 191, 36, 0.12)'
      }
      className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-[2px]"
    >
      <div className="relative z-10">
        {/* Верхняя панель управления матрицей */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-slate-950/60 px-5 py-3.5 sm:px-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-200">
              {copy.headerBadge}
            </span>
          </div>

          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="grid w-full grid-cols-3 items-center gap-1 rounded-xl border border-white/10 bg-slate-950/90 p-1 sm:inline-flex sm:w-auto sm:shrink-0"
          >
            {copy.viewModes.map((mode) => {
              const active = viewMode === mode.id
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(mode.id)}
                  className={`relative rounded-lg px-2 py-2 text-center text-[11px] leading-tight font-semibold whitespace-nowrap transition-colors cursor-pointer sm:px-3 sm:py-1.5 sm:text-xs ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="team-value-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-lg border ${
                        mode.id === 'before'
                          ? 'border-rose-400/35 bg-rose-500/15'
                          : mode.id === 'after'
                            ? 'border-emerald-400/35 bg-emerald-500/15'
                            : 'border-amber-400/35 bg-amber-400/15'
                      }`}
                    />
                  )}
                  <span className="relative z-10 sm:hidden">{mode.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{mode.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Заголовки колонок на desktop */}
        <div className="hidden grid-cols-[1.15fr_1fr_1.35fr] gap-6 border-b border-white/[0.06] bg-slate-950/35 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] md:grid">
          <span className="text-slate-400">{copy.colTask}</span>
          <span
            className={`transition-colors duration-200 ${
              viewMode === 'before' ? 'text-rose-300' : 'text-slate-400'
            }`}
          >
            {copy.colBefore}
          </span>
          <span
            className={`transition-colors duration-200 ${
              viewMode === 'after'
                ? 'text-emerald-300'
                : viewMode === 'before'
                  ? 'text-slate-400'
                  : 'text-amber-300'
            }`}
          >
            {copy.colAfter}
          </span>
        </div>

        {/* Единая сетка 5 строк без вложенных рамок */}
        <div className="divide-y divide-white/[0.06]">
          {copy.rows.map((row, idx) => {
            const isHovered = hoveredRow === idx
            return (
              <div
                key={row.code}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`relative grid grid-cols-1 items-start gap-3.5 px-5 py-4.5 transition-colors duration-200 sm:px-6 md:grid-cols-[1.15fr_1fr_1.35fr] md:items-center md:gap-6 ${
                  isHovered ? 'bg-white/[0.025]' : ''
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="team-value-row-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 left-0 w-[2px] rounded-full bg-gradient-to-b from-amber-400 via-cyan-400 to-emerald-400"
                  />
                )}

                {/* Колонка 1: Задача и тег */}
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 font-mono text-xs font-bold transition-colors ${
                      isHovered ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    {row.code}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-slate-50 sm:text-[15px]">
                      {row.label}
                    </h3>
                    <span className="mt-1 inline-block text-[11px] font-medium uppercase tracking-[0.06em] text-slate-400">
                      {row.tag}
                    </span>
                  </div>
                </div>

                {/* Колонка 2: Узкое место без AI-контура */}
                <div className="pl-7 md:pl-0">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400 md:hidden">
                    {copy.colBefore}
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                        viewMode === 'before'
                          ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.75)]'
                          : viewMode === 'after'
                            ? 'bg-slate-600'
                            : 'bg-rose-400/60'
                      }`}
                    />
                    <p
                      className={`text-sm leading-relaxed transition-colors ${
                        viewMode === 'before'
                          ? 'font-medium text-rose-200'
                          : viewMode === 'after'
                            ? 'text-slate-500 line-through decoration-slate-600/70'
                            : 'text-slate-300'
                      }`}
                    >
                      {row.before}
                    </p>
                  </div>
                </div>

                {/* Колонка 3: Результат в связке с командой + артефакт */}
                <div
                  className={`pl-7 transition-opacity duration-200 md:pl-0 ${
                    viewMode === 'before' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-amber-300/80 md:hidden">
                    {copy.colAfter}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                          viewMode === 'after'
                            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                            : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]'
                        }`}
                      />
                      <p
                        className={`text-sm leading-relaxed transition-colors ${
                          viewMode === 'after' ? 'font-medium text-white' : 'text-slate-100'
                        }`}
                      >
                        {row.after}
                      </p>
                    </div>

                    <span
                      className={`self-start shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors sm:self-center ${
                        viewMode === 'after'
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                          : 'border-amber-400/25 bg-amber-400/10 text-amber-200'
                      }`}
                    >
                      {row.artifact}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Нижняя полоса конкретных артефактов на передаче */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-slate-950/55 px-5 py-3.5 text-xs text-slate-300 sm:px-6">
          <span>{copy.deliverablesLabel}</span>
          <div className="flex flex-wrap gap-2">
            {copy.deliverables.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.08] bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}
