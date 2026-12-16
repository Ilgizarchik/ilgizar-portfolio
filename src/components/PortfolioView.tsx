'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  GraduationCap,
  HeartHandshake,
  Layers,
  Layers3,
  Mail,
  MapPin,
  MessageCircleMore,
  Play,
  Search,
  Settings,
  Target,
  Terminal,
  Users,
  Workflow,
} from 'lucide-react'
import { CookieConsentMetrika } from '@/components/CookieConsentMetrika'
import { LegalModal } from '@/components/LegalModal'
import { StrengthsShowcase } from '@/components/StrengthsShowcase'
import { TeamValueMatrix } from '@/components/TeamValueMatrix'
import { CaseBentoCard } from '@/components/cases/CaseBentoCard'
import { CaseDetailsDrawer } from '@/components/cases/CaseDetailsDrawer'
import { ConstellationCanvas } from '@/components/ui/ConstellationCanvas'
import {
  AnimatedMetric,
  Reveal,
  ScrollProgressBar,
  ScrollTimelineTrack,
  SpotlightCard,
} from '@/components/ui/MotionPrimitives'
import { CASES_DATA, type CaseStudy } from '@/data/cases'
import { CONTACT_EMAIL, TELEGRAM_HANDLE, TELEGRAM_URL } from '@/lib/site'

const hhResumeUrl = 'https://naberezhnye.hh.ru/resume/03e2bc9aff10a0da690039ed1f484f346d6844'
const resumeDownloadUrl = '/files/resume-ilgizar-mukhamadiev.pdf'

type RoleType = 'ai-automation' | 'business-analyst' | 'ai-pm'

const ROLE_CONSTELLATION_COLORS: Record<
  RoleType,
  { primary: readonly [number, number, number]; accent: readonly [number, number, number] }
> = {
  'ai-automation': { primary: [56, 189, 248], accent: [251, 191, 36] },
  'business-analyst': { primary: [34, 211, 238], accent: [129, 140, 248] },
  'ai-pm': { primary: [52, 211, 153], accent: [56, 189, 248] },
}

const TOC_SECTIONS = [
  { id: 'hero-intro', code: '01', label: 'Позиционирование' },
  { id: 'strengths', code: '02', label: 'Сильные стороны' },
  { id: 'cases', code: '03', label: 'Кейсы и эффект ИИ' },
  { id: 'experience', code: '04', label: 'Опыт и управление' },
  { id: 'comparison', code: '05', label: 'Ценность для команды' },
  { id: 'process', code: '06', label: 'Как я работаю' },
  { id: 'tech-stack', code: '07', label: 'Стек технологий' },
] as const

const HERO_TELEMETRY = [
  {
    value: 'До 90%',
    label: 'экономия ручного времени',
    hint: 'коммерческая AI-платформа',
    accent: 'from-amber-400 to-orange-400',
  },
  {
    value: '6+ лет',
    label: 'управление командами',
    hint: 'до 10+ чел. в IT и операциях',
    accent: 'from-cyan-400 to-sky-400',
  },
  {
    value: '10+',
    label: 'API и CMS в контуре',
    hint: 'MTProto, VK, Дзен, OpenCart',
    accent: 'from-emerald-400 to-teal-300',
  },
  {
    value: '60+',
    label: 'автотестов и 50+ миграций',
    hint: 'контролируемые релизы',
    accent: 'from-violet-400 to-fuchsia-400',
  },
] as const

const CASES_BY_ID: Record<string, CaseStudy> = Object.fromEntries(
  CASES_DATA.map((item) => [item.id, item])
)

const ALL_CASE_IDS = CASES_DATA.map((c) => c.id)

const CASE_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>
    colorClass: string
    spotlightColor: string
  }
