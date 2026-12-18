'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SpotlightCard } from '@/components/ui/MotionPrimitives'
import type { Locale } from '@/lib/site'

type TierType = 'core' | 'ai-assisted'
type TierFilter = 'all' | TierType

interface TechItem {
  name: string
  tier: TierType
  cases: string[]
  note?: string
}

interface TechCategory {
  code: string
  title: string
  dotClass: string
  items: TechItem[]
}

const CASE_LABELS_BY_LOCALE: Record<Locale, Record<string, string>> = {
  ru: {
    ainews: 'AI News Control Center',
    medbot: 'Бот для клиники',
    'sales-agent': 'Помощник для фриланса',
    'saas-hub': 'Central Automation Hub',
    'urfirma-ai': 'Чат юридической компании',
    drevo: 'Genealogy Viz Platform',
  },
  en: {
    ainews: 'AI News Control Center',
    medbot: 'AI Receptionist',
    'sales-agent': 'Proposal assistant',
    'saas-hub': 'Central Automation Hub',
    'urfirma-ai': 'Law firm chat',
    drevo: 'Genealogy Viz Platform',
  },
}

// Строго Tier A (core) + Tier B (ai-assisted), без Tier C
const TECH_CATEGORIES_BY_LOCALE: Record<Locale, TechCategory[]> = {
  ru: [
    {
      code: '01',
      title: 'Проектирование и тестирование',
      dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
      items: [
        { name: 'ТЗ и контракты API', tier: 'core', cases: ['ainews', 'saas-hub'] },
        { name: 'Antigravity', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'Codex', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'Поиск по документам (RAG)', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
        { name: 'Проверка человеком', tier: 'core', cases: ['ainews', 'sales-agent'] },
        { name: 'Автотесты и приёмка', tier: 'core', cases: ['ainews', 'medbot'] },
        { name: 'Схемы процессов (BPMN)', tier: 'core', cases: ['medbot', 'urfirma-ai'] },
      ],
    },
    {
      code: '02',
      title: 'Модели и ИИ-агенты',
      dotClass: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]',
      items: [
        { name: 'LLM API / OpenRouter', tier: 'core', cases: ['ainews', 'medbot', 'urfirma-ai'] },
        { name: 'Настройка промптов', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
        { name: 'OpenAI Dots', tier: 'ai-assisted', cases: [], note: 'Фоновые задачи при разработке' },
        { name: 'LangGraph', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'Pydantic AI', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'pgvector', tier: 'ai-assisted', cases: ['ainews', 'sales-agent'] },
        { name: 'Langfuse', tier: 'ai-assisted', cases: ['sales-agent'] },
      ],
    },
    {
      code: '03',
      title: 'Интеграции и автоматизация',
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
      title: 'Веб-разработка, базы данных и серверы',
      dotClass: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]',
      items: [
        {
          name: 'PostgreSQL',
          tier: 'ai-assisted',
          cases: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai', 'drevo'],
        },
        { name: 'Supabase + RLS', tier: 'ai-assisted', cases: ['ainews', 'urfirma-ai', 'drevo'] },
        { name: 'SQLite', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'Next.js / React / Tailwind', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'urfirma-ai', 'drevo'] },
        { name: 'TypeScript / Node.js', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'Docker / VPS', tier: 'ai-assisted', cases: ['ainews', 'sales-agent', 'saas-hub'] },
      ],
    },
  ],
  en: [
    {
      code: '01',
      title: 'Architecture, Specs & AI Control',
      dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
      items: [
        { name: 'Tech Specs & API Contracts', tier: 'core', cases: ['ainews', 'saas-hub'] },
        { name: 'Antigravity', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'Codex', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'RAG Loops', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
        { name: 'Human-in-the-Loop', tier: 'core', cases: ['ainews', 'sales-agent'] },
        { name: 'Autotests & UAT', tier: 'core', cases: ['ainews', 'medbot'] },
        { name: 'Process Flows (BPMN)', tier: 'core', cases: ['medbot', 'urfirma-ai'] },
      ],
    },
    {
      code: '02',
      title: 'AI & Orchestration',
      dotClass: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]',
      items: [
        { name: 'LLM API / OpenRouter', tier: 'core', cases: ['ainews', 'medbot', 'urfirma-ai'] },
        { name: 'Prompt Engineering', tier: 'core', cases: ['ainews', 'sales-agent', 'urfirma-ai'] },
        { name: 'OpenAI Dots', tier: 'ai-assisted', cases: [], note: 'Always-on autonomous agents in current AI workflow' },
        { name: 'LangGraph', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'Pydantic AI', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'pgvector', tier: 'ai-assisted', cases: ['ainews', 'sales-agent'] },
        { name: 'Langfuse', tier: 'ai-assisted', cases: ['sales-agent'] },
      ],
    },
    {
      code: '03',
      title: 'Integrations & Automation',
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
      title: 'Web, Databases & Infra',
      dotClass: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]',
      items: [
        {
          name: 'PostgreSQL',
          tier: 'ai-assisted',
          cases: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai', 'drevo'],
        },
        { name: 'Supabase + RLS', tier: 'ai-assisted', cases: ['ainews', 'urfirma-ai', 'drevo'] },
        { name: 'SQLite', tier: 'ai-assisted', cases: ['sales-agent'] },
        { name: 'Next.js / React / Tailwind', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'urfirma-ai', 'drevo'] },
        { name: 'TypeScript / Node.js', tier: 'ai-assisted', cases: ['ainews', 'saas-hub', 'drevo'] },
        { name: 'Docker / VPS', tier: 'ai-assisted', cases: ['ainews', 'sales-agent', 'saas-hub'] },
      ],
    },
  ],
}

