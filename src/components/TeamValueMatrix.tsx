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
    headerBadge: 'Примеры задач',
    tablistAria: 'Что показать',
    colTask: 'Задача',
    colBefore: 'В чём сложность',
    colAfter: 'Чем помогу',
    deliverablesLabel: 'Что передаю команде',
    deliverables: ['ТЗ и описание API', 'Миграции и тесты', 'Журналы и инструкции'],
    viewModes: [
      { id: 'compare', label: 'Всё', shortLabel: 'Всё' },
      { id: 'before', label: 'Проблема', shortLabel: 'Проблема' },
      { id: 'after', label: 'Чем помогу', shortLabel: 'Чем помогу' },
    ],
    rows: [
      {
        code: '01',
        tag: 'Прототип',
        label: 'Хотим проверить идею',
        before: 'Пока непонятно, как будет выглядеть сервис',
        after: 'Соберу один рабочий сценарий и покажу его будущим пользователям',
        artifact: 'Первая версия',
      },
      {
        code: '02',
        tag: 'Требования',
        label: 'Нужно поставить задачу',
        before: 'У заказчика и разработчиков разные ожидания',
        after: 'Опишу, что видит пользователь, какие данные нужны и как принять работу',
        artifact: 'ТЗ и схема',
      },
      {
        code: '03',
        tag: 'Интеграции',
        label: 'Заявки из чата',
        before: 'Менеджеры копируют контакты вручную',
        after: 'Свяжу чат с CRM, чтобы заявки попадали к менеджеру вместе с перепиской',
        artifact: 'Чат и CRM',
      },
      {
        code: '04',
        tag: 'Проверка ИИ',
        label: 'Ошибки в ответах',
        before: 'Ассистент уверенно отвечает даже без данных',
        after: 'Проверю ответы на примерах и настрою передачу сложных вопросов сотруднику',
        artifact: 'Тесты',
      },
      {
        code: '05',
        tag: 'Поддержка',
        label: 'Передача проекта',
        before: 'При сбое трудно понять, что пошло не так',
        after: 'Добавлю журнал ошибок и покажу команде, как найти причину сбоя',
        artifact: 'Инструкции',
      },
    ],
  },
  en: {
    headerBadge: 'Examples',
    tablistAria: 'Matrix view mode',
    colTask: 'Team Responsibility',
    colBefore: 'Challenge',
    colAfter: 'How I help',
    deliverablesLabel: 'What the team gets',
    deliverables: ['Specs + API Contracts', 'SQL Migrations + Autotests', 'Logs + Documentation'],
    viewModes: [
      { id: 'compare', label: 'All', shortLabel: 'All' },
      { id: 'before', label: 'Challenge', shortLabel: 'Challenge' },
      { id: 'after', label: 'How I help', shortLabel: 'How I help' },
    ],
    rows: [
      {
        code: '01',
        tag: 'Prototype',
        label: 'Test an idea',
        before: 'The team needs something users can try',
        after: 'I build a working example and show it to users',
        artifact: 'First version',
      },
      {
        code: '02',
        tag: 'Requirements',
        label: 'Plan a feature',
        before: 'The client and developers expect different things',
        after: 'I document the user flow, data requirements and acceptance criteria',
        artifact: 'Specification',
      },
      {
        code: '03',
        tag: 'Integrations',
        label: 'Chat inquiries',
        before: 'Staff copy contact details by hand',
        after: 'I connect chat to the CRM and include the conversation history',
        artifact: 'Chat and CRM',
      },
      {
        code: '04',
        tag: 'AI review',
        label: 'Incorrect answers',
        before: 'The assistant guesses when information is missing',
        after: 'I test real examples and route uncertain cases to staff',
        artifact: 'Tests',
      },
      {
        code: '05',
        tag: 'Support',
        label: 'Hand over a project',
        before: 'The team cannot trace failures',
        after: 'I add error logs and show the team how to use them',
        artifact: 'Instructions',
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

                {/* Колонка 2: Проблема без AI-контура */}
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