> = {
  ainews: {
    icon: Terminal,
    colorClass: 'text-amber-300 bg-slate-950/85 border-amber-400/35',
    spotlightColor: 'rgba(245, 158, 11, 0.16)',
  },
  medbot: {
    icon: Cpu,
    colorClass: 'text-cyan-300 bg-slate-950/85 border-cyan-400/35',
    spotlightColor: 'rgba(34, 211, 238, 0.15)',
  },
  'sales-agent': {
    icon: Bot,
    colorClass: 'text-violet-300 bg-slate-950/85 border-violet-400/35',
    spotlightColor: 'rgba(167, 139, 250, 0.15)',
  },
  'saas-hub': {
    icon: Layers3,
    colorClass: 'text-emerald-300 bg-slate-950/85 border-emerald-400/35',
    spotlightColor: 'rgba(52, 211, 153, 0.15)',
  },
  'urfirma-ai': {
    icon: Workflow,
    colorClass: 'text-amber-200 bg-slate-950/85 border-amber-300/35',
    spotlightColor: 'rgba(251, 191, 36, 0.15)',
  },
  drevo: {
    icon: Layers,
    colorClass: 'text-teal-300 bg-slate-950/85 border-teal-400/35',
    spotlightColor: 'rgba(45, 212, 191, 0.15)',
  },
}

const EXPERIENCE_TIMELINE = [
  {
    period: 'Окт 2025 - н.в.',
    duration: 'Текущий фокус',
    role: 'AI-интегратор / AI Automation Engineer',
    org: 'Коммерческие AI-проекты и автоматизация (ГПХ / NDA)',
    summary:
      'Разбираю бизнес-процессы, пишу ТЗ, проектирую архитектуру БД, RAG и мультиагентные сценарии. Собрал и поставил по ТЗ коммерческую AI-платформу (AI News Control Center) в формате AI-assisted engineering: Docker/VPS, 50+ SQL-миграций и 60+ автотестов.',
    highlights: ['Коммерческая поставка по ТЗ', 'Hybrid RAG + RLS/RBAC', '10+ интеграций API/CMS'],
  },
  {
    period: 'Янв 2022 - Окт 2025',
    duration: '3 года 10 мес.',
    role: 'Операционный руководитель / Проектный аналитик',
    org: 'Digital и аналитические веб-проекты',
    summary:
      'Управлял мини-офисом до 6 человек: выстроил регламенты, учет показателей, проверку гипотез и риск-менеджмент. Автоматизировал отчетность, обработку заявок и уведомления через таблицы, Telegram-ботов и Senler/VK.',
    highlights: ['Команда до 6 чел.', 'Регламенты и KPI', 'Автоматизация отчетности'],
  },
  {
    period: 'Авг 2019 - Янв 2022',
    duration: '2 года 6 мес.',
    role: 'Руководитель IT-проекта / Project Manager',
    org: 'WWMobile Agency (B2C digital-продукты)',
    summary:
      'Координировал команды до 10+ человек (разработка, дизайн, SEO, контент, закупка трафика), писал ТЗ, принимал релизы и вел продуктовую аналитику. Запустил 3 digital-продукта и автоматизировал часть командной рутины.',
    highlights: ['Команда до 10+ чел.', '100 000+ пользователей', '+40% к эффективности команды'],
  },
  {
    period: 'Янв 2017 - Янв 2019',
    duration: '2 года 1 мес.',
    role: 'Менеджер по продажам B2B IT-сервисов',
    org: 'СКБ Контур',
    summary:
      'Продавал корпоративное ПО (бухгалтерия, ЭДО, информационная безопасность), проводил интервью и живые демо, защищал решения перед бухгалтерами, юристами, службами ИБ и руководителями.',
    highlights: ['B2B-переговоры и демо', 'Корпоративное ПО и ЭДО', '+30-40% к плану продаж'],
  },
] as const

const ROLE_CONTENT: Record<
  RoleType,
  {
    title: string
    description: string
    badge: string
    accentHex: string
    accentPill: string
    casesOrder: string[]
  }