function pluralizeRuTech(count: number): string {
  const mod100 = count % 100
  const mod10 = count % 10
  if (mod100 >= 11 && mod100 <= 14) return 'ТЕХНОЛОГИЙ'
  if (mod10 === 1) return 'ТЕХНОЛОГИЯ'
  if (mod10 >= 2 && mod10 <= 4) return 'ТЕХНОЛОГИИ'
  return 'ТЕХНОЛОГИЙ'
}

const TOTAL_COUNT = TECH_CATEGORIES_BY_LOCALE.ru.flatMap((c) => c.items).length
const CORE_COUNT = TECH_CATEGORIES_BY_LOCALE.ru
  .flatMap((c) => c.items)
  .filter((i) => i.tier === 'core').length
const ASSISTED_COUNT = TECH_CATEGORIES_BY_LOCALE.ru
  .flatMap((c) => c.items)
  .filter((i) => i.tier === 'ai-assisted').length

const STACK_COPY: Record<
  Locale,
  {
    headerBadge: string
    tablistAria: string
    filterTabs: { id: TierFilter; label: string; shortLabel: string }[]
    tierCoreBadge: string
    tierAssistedBadge: string
    usedInCases: string
    legendCoreLabel: string
    legendCoreText: string
    legendAssistedLabel: string
    legendAssistedText: string
    legendHint: string
  }
> = {
  ru: {
    headerBadge: `${TOTAL_COUNT} ${pluralizeRuTech(TOTAL_COUNT)}`,
    tablistAria: 'Фильтр стека по уровню владения',
    filterTabs: [
      { id: 'all', label: `Весь стек (${TOTAL_COUNT})`, shortLabel: `Все (${TOTAL_COUNT})` },
      { id: 'core', label: `Самостоятельно (${CORE_COUNT})`, shortLabel: `Сам (${CORE_COUNT})` },
      { id: 'ai-assisted', label: `С помощью ИИ (${ASSISTED_COUNT})`, shortLabel: `С ИИ (${ASSISTED_COUNT})` },
    ],
    tierCoreBadge: 'Самостоятельно',
    tierAssistedBadge: 'С помощью ИИ',
    usedInCases: 'Проекты',
    legendCoreLabel: 'Самостоятельно',
    legendCoreText: 'выбираю подход и проектирую решение.',
    legendAssistedLabel: 'С помощью ИИ',
    legendAssistedText: 'пишу код. Сам проверяю изменения и тестирую сервис.',
    legendHint: 'Выберите проект, чтобы открыть его',
  },
  en: {
    headerBadge: `${TOTAL_COUNT} TOOLS`,
    tablistAria: 'Filter tech stack by mastery tier',
    filterTabs: [
      { id: 'all', label: `Full Stack (${TOTAL_COUNT})`, shortLabel: `All (${TOTAL_COUNT})` },
      { id: 'core', label: `Core · Hands-on (${CORE_COUNT})`, shortLabel: `Core (${CORE_COUNT})` },
      { id: 'ai-assisted', label: `AI-assisted (${ASSISTED_COUNT})`, shortLabel: `AI (${ASSISTED_COUNT})` },
    ],
    tierCoreBadge: 'Core · Hands-on',
    tierAssistedBadge: 'AI-assisted build',
    usedInCases: 'used in case studies:',
    legendCoreLabel: 'Core stack:',
    legendCoreText: 'I design the solution myself.',
    legendAssistedLabel: 'AI-assisted:',
    legendAssistedText: 'I use AI to write code and review and test the changes myself.',
    legendHint: 'Select a project for details',
  },
}

