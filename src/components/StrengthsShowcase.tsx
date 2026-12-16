'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, SpotlightCard } from '@/components/ui/MotionPrimitives'
import type { Locale } from '@/lib/site'

export type StrengthRoleType = 'ai-automation' | 'business-analyst' | 'ai-pm'

interface StrengthItem {
  code: string
  domain: string
  title: string
  detail: string
  tags: string[]
}

const ROLE_THEMES: Record<
  StrengthRoleType,
  {
    spotlight: string
    dotClass: string
    domainText: string
    topBarGradient: string
    pillBg: string
    tagHover: string
  }
> = {
  'ai-automation': {
    spotlight: 'rgba(245, 158, 11, 0.14)',
    dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]',
    domainText: 'text-amber-300/90',
    topBarGradient: 'from-amber-400 via-orange-400 to-amber-300',
    pillBg: 'border-amber-400/40 bg-amber-400/15',
    tagHover: 'group-hover:border-amber-400/25',
  },
  'business-analyst': {
    spotlight: 'rgba(34, 211, 238, 0.14)',
    dotClass: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]',
    domainText: 'text-cyan-300/90',
    topBarGradient: 'from-cyan-400 via-sky-400 to-blue-400',
    pillBg: 'border-cyan-400/40 bg-cyan-400/15',
    tagHover: 'group-hover:border-cyan-400/25',
  },
  'ai-pm': {
    spotlight: 'rgba(52, 211, 153, 0.14)',
    dotClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]',
    domainText: 'text-emerald-300/90',
    topBarGradient: 'from-emerald-400 via-teal-400 to-cyan-400',
    pillBg: 'border-emerald-400/40 bg-emerald-400/15',
    tagHover: 'group-hover:border-emerald-400/25',
  },
}

const STRENGTHS_COPY: Record<
  Locale,
  {
    eyebrow: string
    heading: string
    description: string
    tablistAria: string
    shortLabels: Record<StrengthRoleType, string>
    byRole: Record<StrengthRoleType, StrengthItem[]>
  }
