'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SpotlightCard } from '@/components/ui/MotionPrimitives'

type TierType = 'core' | 'ai-assisted'
type TierFilter = 'all' | TierType

interface TechItem {
  name: string
  tier: TierType
  cases: string[]
}

interface TechCategory {
  code: string
  title: string
  dotClass: string
  items: TechItem[]
}

const CASE_LABELS: Record<string, string> = {
  ainews: 'AI News Control Center',
  medbot: 'AI-Регистратура',
  'sales-agent': 'Мультиагентный конвейер',
  'saas-hub': 'Central Automation Hub',
  'urfirma-ai': 'Legal AI Consultant',
  drevo: 'Genealogy Viz Platform',
}

// Строго Tier A (core) + Tier B (ai-assisted), без Tier C
const TECH_CATEGORIES: TechCategory[] = [
  {
    code: '01',
    title: 'Анализ, Архитектура и PM',
    dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
    items: [
      { name: 'ТЗ / User Stories', tier: 'core', cases: ['ainews', 'saas-hub'] },
      { name: 'BPMN 2.0', tier: 'core', cases: ['medbot', 'urfirma-ai'] },
      { name: 'RAG-контуры', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
      { name: 'Human-in-the-Loop', tier: 'core', cases: ['ainews', 'sales-agent'] },
      { name: 'UAT / Приемка', tier: 'core', cases: ['ainews', 'medbot'] },
      { name: 'Scrum / Kanban', tier: 'core', cases: ['ainews', 'saas-hub'] },
    ],
  },
  {
    code: '02',
    title: 'AI и Оркестрация',
    dotClass: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]',
    items: [
      { name: 'LLM API / OpenRouter', tier: 'core', cases: ['ainews', 'medbot', 'urfirma-ai'] },
      { name: 'Prompt Engineering', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
      { name: 'LangGraph', tier: 'ai-assisted', cases: ['sales-agent'] },
      { name: 'Pydantic AI', tier: 'ai-assisted', cases: ['sales-agent'] },
      { name: 'pgvector', tier: 'ai-assisted', cases: ['ainews', 'sales-agent'] },
      { name: 'Langfuse', tier: 'ai-assisted', cases: ['sales-agent'] },
    ],
  },
  {
    code: '03',
    title: 'Интеграции и Автоматизация',
    dotClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
    items: [
      { name: 'n8n', tier: 'core', cases: ['medbot'] },
      { name: 'Telegram Bot API', tier: 'core', cases: ['medbot', 'sales-agent', 'ainews'] },
      { name: 'REST API / Webhooks', tier: 'core', cases: ['ainews', 'urfirma-ai', 'medbot'] },
      { name: 'Python 3.11 / 3.13', tier: 'ai-assisted', cases: ['ainews', 'sales-agent'] },
      { name: 'Playwright', tier: 'ai-assisted', cases: ['ainews', 'sales-agent'] },
      { name: 'Pyrogram MTProto', tier: 'ai-assisted', cases: ['ainews'] },
    ],
  },
  {
    code: '04',
    title: 'Веб, БД и Инфраструктура',
    dotClass: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]',
    items: [
      {
        name: 'PostgreSQL',
        tier: 'ai-assisted',
        cases: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai', 'drevo'],
      },
      { name: 'Supabase + RLS', tier: 'ai-assisted', cases: ['ainews', 'urfirma-ai', 'drevo'] },
      { name: 'SQLite', tier: 'ai-assisted', cases: ['sales-agent'] },
      { name: 'Next.js / React', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'urfirma-ai', 'drevo'] },
      { name: 'TypeScript', tier: 'ai-assisted', cases: ['ainews', 'drevo'] },
      { name: 'Docker / VPS', tier: 'ai-assisted', cases: ['ainews', 'sales-agent', 'saas-hub'] },
    ],
  },
]

const ALL_ITEMS = TECH_CATEGORIES.flatMap((c) => c.items)
const CORE_COUNT = ALL_ITEMS.filter((i) => i.tier === 'core').length
const ASSISTED_COUNT = ALL_ITEMS.filter((i) => i.tier === 'ai-assisted').length

const FILTER_TABS: { id: TierFilter; label: string }[] = [
  { id: 'all', label: `Весь стек (${ALL_ITEMS.length})` },
  { id: 'core', label: `Основной · сам (${CORE_COUNT})` },
  { id: 'ai-assisted', label: `Сборка с ИИ (${ASSISTED_COUNT})` },
]

interface TechStackMatrixProps {
  onOpenCase: (caseId: string) => void
}

