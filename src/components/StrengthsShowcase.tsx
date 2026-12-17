'use client'

import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, SpotlightCard } from '@/components/ui/MotionPrimitives'
import { ROLE_ORDER, type Locale, type RoleType } from '@/lib/site'

export type StrengthRoleType = RoleType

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
  'ai-builder': {
    spotlight: 'rgba(34, 211, 238, 0.14)',
    dotClass: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]',
    domainText: 'text-cyan-300/90',
    topBarGradient: 'from-cyan-400 via-sky-400 to-blue-400',
    pillBg: 'border-cyan-400/40 bg-cyan-400/15',
    tagHover: 'group-hover:border-cyan-400/25',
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
      'ai-automation': 'AI-интегратор',
      'ai-builder': 'Вайбкодер / AI-dev',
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
      'ai-builder': [
        {
          code: '01',
          domain: 'SPEC-DRIVEN AI',
          title: 'Инженерный контроль вместо генерации в чате',
          detail:
            'Работаю по подходу Spec-Driven (Antigravity, Codex): сначала проектирую схему БД, контракты API и граничные случаи, затем итеративно собираю модули, проверяю код и отлаживаю баги до релиза.',
          tags: ['Antigravity', 'Codex', 'Spec-Driven'],
        },
        {
          code: '02',
          domain: 'FULLSTACK MVP',
          title: 'Веб-приложения, SaaS и админки под ключ',
          detail:
            'Собираю интерфейсы и серверную логику на Next.js, React, TypeScript, Tailwind CSS и Node.js: мультиарендные платформы, админ-панели и интерактивные графы.',
          tags: ['Next.js / React', 'TypeScript', 'Tailwind CSS'],
        },
        {
          code: '03',
          domain: 'БД И АВТОТЕСТЫ',
          title: 'PostgreSQL, Supabase RLS, миграции и тесты',
          detail:
            'Проектирую реляционные схемы, изоляцию данных по клиентам (RLS/RBAC), векторный поиск pgvector, 50+ SQL-миграций и 60+ автотестов на критичную логику.',
          tags: ['PostgreSQL', 'Supabase RLS', '60+ автотестов'],
        },
        {
          code: '04',
          domain: 'ЗАЩИТА ОТ ГАЛЛЮЦИНАЦИЙ',
          title: 'Надежные AI-агенты и Hybrid RAG',
          detail:
            'Строю Hybrid RAG строго по базе знаний, двухэтапную проверку (ИИ-критик), агентов на LangGraph/Pydantic AI, очереди с ретраями и Human-in-the-Loop.',
          tags: ['Hybrid RAG', 'LangGraph', 'ИИ-критик'],
        },
        {
          code: '05',
          domain: 'ПРОДУКТ И РЕЛИЗ',
          title: 'От идеи до Docker/VPS с продуктовым опытом',
          detail:
            'Упаковываю сервисы в Docker на VPS с наблюдаемостью Langfuse. Опыт запуска 3 B2C-продуктов на 100 000+ пользователей (10 000+ платящих) и 2 года B2B-продаж в СКБ Контур.',
          tags: ['Docker / VPS', '100K+ польз.', 'СКБ Контур'],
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
      'ai-automation': 'AI Integrator',
      'ai-builder': 'AI Product Builder',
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
      'ai-builder': [
        {
          code: '01',
          domain: 'SPEC-DRIVEN AI',
          title: 'Engineering Quality Beyond Chat Codegen',
          detail:
            'Spec-Driven AI workflow (Antigravity, Codex): I design DB schemas, API contracts, and edge cases first, then iteratively build modules, review code, and debug through release.',
          tags: ['Antigravity', 'Codex', 'Spec-Driven'],
        },
        {
          code: '02',
          domain: 'FULLSTACK MVP',
          title: 'Web Apps, SaaS & Admin Consoles End-to-End',
          detail:
            'Build frontends and backend logic with Next.js, React, TypeScript, Tailwind CSS, and Node.js: multi-tenant platforms, operations dashboards, and interactive graphs.',
          tags: ['Next.js / React', 'TypeScript', 'Tailwind CSS'],
        },
        {
          code: '03',
          domain: 'DATA & AUTOTESTS',
          title: 'PostgreSQL, Supabase RLS, Migrations & Tests',
          detail:
            'Architect relational schemas, tenant isolation (RLS/RBAC), pgvector search, 50+ SQL migrations, and 60+ automated tests guarding critical logic.',
          tags: ['PostgreSQL', 'Supabase RLS', '60+ Autotests'],
        },
        {
          code: '04',
          domain: 'HALLUCINATION GUARDRAILS',
          title: 'Reliable AI Agents & Hybrid RAG',
          detail:
            'Build knowledge-grounded Hybrid RAG, two-stage AI-critic verification, LangGraph/Pydantic AI pipelines, retryable queues, and Human-in-the-Loop gates.',
          tags: ['Hybrid RAG', 'LangGraph', 'AI Critic'],
        },
        {
          code: '05',
          domain: 'PRODUCT & RELEASE',
          title: 'Idea to Docker/VPS Backed by Product Track',
          detail:
            'Ship containerized services on VPS with Langfuse telemetry. Backed by 3 B2C product launches (100,000+ users, 10,000+ paying) and 2 years of B2B software sales at SKB Kontur.',
          tags: ['Docker / VPS', '100K+ Users', 'SKB Kontur'],
        },
      ],
    },
  },
}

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
  const tabRefs = useRef<Partial<Record<StrengthRoleType, HTMLButtonElement | null>>>({})
  const copy = STRENGTHS_COPY[locale]
  const theme = ROLE_THEMES[activeRole]
  const items = copy.byRole[activeRole]

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
      let nextIdx: number | null = null
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIdx = (currentIdx + 1) % ROLE_ORDER.length
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIdx = (currentIdx - 1 + ROLE_ORDER.length) % ROLE_ORDER.length
      } else if (event.key === 'Home') {
        nextIdx = 0
      } else if (event.key === 'End') {
        nextIdx = ROLE_ORDER.length - 1
      }

      if (nextIdx === null) return
      event.preventDefault()
      const nextRole = ROLE_ORDER[nextIdx]
      onRoleChange(nextRole)
      tabRefs.current[nextRole]?.focus()
    },
    [onRoleChange]
  )

  return (
    <>
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
              {copy.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
              {copy.description}
            </p>
          </div>

          {/* Компактный синхронизированный переключатель ролей прямо в секции */}
          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="grid w-full grid-cols-2 items-center gap-1 self-start rounded-xl border border-white/10 bg-slate-900/75 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:shrink-0 sm:self-end"
          >
            {ROLE_ORDER.map((roleId, idx) => {
              const active = activeRole === roleId
              const roleMeta = ROLE_THEMES[roleId]
              return (
                <button
                  key={roleId}
                  ref={(el) => {
                    tabRefs.current[roleId] = el
                  }}
                  id={`strengths-role-tab-${roleId}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="strengths-role-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onRoleChange(roleId)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`relative rounded-lg px-2.5 py-2 text-center text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:py-1.5 ${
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

      <div
        id="strengths-role-panel"
        role="tabpanel"
        aria-labelledby={`strengths-role-tab-${activeRole}`}
      >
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
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/80 transition-colors duration-300 hover:border-white/20 hover:bg-slate-900/90 ${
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
                        className={`truncate text-[11px] font-semibold uppercase tracking-[0.08em] ${theme.domainText}`}
                      >
                        {item.domain}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500 transition-colors group-hover:text-slate-300">
                      {item.code}
                    </span>
                  </div>

                  {/* Заголовок и описание */}
                  <h3
                    className={`mt-3 font-display font-semibold leading-snug text-slate-50 ${
                      isPrimary ? 'text-base sm:text-[17px]' : 'text-base'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{item.detail}</p>

                  {/* Артефакты и инструменты */}
                  <div className="mt-auto pt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border border-white/[0.08] bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors group-hover:text-white ${theme.tagHover}`}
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
      </div>
    </>
  )
}