> = {
  'ai-automation': {
    title: 'AI Automation & Integration Engineer',
    description:
      'Проектирую и внедряю AI-платформы, мультиагентные сценарии, RAG-контуры, CRM-автоматизации и API-интеграции. Работаю в формате AI-assisted engineering: разбираю процесс, пишу ТЗ и схему БД, собираю сервис, покрываю критичные сценарии автотестами и довожу проект до стабильной работы.',
    badge: 'AI-интеграция и Автоматизация',
    accentHex: '#f59e0b',
    accentPill: 'bg-amber-400/15 border-amber-400/40 text-amber-300',
    casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
  },
  'business-analyst': {
    title: 'Системный / Бизнес-аналитик (AI & Automation)',
    description:
      'Перевожу запросы бизнеса в проверяемые спецификации, схемы процессов и контракты данных. Декомпозирую AI-сценарии, проектирую REST API и модели БД, продумываю обработку сбоев, передачу на оператора и провожу UAT-приемку.',
    badge: 'Системный и Бизнес-анализ',
    accentHex: '#22d3ee',
    accentPill: 'bg-cyan-400/15 border-cyan-400/40 text-cyan-300',
    casesOrder: ['ainews', 'saas-hub', 'urfirma-ai', 'medbot', 'drevo'],
  },
  'ai-pm': {
    title: 'AI Project / Product Manager (внедрение AI)',
    description:
      'Веду внедрение AI-инструментов и автоматизаций от оценки эффекта (OPEX/ROI) и ТЗ до приемки в работу. За плечами 6+ лет управления IT- и операционными командами до 10+ человек, B2B-переговоры в СКБ Контур и сборка рабочих AI-пилотов.',
    badge: 'AI PM и Внедрение',
    accentHex: '#34d399',
    accentPill: 'bg-emerald-400/15 border-emerald-400/40 text-emerald-300',
    casesOrder: ['ainews', 'saas-hub', 'medbot', 'sales-agent', 'urfirma-ai'],
  },
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Разбор процесса и постановка ТЗ',
    text: 'Раскладываю задачу до конкретных сценариев и acceptance criteria. Фиксирую схемы процессов, контракты API, структуру БД и правила передачи на оператора.',
    icon: MessageCircleMore,
  },
  {
    step: '02',
    title: 'Архитектура и AI-assisted сборка',
    text: 'Собираю рабочую кодовую базу (Python, Next.js, TypeScript, SQL-миграции) в связке с ИИ-инструментами. Лично контролирую архитектуру, изоляцию данных (RLS/RBAC) и логику.',
    icon: Code2,
  },
  {
    step: '03',
    title: 'Интеграции API, вебхуки и очереди',
    text: 'Связываю интерфейсы, CRM, PostgreSQL/Supabase, Telegram и внешние сервисы через REST API, вебхуки, очереди задач с ретраями и сценарии n8n.',
    icon: Layers,
  },
  {
    step: '04',
    title: 'Валидация LLM, автотесты и приемка',
    text: 'Проверяю галлюцинации и пограничные кейсы, настраиваю двухэтапную проверку (ИИ-критик), автотесты и UAT-приемку на реальных данных до запуска.',
    icon: Play,
  },
  {
    step: '05',
    title: 'Поставка в контур и наблюдаемость',
    text: 'Упаковываю сервисы в Docker на VPS, подключаю журналы задач, логирование ошибок и телеметрию стоимости и качества ответов (Langfuse).',
    icon: HeartHandshake,
  },
] as const

// Строго Tier A + Tier B, без Tier C
const TECH_CATEGORIES = [
  {
    title: 'Анализ, Архитектура и PM',
    tier: 'Core · Tier A',
    icon: Users,
    colorClass: 'text-amber-300 bg-amber-500/10 border-amber-400/25',
    spotlightColor: 'rgba(245, 158, 11, 0.12)',
    items: [
      'ТЗ / User Stories',
      'BPMN 2.0',
      'RAG-контуры',
      'Human-in-the-Loop',
      'UAT / Приемка',
      'Scrum / Kanban',
    ],
  },
  {
    title: 'AI и Оркестрация',
    tier: 'Core + AI-assisted',
    icon: Brain,
    colorClass: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25',
    spotlightColor: 'rgba(34, 211, 238, 0.12)',
    items: [
      'LLM API / OpenRouter',
      'LangGraph',
      'Pydantic AI',
      'Prompt Engineering',
      'pgvector',
      'Langfuse',
    ],
  },
  {
    title: 'Интеграции и Автоматизация',
    tier: 'Core + AI-assisted',
    icon: Settings,
    colorClass: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25',
    spotlightColor: 'rgba(52, 211, 153, 0.12)',
    items: [
      'Python 3.11 / 3.13',
      'Playwright',
      'Pyrogram MTProto',
      'n8n',
      'Telegram Bot API',
      'REST API / Webhooks',
    ],
  },
  {
    title: 'Веб, БД и Инфраструктура',
    tier: 'AI-assisted · Tier B',
    icon: Database,
    colorClass: 'text-violet-300 bg-violet-500/10 border-violet-400/25',
    spotlightColor: 'rgba(167, 139, 250, 0.12)',
    items: [
      'PostgreSQL',
      'Supabase + RLS',
      'SQLite',
      'Next.js / React',
      'TypeScript',
      'Docker / VPS',
    ],
  },
] as const