export function TechStackMatrix({ onOpenCase }: TechStackMatrixProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all')
  const [selectedTechName, setSelectedTechName] = useState<string | null>(null)
  const [hoveredTechName, setHoveredTechName] = useState<string | null>(null)

  const activeName = hoveredTechName ?? selectedTechName
  const activeTech = activeName ? ALL_ITEMS.find((item) => item.name === activeName) ?? null : null

  return (
    <SpotlightCard
      spotlightColor={
        tierFilter === 'core'
          ? 'rgba(251, 191, 36, 0.12)'
          : tierFilter === 'ai-assisted'
            ? 'rgba(34, 211, 238, 0.12)'
            : 'rgba(148, 163, 184, 0.1)'
      }
      className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-[2px]"
    >
      <div className="relative z-10">
        {/* Верхняя панель управления матрицей стека */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-slate-950/60 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              МАТРИЦА СТЕКА · {ALL_ITEMS.length} ТЕХНОЛОГИИ
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Фильтр стека по уровню владения"
            className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/90 p-1 sm:inline-flex sm:w-auto sm:shrink-0 sm:flex-nowrap"
          >
            {FILTER_TABS.map((tab) => {
              const active = tierFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTierFilter(tab.id)}
                  className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-tier-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-lg border ${
                        tab.id === 'core'
                          ? 'border-amber-400/40 bg-amber-400/15'
                          : tab.id === 'ai-assisted'
                            ? 'border-cyan-400/40 bg-cyan-400/15'
                            : 'border-white/20 bg-white/[0.1]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Единая 2x2 сетка с тонкими разделителями 1px */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {TECH_CATEGORIES.map((cat, idx) => {
            const matchedCount = cat.items.filter(
              (item) => tierFilter === 'all' || item.tier === tierFilter
            ).length

            const borderClasses = [
              idx < 2 ? 'md:border-b' : '',
              idx % 2 === 0 ? 'md:border-r' : '',
              idx < TECH_CATEGORIES.length - 1 ? 'border-b md:border-b-0' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <div
                key={cat.code}
                className={`p-5 sm:p-6 border-white/[0.06] ${borderClasses}`}
              >
                {/* Заголовок категории без иконок-штампов */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-slate-500">{cat.code}</span>
                    <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${cat.dotClass}`} />
                    <h3 className="font-display text-sm font-bold text-white sm:text-[15px] sm:whitespace-nowrap">
                      {cat.title}
                    </h3>
                  </div>

                  <span className="shrink-0 rounded-md border border-white/[0.08] bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-400">
                    {matchedCount}/{cat.items.length}
                  </span>
                </div>

                {/* Интерактивные чипы технологий */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => {
                    const isMatch = tierFilter === 'all' || tech.tier === tierFilter
                    const isSelected = selectedTechName === tech.name
                    const isActive = activeName === tech.name

                    return (
                      <button
                        key={tech.name}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => setHoveredTechName(tech.name)}
                        onMouseLeave={() => setHoveredTechName(null)}
                        onClick={() =>
                          setSelectedTechName((prev) => (prev === tech.name ? null : tech.name))
                        }
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-all duration-200 cursor-pointer ${
                          !isMatch
                            ? 'border-white/[0.04] bg-slate-950/40 text-slate-500 opacity-25 hover:opacity-75'
                            : isActive
                              ? tech.tier === 'core'
                                ? 'border-amber-400/50 bg-amber-400/15 text-amber-100 shadow-[0_0_16px_rgba(251,191,36,0.16)]'
                                : 'border-cyan-400/50 bg-cyan-400/15 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.16)]'
                              : 'border-white/[0.09] bg-slate-950/80 text-slate-200 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            tech.tier === 'core' ? 'bg-amber-400' : 'bg-cyan-400'
                          }`}
                        />
                        <span>{tech.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Нижняя строка: связь выбранной технологии с реальными кейсами */}
        <div className="flex min-h-[58px] flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-slate-950/60 px-5 py-3.5 text-xs sm:px-6">
          {activeTech ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-white">{activeTech.name}</span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    activeTech.tier === 'core'
                      ? 'border-amber-400/35 bg-amber-400/12 text-amber-200'
                      : 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200'
                  }`}
                >
                  {activeTech.tier === 'core' ? 'Основной · делаю сам' : 'Сборка с ИИ'}
                </span>
                <span className="text-slate-400">используется в кейсах:</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeTech.cases.map((caseId) => (
                  <button
                    key={caseId}
                    type="button"
                    onClick={() => onOpenCase(caseId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-amber-400/45 hover:bg-amber-400/10 hover:text-amber-200 cursor-pointer"
                  >
                    <span>{CASE_LABELS[caseId] ?? caseId}</span>
                    <span aria-hidden="true" className="text-amber-400">
                      {'->'}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-200">Основной стек:</strong> проектирую и защищаю сам
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span>
                    <strong className="font-semibold text-slate-200">Сборка с ИИ:</strong> собираю с ИИ, тестирую и
                    контролирую архитектуру
                  </span>
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                Нажмите на технологию {'->'} кейс
              </span>
            </>
          )}
        </div>
      </div>
    </SpotlightCard>
  )
}