> = {
  ru: {
    eyebrow: '02 · Компетенции',
    heading: 'Сильные стороны под выбранную роль',
    description:
      'Инструменты и инженерные практики, проверенные на коммерческих и продуктовых задачах.',
    tablistAria: 'Переключить роль для просмотра компетенций',
    shortLabels: {
      'ai-automation': 'AI-автоматизация',
      'business-analyst': 'Системный аналитик',
      'ai-pm': 'AI PM',
    },
    byRole: {
      'ai-automation': [
        {
          code: '01',
          domain: 'RAG И АГЕНТЫ',
          title: 'RAG-контуры и мультиагентные графы',
          detail:
            'Проектирую Hybrid RAG на pgvector, оркестрацию агентов в LangGraph и валидацию схем через Pydantic AI.',
          tags: ['pgvector', 'LangGraph', 'Pydantic AI'],
        },
        {
          code: '02',
          domain: 'КАЧЕСТВО LLM',
          title: 'Контроль качества LLM без галлюцинаций',
          detail:
            'Настраиваю двухэтапную проверку ответов (ИИ-критик), Human-in-the-Loop согласование и аудит логов ошибок.',
          tags: ['ИИ-критик', 'Контроль человеком', 'Langfuse'],
        },
        {
          code: '03',
          domain: 'ИНТЕГРАЦИИ',
          title: 'API, вебхуки, Telegram и n8n',
          detail:
            'Связываю CRM-воронки, Telegram Bot API / MTProto (Pyrogram), внешние REST API и многоузловые сценарии в n8n.',
          tags: ['REST API', 'Pyrogram', 'n8n'],
        },
        {
          code: '04',
          domain: 'БД И ОЧЕРЕДИ',
          title: 'БД, права доступа и очереди задач',
          detail:
            'Проектирую PostgreSQL и Supabase (RLS/RBAC), веду SQL-миграции, собираю очереди с ретраями и логом событий.',
          tags: ['PostgreSQL', 'RLS / RBAC', 'Очереди'],
        },
        {
          code: '05',
          domain: 'СБОРКА И ТЕСТЫ',
          title: 'Сборка веб-сервисов и админок с ИИ',
          detail:
            'Собираю рабочие веб-интерфейсы и воркеры (Next.js, TypeScript, Python, Playwright, Docker/VPS) с автотестами.',
          tags: ['Next.js', 'Python', 'Docker / VPS'],
        },
      ],
      'business-analyst': [
        {
          code: '01',
          domain: 'ТРЕБОВАНИЯ',
          title: 'Сбор требований и четкое ТЗ',
          detail:
            'Провожу интервью со стейкхолдерами, раскладываю задачи на User Stories, Use Cases и проверяемые критерии приемки.',
          tags: ['ТЗ', 'User Stories', 'Критерии приемки'],
        },
        {
          code: '02',
          domain: 'АРХИТЕКТУРА',
          title: 'Схемы BPMN, контракты API и БД',
          detail:
            'Описываю процессы в BPMN 2.0 и блок-схемах, фиксирую контракты REST API / webhooks и логические модели БД.',
          tags: ['BPMN 2.0', 'Контракты API', 'Схемы БД'],
        },
        {
          code: '03',
          domain: 'КОНТРОЛЬ ИИ',
          title: 'Границы AI и передача на оператора',
          detail:
            'Заранее проектирую, где модель отвечает по базе знаний, как ловить сбои и когда передавать диалог человеку (Hand-off).',
          tags: ['Границы RAG', 'Сценарии сбоев', 'Передача человеку'],
        },
        {
          code: '04',
          domain: 'АУДИТ ПРОЦЕССОВ',
          title: 'Аудит рутины и дорожные карты',
          detail:
            'Нахожу узкие места в операционных процессах, считаю экономию времени и формирую поэтапный план автоматизации.',
          tags: ['Аудит процессов', 'Дорожная карта', 'KPI'],
        },
        {
          code: '05',
          domain: 'ПРИЕМКА И UAT',
          title: 'A/B-проверки, логи и UAT-приемка',
          detail:
            'Проверяю гипотезы на реальных сценариях, разбираю логи ошибок и принимаю готовый функционал по критериям качества.',
          tags: ['A/B-тесты', 'Аудит логов', 'UAT'],
        },
      ],
      'ai-pm': [
        {
          code: '01',
          domain: 'ОЦЕНКА ROI',
          title: 'Приоритизация AI-пилотов по OPEX/ROI',
          detail:
            'Веду внедрение от оценки бизнес-эффекта и декомпозиции рисков до приемки и передачи команде в эксплуатацию.',
          tags: ['OPEX / ROI', 'Риски', 'Приемка'],
        },
        {
          code: '02',
          domain: 'УПРАВЛЕНИЕ',
          title: 'Координация команд до 10+ человек',
          detail:
            'Синхронизирую разработку, дизайн, аналитику, контент и бизнес-заказчиков по Scrum/Kanban с прозрачными сроками.',
          tags: ['10+ чел.', 'Scrum / Kanban', 'Релизы'],
        },
        {
          code: '03',
          domain: 'ПЕРЕГОВОРЫ',
          title: 'Защита решений перед ЛПР',
          detail:
            'Объясняю техническую ценность на языке цифр и окупаемости (опыт B2B-продаж и демо корпоративного ПО в СКБ Контур).',
          tags: ['B2B-демо', 'ЛПР', 'СКБ Контур'],
        },
        {
          code: '04',
          domain: 'БЫСТРЫЙ MVP',
          title: 'Проверка гипотез за 2-5 дней',
          detail:
            'Быстро собираю рабочий AI-прототип, чтобы проверить спрос и экономику до вложений в дорогую разработку.',
          tags: ['MVP 2-5 дн', 'Гипотезы', 'Пилоты'],
        },
        {
          code: '05',
          domain: 'РЕГЛАМЕНТЫ И SLA',
          title: 'Регламенты, SLA и контроль качества',
          detail:
            'Выстраиваю Human-in-the-Loop, метрики стоимости генерации (Langfuse), UAT-приемку и понятную отчетность.',
          tags: ['SLA', 'Контроль человеком', 'Langfuse'],
        },
      ],
    },
  },
  en: {
    eyebrow: '02 · Capabilities',
    heading: 'Core Strengths for the Selected Role',
    description:
      'Engineering workflows and delivery practices proven across commercial and product projects.',
    tablistAria: 'Switch role to preview strengths',
    shortLabels: {
      'ai-automation': 'AI Automation',
      'business-analyst': 'Systems Analyst',
      'ai-pm': 'AI PM',
    },
    byRole: {
      'ai-automation': [
        {
          code: '01',
          domain: 'RAG & AGENTS',
          title: 'RAG Loops & Multi-Agent Graphs',
          detail:
            'Design Hybrid RAG with pgvector, agent orchestration in LangGraph, and strict output schemas via Pydantic AI.',
          tags: ['pgvector', 'LangGraph', 'Pydantic AI'],
        },
        {
          code: '02',
          domain: 'LLM QUALITY',
          title: 'Hallucination Guardrails & Evaluation',
          detail:
            'Configure two-stage AI-critic evaluation, Human-in-the-Loop sign-off checkpoints, and systematic error log audits.',
          tags: ['AI Critic', 'Human-in-the-Loop', 'Langfuse'],
        },
        {
          code: '03',
          domain: 'INTEGRATIONS',
          title: 'REST APIs, Webhooks, Telegram & n8n',
          detail:
            'Connect CRM pipelines, Telegram Bot API / MTProto (Pyrogram), external APIs, and 75+ node workflows in n8n.',
          tags: ['REST API', 'Pyrogram', 'n8n'],
        },
        {
          code: '04',
          domain: 'DATA & QUEUES',
          title: 'PostgreSQL, Access Control & Job Queues',
          detail:
            'Architect PostgreSQL and Supabase schemas (RLS/RBAC), write SQL migrations, and build retryable queues with event logs.',
          tags: ['PostgreSQL', 'RLS / RBAC', 'Job Queues'],
        },
        {
          code: '05',
          domain: 'AI-ASSISTED BUILD',
          title: 'Web Apps & Admin Consoles with Tests',
          detail:
            'Assemble working web UIs, workers, and Playwright bridges (Next.js, TypeScript, Python, Docker/VPS) with automated tests.',
          tags: ['Next.js', 'Python', 'Docker / VPS'],
        },
      ],
      'business-analyst': [
        {
          code: '01',
          domain: 'REQUIREMENTS',
          title: 'Discovery & Testable Specifications',
          detail:
            'Run stakeholder interviews and break down requests into User Stories, Use Cases, and verifiable acceptance criteria.',
          tags: ['Tech Specs', 'User Stories', 'Acceptance'],
        },
        {
          code: '02',
          domain: 'ARCHITECTURE',
          title: 'BPMN Workflows, API Contracts & DB',
          detail:
            'Model processes in BPMN 2.0, specify REST API / webhook contracts, and design normalized database structures.',
          tags: ['BPMN 2.0', 'API Contracts', 'DB Schemas'],
        },
        {
          code: '03',
          domain: 'AI GUARDRAILS',
          title: 'AI Boundaries & Human Handoff',
          detail:
            'Define upfront where LLMs strictly answer from RAG, how edge failures are caught, and when operators take over.',
          tags: ['RAG Scope', 'Fallbacks', 'Human Handoff'],
        },
        {
          code: '04',
          domain: 'PROCESS AUDIT',
          title: 'Workflow Audits & Automation Roadmaps',
          detail:
            'Identify manual operational bottlenecks, quantify expected time savings, and build phased rollout plans.',
          tags: ['Process Audit', 'Roadmap', 'KPI'],
        },
        {
          code: '05',
          domain: 'ACCEPTANCE & UAT',
          title: 'A/B Checks, Logs & UAT Sign-off',
          detail:
            'Validate hypotheses on live workflows, diagnose runtime failure logs, and run strict UAT before production handoff.',
          tags: ['A/B Checks', 'Log Audits', 'UAT'],
        },
      ],
      'ai-pm': [
        {
          code: '01',
          domain: 'ROI PRIORITIZATION',
          title: 'AI Pilot Scoping by OPEX / ROI',
          detail:
            'Lead initiatives from business-case estimation and risk decomposition through UAT acceptance and operations transfer.',
          tags: ['OPEX / ROI', 'Risk Mgmt', 'Delivery'],
        },
        {
          code: '02',
          domain: 'LEADERSHIP',
          title: 'Cross-Functional Teams of 10+ People',
          detail:
            'Align engineering, design, analytics, content, and business stakeholders under Scrum/Kanban with predictable cadence.',
          tags: ['10+ Team', 'Scrum / Kanban', 'Releases'],
        },
        {
          code: '03',
          domain: 'STAKEHOLDERS',
          title: 'Defending Solutions to Executives',
          detail:
            'Translate technical choices into unit economics and payback metrics (backed by enterprise B2B sales at SKB Kontur).',
          tags: ['B2B Demos', 'Executives', 'SKB Kontur'],
        },
        {
          code: '04',
          domain: 'RAPID MVP',
          title: 'Validating Hypotheses in 2–5 Days',
          detail:
            'Build functional AI prototypes quickly to prove demand and ROI prior to committing large engineering budgets.',
          tags: ['2–5d MVP', 'Hypotheses', 'Pilots'],
        },
        {
          code: '05',
          domain: 'GOVERNANCE & SLA',
          title: 'SOPs, SLAs & Quality Telemetry',
          detail:
            'Establish Human-in-the-Loop gates, token cost monitoring (Langfuse), acceptance checklists, and transparent reporting.',
          tags: ['SLA', 'HITL', 'Langfuse'],
        },
      ],
    },
  },
}