interface TechStackMatrixProps {
  onOpenCase: (caseId: string) => void
  locale?: Locale
}

export function TechStackMatrix({ onOpenCase, locale = 'ru' }: TechStackMatrixProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all')
  const [selectedTechName, setSelectedTechName] = useState<string | null>(null)
  const [hoveredTechName, setHoveredTechName] = useState<string | null>(null)

  const categories = TECH_CATEGORIES_BY_LOCALE[locale]
  const allItems = categories.flatMap((c) => c.items)
  const caseLabels = CASE_LABELS_BY_LOCALE[locale]
  const copy = STACK_COPY[locale]

  const activeName = hoveredTechName ?? selectedTechName
  const activeTech = activeName ? allItems.find((item) => item.name === activeName) ?? null : null

  return (
    <SpotlightCard
      spotlightColor={
        tierFilter === 'core'
          ? 'rgba(251, 191, 36, 0.12)'
          : tierFilter === 'ai-assisted'
            ? 'rgba(34, 211, 238, 0.12)'
            : 'rgba(148, 163, 184, 0.1)'
      }
      className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-[2px]"
    >
      <div className="relative z-10">
        {/* Верхняя панель управления матрицей стека */}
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
            {copy.filterTabs.map((tab) => {
              const active = tierFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTierFilter(tab.id)}
                  className={`relative rounded-lg px-2 py-2 text-center text-[11px] leading-tight font-semibold whitespace-nowrap transition-colors cursor-pointer sm:px-2.5 sm:py-1.5 sm:text-xs ${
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
                  <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Единая 2x2 сетка с тонкими разделителями 1px */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {categories.map((cat, idx) => {
            const matchedCount = cat.items.filter(
              (item) => tierFilter === 'all' || item.tier === tierFilter
            ).length

            const borderClasses = [
              idx < 2 ? 'md:border-b' : '',
              idx % 2 === 0 ? 'md:border-r' : '',
              idx < categories.length - 1 ? 'border-b md:border-b-0' : '',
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
                    <span className="font-mono text-xs font-bold text-slate-400">{cat.code}</span>
                    <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${cat.dotClass}`} />
                    <h3 className="font-display text-sm font-semibold text-slate-50 sm:text-[15px] sm:whitespace-nowrap">
                      {cat.title}
                    </h3>
                  </div>

                  <span className="shrink-0 rounded-md border border-white/[0.08] bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-400">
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
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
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
                <span className="font-semibold text-slate-50">{activeTech.name}</span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.05em] ${
                    activeTech.tier === 'core'
                      ? 'border-amber-400/35 bg-amber-400/12 text-amber-200'
                      : 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200'
                  }`}
                >
                  {activeTech.tier === 'core' ? copy.tierCoreBadge : copy.tierAssistedBadge}
                </span>
                {activeTech.cases.length > 0 && (
                  <span className="text-slate-300">{copy.usedInCases}</span>
                )}
              </div>

              {activeTech.cases.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {activeTech.cases.map((caseId) => (
                    <button
                      key={caseId}
                      type="button"
                      onClick={() => onOpenCase(caseId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-slate-200 transition hover:border-amber-400/45 hover:bg-amber-400/10 hover:text-amber-200 cursor-pointer"
                    >
                      <span>{caseLabels[caseId] ?? caseId}</span>
                      <span aria-hidden="true" className="text-amber-400">
                        {'->'}
                      </span>
                    </button>
                  ))}
                </div>
              ) : activeTech.note ? (
                <span className="text-slate-300">{activeTech.note}</span>
              ) : null}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-200">{copy.legendCoreLabel}</strong>{' '}
                    {copy.legendCoreText}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span>
                    <strong className="font-semibold text-slate-200">{copy.legendAssistedLabel}</strong>{' '}
                    {copy.legendAssistedText}
                  </span>
                </span>
              </div>
              <span className="text-xs text-slate-400">{copy.legendHint}</span>
            </>
          )}
        </div>
      </div>
    </SpotlightCard>
  )
}