export function PortfolioView() {
  const [activeRole, setActiveRole] = useState<RoleType>('ai-automation')
  const [showAllCases, setShowAllCases] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero-intro')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<'policy' | 'cookie' | null>(null)
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false)
  const experienceListRef = useRef<HTMLDivElement>(null)
  const [experienceActiveIdx, setExperienceActiveIdx] = useState(0)
  const processListRef = useRef<HTMLDivElement>(null)
  const [processActiveIdx, setProcessActiveIdx] = useState(0)

  const handleCloseDrawer = useCallback(() => {
    setSelectedCaseId(null)
  }, [])

  const handleCloseLegalModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  const currentContent = ROLE_CONTENT[activeRole]
  const constellationColors = ROLE_CONSTELLATION_COLORS[activeRole]
  const selectedCaseObj = selectedCaseId ? CASES_BY_ID[selectedCaseId] || null : null

  const displayedCaseIds = showAllCases
    ? [
        ...currentContent.casesOrder,
        ...ALL_CASE_IDS.filter((id) => !currentContent.casesOrder.includes(id)),
      ]
    : currentContent.casesOrder

  // Точный scroll-spy с учетом шапки, #hash и низа страницы
  useEffect(() => {
    const updateActiveSection = () => {
      if (window.scrollY < 80) {
        setActiveId(TOC_SECTIONS[0].id)
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActiveId(TOC_SECTIONS[TOC_SECTIONS.length - 1].id)
        return
      }

      const activationLine = Math.min(Math.max(window.innerHeight * 0.3, 150), 260)
      let currentActiveId: string = TOC_SECTIONS[0].id

      for (const section of TOC_SECTIONS) {
        const el = document.getElementById(section.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= activationLine) {
          currentActiveId = section.id
        }
      }

      setActiveId(currentActiveId)
    }

    const handleHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '')
      if (hashId && TOC_SECTIONS.some((s) => s.id === hashId)) {
        setActiveId(hashId)
      }
      window.requestAnimationFrame(updateActiveSection)
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection, { passive: true })
    window.addEventListener('hashchange', handleHashChange)

    handleHashChange()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [activeRole, showAllCases])

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative isolate min-h-screen text-slate-200">
        <ScrollProgressBar />

        {/* Линейная инженерная сетка, интерактивная сеть созвездий и фоновые световые акценты */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-tech-grid opacity-30"
            style={{
              maskImage: 'radial-gradient(ellipse 85% 55% at 50% 0%, #000 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 55% at 50% 0%, #000 35%, transparent 100%)',
            }}
          />
          <ConstellationCanvas
            primaryRgb={constellationColors.primary}
            accentRgb={constellationColors.accent}
          />
          <div
            className="absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[140px] opacity-15 transition-colors duration-700"
            style={{ backgroundColor: currentContent.accentHex }}
          />
          <div className="absolute top-[45%] left-[4%] h-[360px] w-[360px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
          <div className="absolute bottom-[10%] right-[6%] h-[360px] w-[360px] rounded-full bg-emerald-500/[0.05] blur-[140px]" />
        </div>

        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#030712]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
            <a
              href="#hero-intro"
              className="inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition hover:opacity-90"
            >
              <img
                src="/brand-logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-lg border border-amber-400/30 object-cover shadow-[0_0_16px_rgba(245,158,11,0.2)]"
              />
              <span className="truncate font-display">Илгизар Мухамадиев</span>
            </a>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Открыт к предложениям
              </span>

              <a
                href={resumeDownloadUrl}
                download
                aria-label="Скачать резюме PDF"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Резюме PDF</span>
              </a>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.22)] transition hover:bg-amber-300"
              >
                <MessageCircleMore className="h-3.5 w-3.5 shrink-0" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start gap-0 lg:gap-12">
          {/* Desktop Sticky TOC */}
          <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block pl-8">
            <nav aria-label="Содержание страницы" className="space-y-1 pt-10">
              <p className="mb-3 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                Навигация
              </p>
              {TOC_SECTIONS.map((s) => {
                const isActive = activeId === s.id
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveId(s.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="toc-active-indicator"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg border border-amber-400/30 bg-amber-400/10"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-[10px] ${
                        isActive ? 'text-amber-300' : 'text-slate-600'
                      }`}
                    >
                      {s.code}
                    </span>
                    <span className="relative z-10 truncate">{s.label}</span>
                  </a>
                )
              })}

              {/* Быстрая карточка локации и статуса под оглавлением */}
              <div className="mt-6 rounded-xl border border-white/[0.07] bg-slate-900/40 p-3.5 text-[11px] leading-relaxed text-slate-400">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Формат</div>
                <div className="mt-1 font-medium text-slate-200">Удаленно (МСК) · Наб. Челны</div>
                <div className="mt-0.5 text-slate-400">Полная занятость · ГПХ</div>
              </div>
            </nav>
          </aside>

          {/* Content Area */}
          <main className="min-w-0 flex-1 px-4 pb-24 sm:px-6 lg:px-0 lg:pr-8">
            {/* 01. HERO SECTION */}
            <section id="hero-intro" className="scroll-mt-20 border-b border-white/[0.08] pt-8 pb-12 sm:pt-12 sm:pb-14">
              <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr]">
                <div>
                  <div>
                    <div className="inline-flex max-w-full items-start gap-2 rounded-2xl border border-white/10 bg-slate-900/75 px-3.5 py-2 text-xs text-slate-300 backdrop-blur-md sm:items-center sm:rounded-full sm:py-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400 sm:mt-0" />
                      <span className="leading-snug">Удаленно (РФ, МСК) · Набережные Челны · Штат / ГПХ</span>
                    </div>

                    <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                      Илгизар Мухамадиев
                    </h1>

                    <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-amber-300 sm:text-[13px]">
                      AI Automation &amp; Integration · Системный анализ · AI PM
                    </p>
                  </div>

                  {/* Интерактивный Role Switcher с плавным layoutId-переключением */}
                  <div className="mt-7">
                    <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Выберите роль, чтобы перестроить акценты и кейсы:
                    </p>
                    <div
                      role="tablist"
                      aria-label="Целевые роли кандидата"
                      className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-slate-900/75 p-1.5 backdrop-blur-md md:flex-row"
                    >
                      {[
                        { id: 'ai-automation', label: 'AI Automation', icon: Bot },
                        { id: 'business-analyst', label: 'Business Analyst', icon: Search },
                        { id: 'ai-pm', label: 'AI PM / Внедрение', icon: Target },
                      ].map((tab) => {
                        const Icon = tab.icon
                        const active = activeRole === tab.id
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveRole(tab.id as RoleType)}
                            className={`relative flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer sm:py-3 ${
                              active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="active-role-pill"
                                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                className="absolute inset-0 rounded-xl shadow-lg"
                                style={{
                                  background:
                                    activeRole === 'ai-automation'
                                      ? 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)'
                                      : activeRole === 'business-analyst'
                                        ? 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)'
                                        : 'linear-gradient(135deg, #34d399 0%, #14b8a6 100%)',
                                }}
                              />
                            )}
                            <Icon
                              className={`relative z-10 h-4 w-4 shrink-0 ${
                                active ? 'text-slate-950' : 'text-slate-400'
                              }`}
                            />
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Фотография в Linear-рамке */}
                <div className="flex justify-center lg:justify-end">
                  <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 p-2.5 linear-specular">
                    <div
                      className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl opacity-25 blur-[42px] transition-colors duration-700"
                      style={{ backgroundColor: currentContent.accentHex }}
                    />
                    <div className="relative h-[240px] w-[200px] overflow-hidden rounded-2xl border border-white/10 sm:h-[300px] sm:w-[248px]">
                      <img
                        src="/ilgizar-portfolio-photo.webp"
                        alt="Илгизар Мухамадиев"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/15" />
                      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/75 px-3 py-1.5 backdrop-blur-md">
                        <span className="font-mono text-[10px] font-semibold text-slate-200">
                          AI-assisted · B2B
                        </span>
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Динамическая карточка роли */}
              <SpotlightCard
                spotlightColor={`${currentContent.accentHex}24`}
                className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/55 p-6 sm:p-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRole}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="relative z-10"
                  >
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${currentContent.accentPill}`}
                    >
                      {currentContent.badge}
                    </span>

                    <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-[26px]">
                      {currentContent.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {currentContent.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Основные действия */}
                <div className="relative z-10 mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={hhResumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-xs font-extrabold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.22)] transition duration-300 hover:bg-amber-300 sm:text-sm"
                  >
                    <Briefcase className="h-4 w-4" />
                    Посмотреть резюме на HH.ru
                    <ArrowUpRight className="h-4 w-4 opacity-75" />
                  </a>
                  <a
                    href={resumeDownloadUrl}
                    download
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 text-xs font-bold text-slate-100 transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.09] sm:text-sm"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    Скачать резюме (.pdf)
                  </a>
                  <a
                    href="#cases"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-5 text-xs font-semibold text-slate-300 transition hover:border-white/20 hover:text-white sm:text-sm"
                  >
                    Смотреть кейсы
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>

              {/* Лента ключевых цифр (Telemetry Strip) */}
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {HERO_TELEMETRY.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/[0.08] bg-slate-900/45 p-4 linear-specular"
                  >
                    <div
                      className={`font-mono text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${item.accent}`}
                    >
                      <AnimatedMetric value={item.value} />
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-200 leading-snug">
                      {item.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 leading-snug">
                      {item.hint}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02. STRENGTHS SECTION */}
            <section id="strengths" className="scroll-mt-20 py-14 md:py-18">
              <StrengthsShowcase activeRole={activeRole} onRoleChange={setActiveRole} />
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 03. CASES BENTO GRID SECTION */}
            <section id="cases" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-400">
                      03 · Кейсы и эффект ИИ
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      Проекты в фокусе
                    </h2>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                      Откройте любую карточку: внутри есть интерактивное сравнение «До и После внедрения ИИ»,
                      схема контура и ключевые инженерные решения.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllCases((prev) => !prev)}
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/12 bg-slate-900/75 px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300 cursor-pointer sm:self-end"
                  >
                    {showAllCases ? 'Показать фокус под роль (5)' : 'Показать все кейсы (6)'}
                  </button>
                </div>
              </Reveal>

              <LayoutGroup>
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {displayedCaseIds.map((caseId, idx) => {
                    const project = CASES_BY_ID[caseId]
                    const visual = CASE_VISUALS[caseId]
                    if (!project || !visual) return null

                    // Флагман всегда на 2 колонки; при показе всех 6 кейсов последний (drevo) тоже растягиваем на 2 колонки, чтобы сетка была ровной
                    const isFeatured =
                      Boolean(project.isFlagship) ||
                      (showAllCases && idx === displayedCaseIds.length - 1 && displayedCaseIds.length % 2 === 0)

                    return (
                      <CaseBentoCard
                        key={caseId}
                        project={project}
                        icon={visual.icon}
                        iconColorClass={visual.colorClass}
                        spotlightColor={visual.spotlightColor}
                        onOpen={setSelectedCaseId}
                        featured={isFeatured}
                      />
                    )
                  })}
                </div>
              </LayoutGroup>

              <div className="mt-6 rounded-xl border border-white/[0.08] bg-slate-900/40 px-4 py-3.5 text-sm leading-relaxed text-slate-400">
                Исходный код, архитектурные схемы и дашборды сохранены. На собеседовании разберу структуру БД,
                очереди и код или подниму релевантный прототип на демо-стенде к созвону.
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 04. EXPERIENCE TIMELINE SECTION */}
            <section id="experience" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400">
                  04 · Карьера
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Опыт работы и управление командами
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  6+ лет управления IT- и операционными командами, 2 года B2B-продаж и внедрений в СКБ Контур и
                  коммерческая поставка AI-систем под ключ.
                </p>
              </Reveal>

              <div ref={experienceListRef} className="relative mt-8 space-y-4">
                <ScrollTimelineTrack
                  containerRef={experienceListRef}
                  gradientClass="from-amber-400 via-amber-300/90 to-cyan-400"
                  onActiveIndexChange={setExperienceActiveIdx}
                />

                {EXPERIENCE_TIMELINE.map((item, idx) => {
                  const isReached = idx <= experienceActiveIdx
                  const isCurrent = idx === experienceActiveIdx
                  return (
                    <div key={item.period} className="relative z-10 flex gap-5">
                      <div className="hidden pt-5 sm:block">
                        <span
                          data-timeline-node="true"
                          className={`relative z-10 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border bg-[#030712] font-mono text-xs font-bold transition-all duration-300 ${
                            isCurrent
                              ? 'border-amber-400/80 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-105'
                              : isReached
                                ? 'border-amber-400/50 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                                : 'border-white/15 text-slate-400'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                              isCurrent
                                ? 'bg-amber-400/20 opacity-100'
                                : isReached
                                  ? 'bg-amber-400/10 opacity-100'
                                  : 'opacity-0'
                            }`}
                          />
                          <span className="relative z-10">0{idx + 1}</span>
                        </span>
                      </div>

                      <Reveal delay={idx * 45} className="flex-1 min-w-0">
                        <div
                          className={`rounded-2xl border p-5 transition-colors duration-300 sm:p-6 linear-specular ${
                            isCurrent
                              ? 'border-amber-400/25 bg-slate-900/65'
                              : 'border-white/[0.08] bg-slate-900/45 hover:border-white/18 hover:bg-slate-900/70'
                          }`}
                        >
                          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                            <div>
                              <h3 className="font-display text-base font-bold text-white sm:text-lg">
                                {item.role}
                              </h3>
                              <p className="mt-0.5 text-sm font-semibold text-amber-300/95">{item.org}</p>
                            </div>
                            <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                              <span className="rounded-md border border-white/10 bg-slate-950/80 px-2.5 py-1 text-slate-200">
                                {item.period}
                              </span>
                              <span className="text-slate-500">{item.duration}</span>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-lg border border-white/[0.08] bg-slate-950/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  )
                })}
              </div>

              <Reveal delay={120}>
                <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-slate-900/45 px-5 py-4 text-sm leading-relaxed text-slate-300">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <span>
                    <strong className="text-white">Образование:</strong> среднее специальное (СПО КГАМТ, 2013),
                    специальность «Программное обеспечение вычислительной техники и автоматизированных систем».{' '}
                    <strong className="text-white">Английский:</strong> A1 (чтение техдокументации и работа с
                    промптами через ИИ-инструменты).
                  </span>
                </div>
              </Reveal>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 05. TEAM VALUE SECTION */}
            <section id="comparison" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                  05 · Формат взаимодействия
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Ценность AI-assisted Engineering для команды
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  Не противопоставляю себя классической разработке, а закрываю разрыв между бизнесом, аналитикой
                  и AI-интеграциями. Беру на себя прототипы, связки API и проверку гипотез, оставляя команде
                  чистую схему БД, миграции и тесты.
                </p>
              </Reveal>

              <Reveal delay={60}>
                <TeamValueMatrix />
              </Reveal>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 06. PROCESS SECTION */}
            <section id="process" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400">
                  06 · Методология
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Как я веду задачу от идеи до запуска
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  Последовательный инженерный цикл: от формализации ТЗ и контрактов данных до автотестов и
                  контролируемого релиза.
                </p>
              </Reveal>

              <div ref={processListRef} className="relative mt-8">
                <ScrollTimelineTrack
                  containerRef={processListRef}
                  gradientClass="from-amber-400 via-cyan-400 to-emerald-400"
                  onActiveIndexChange={setProcessActiveIdx}
                />

                <div className="relative z-10 space-y-4">
                  {PROCESS_STEPS.map((step, idx) => {
                    const StepIcon = step.icon
                    const isReached = idx <= processActiveIdx
                    const isCurrent = idx === processActiveIdx
                    return (
                      <div key={step.step} className="group flex gap-4 sm:gap-5">
                        <div
                          data-timeline-node="true"
                          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-[#030712] font-mono text-xs font-bold transition-all duration-300 sm:mt-5 ${
                            isCurrent
                              ? 'border-cyan-400/80 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-105'
                              : isReached
                                ? 'border-amber-400/50 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                                : 'border-white/15 text-slate-300 group-hover:border-amber-400/50 group-hover:text-amber-300'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                              isCurrent
                                ? 'bg-cyan-400/15 opacity-100'
                                : isReached
                                  ? 'bg-amber-400/10 opacity-100'
                                  : 'bg-amber-400/10 opacity-0 group-hover:opacity-100'
                            }`}
                          />
                          <span className="relative z-10">{step.step}</span>
                        </div>

                        <Reveal delay={idx * 40} className="flex-1 min-w-0">
                          <div
                            className={`rounded-2xl border p-5 transition-colors duration-300 sm:p-6 linear-specular ${
                              isCurrent
                                ? 'border-cyan-400/25 bg-slate-900/65'
                                : 'border-white/[0.08] bg-slate-900/45 hover:border-white/18 hover:bg-slate-900/70'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <StepIcon className="h-4.5 w-4.5 shrink-0 text-amber-400" />
                              <h3 className="font-display text-base font-bold text-white">
                                {step.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
                          </div>
                        </Reveal>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 07. TECH STACK SECTION */}
            <section id="tech-stack" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                  07 · Технологии
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Рабочий стек технологий
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  Честная матрица: базовые инженерные и аналитические компетенции плюс стек для AI-assisted
                  сборки рабочих сервисов.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {TECH_CATEGORIES.map((cat, idx) => {
                  const CatIcon = cat.icon
                  return (
                    <Reveal key={cat.title} delay={idx * 40}>
                      <SpotlightCard
                        spotlightColor={cat.spotlightColor}
                        className="h-full rounded-2xl border border-white/[0.08] bg-slate-900/50 p-5 transition-colors duration-300 hover:border-white/18 sm:p-6"
                      >
                        <div className="relative z-10">
                          <div className="mb-4 flex items-start justify-between gap-2.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${cat.colorClass}`}
                              >
                                <CatIcon className="h-4.5 w-4.5" />
                              </div>
                              <h3 className="font-display text-base font-bold leading-snug text-white">
                                {cat.title}
                              </h3>
                            </div>
                            <span className="mt-1 shrink-0 whitespace-nowrap rounded-md border border-white/10 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                              {cat.tier}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {cat.items.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-white/[0.08] bg-slate-950/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/35 hover:text-white"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  )
                })}
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* FINAL CTA */}
            <section className="pt-14">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-slate-900 via-[#070d1f] to-[#030712] p-7 shadow-2xl sm:p-11 linear-specular">
                  <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
                  <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-amber-500/15 blur-[90px]" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-cyan-500/12 blur-[90px]" />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Готов к созвону и разбору задач
                    </span>

                    <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                      Обсудим ваши процессы и роль в команде
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      Напишите в Telegram или на почту. Разберем архитектуру коммерческих кейсов, обсудим ваши
                      сценарии, а при необходимости я подниму рабочее демо на стенде к созвону.
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={TELEGRAM_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-400 px-6 py-4 text-sm font-extrabold text-slate-950 shadow-[0_0_26px_rgba(251,191,36,0.28)] transition duration-300 hover:bg-amber-300"
                      >
                        <MessageCircleMore className="h-4.5 w-4.5" />
                        Написать в Telegram: {TELEGRAM_HANDLE}
                      </a>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-bold text-slate-100 transition duration-300 hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-cyan-200"
                      >
                        <Mail className="h-4.5 w-4.5 text-cyan-400" />
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>
          </main>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/[0.08] bg-[#030712]/85 py-9 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-300">
                <img
                  src="/brand-logo.png"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 rounded-md border border-amber-400/25 object-cover"
                />
                Илгизар Мухамадиев · ilgizar.ru
              </span>
              <span className="font-mono" suppressHydrationWarning>© {new Date().getFullYear()}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-500">
              <button
                type="button"
                onClick={() => setActiveModal('policy')}
                className="transition hover:text-slate-300 cursor-pointer"
              >
                Конфиденциальность (152-ФЗ)
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('cookie')}
                className="transition hover:text-slate-300 cursor-pointer"
              >
                Cookie
              </button>
              <button
                type="button"
                onClick={() => setCookieSettingsOpen(true)}
                className="transition hover:text-amber-300 cursor-pointer"
              >
                Настройки cookie
              </button>
            </div>
          </div>
        </footer>

        {/* Case Details Drawer */}
        <CaseDetailsDrawer
          caseData={selectedCaseObj}
          isOpen={selectedCaseId !== null}
          onClose={handleCloseDrawer}
        />

        {/* 152-ФЗ Cookie Consent & Yandex.Metrika 115133656 */}
        <CookieConsentMetrika
          forceOpen={cookieSettingsOpen}
          onCloseForceOpen={() => setCookieSettingsOpen(false)}
          onOpenPolicy={() => setActiveModal('policy')}
          onOpenCookiePolicy={() => setActiveModal('cookie')}
        />

        {/* Policy / Cookie Modal */}
        <LegalModal activeModal={activeModal} onClose={handleCloseLegalModal} />
      </div>
    </MotionConfig>
  )
}