const ROLE_ORDER: StrengthRoleType[] = ['ai-automation', 'business-analyst', 'ai-pm']

interface StrengthsShowcaseProps {
  activeRole: StrengthRoleType
  onRoleChange: (role: StrengthRoleType) => void
  locale?: Locale
}

export function StrengthsShowcase({
  activeRole,
  onRoleChange,
  locale = 'ru',
}: StrengthsShowcaseProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const copy = STRENGTHS_COPY[locale]
  const theme = ROLE_THEMES[activeRole]
  const items = copy.byRole[activeRole]

  return (
    <>
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {copy.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              {copy.description}
            </p>
          </div>

          {/* Компактный синхронизированный переключатель ролей прямо в секции */}
          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="flex w-full flex-wrap items-center gap-1 self-start rounded-xl border border-white/10 bg-slate-900/75 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:shrink-0 sm:flex-nowrap sm:self-end"
          >
            {ROLE_ORDER.map((roleId) => {
              const active = activeRole === roleId
              const roleMeta = ROLE_THEMES[roleId]
              return (
                <button
                  key={roleId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onRoleChange(roleId)}
                  className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="strengths-role-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-lg border ${roleMeta.pillBg}`}
                    />
                  )}
                  <span className="relative z-10">{copy.shortLabels[roleId]}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeRole}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
        >
          {items.map((item, idx) => {
            const isPrimary = idx < 2
            const isHovered = hoveredIdx === idx
            const spanClass = isPrimary
              ? 'lg:col-span-3'
              : idx === 4
                ? 'sm:col-span-2 lg:col-span-2'
                : 'lg:col-span-2'

            return (
              <SpotlightCard
                key={item.code}
                spotlightColor={theme.spotlight}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/55 transition-colors duration-300 hover:border-white/20 hover:bg-slate-900/80 ${
                  isPrimary ? 'p-6' : 'p-5'
                } ${spanClass}`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="strength-top-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-gradient-to-r ${theme.topBarGradient}`}
                  />
                )}

                <div className="relative z-10 flex h-full flex-col">
                  {/* Верхняя строка: доменная метка и индекс */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dotClass}`} />
                      <span
                        className={`truncate font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${theme.domainText}`}
                      >
                        {item.domain}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-600 transition-colors group-hover:text-slate-300">
                      {item.code}
                    </span>
                  </div>

                  {/* Заголовок и описание */}
                  <h3
                    className={`mt-3 font-display font-bold leading-snug text-white ${
                      isPrimary ? 'text-base sm:text-[17px]' : 'text-base'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>

                  {/* Артефакты и инструменты */}
                  <div className="mt-auto pt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border border-white/[0.08] bg-slate-950/75 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition-colors group-hover:text-white ${theme.tagHover}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
