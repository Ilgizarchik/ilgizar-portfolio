'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Brain,
  Briefcase,
  Check,
  Clock3,
  Code2,
  Cpu,
  Database,
  Download,
  GraduationCap,
  HeartHandshake,
  Layers,
  Layers3,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircleMore,
  Play,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import { CaseDetailsDrawer } from '@/components/cases/CaseDetailsDrawer'
import { CASES_DATA_BY_LOCALE, type CaseStudy } from '@/data/cases'
import { CONTACT_EMAIL, TELEGRAM_HANDLE, TELEGRAM_URL } from '@/lib/site'

// Плавное появление только для блоков ниже текущей линии сгиба — без лагов при #hash и смене табов
function LocalReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [isVisible, setIsVisible] = useState(true)
  const [hasMountedObserver, setHasMountedObserver] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const rect = el.getBoundingClientRect()
    // Если блок уже в экране или выше него (например, переход по /#cases) — показываем сразу
    if (rect.top <= window.innerHeight + 60) {
      setIsVisible(true)
      return
    }

    setIsVisible(false)
    setHasMountedObserver(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 60) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px' }
    )
    observer.observe(el)

    const handleHashChange = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 80) {
        setIsVisible(true)
        observer.disconnect()
      }
    }
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={
        hasMountedObserver
          ? `transition-all duration-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`
          : 'opacity-100 translate-y-0'
      }
      style={hasMountedObserver && !isVisible ? { transitionDelay: `${Math.min(delay, 120)}ms` } : undefined}
    >
      {children}
    </div>
  )
}

const hhResumeUrl = 'https://naberezhnye.hh.ru/resume/03e2bc9aff10a0da690039ed1f484f346d6844'
const resumeDownloadUrl = '/files/resume-ilgizar-mukhamadiev.pdf'

type RoleType = 'ai-automation' | 'business-analyst' | 'ai-pm'

const TOC_SECTIONS = [
  { id: 'hero-intro', label: 'Позиционирование' },
  { id: 'strengths', label: 'Сильные стороны' },
  { id: 'cases', label: 'Кейсы' },
  { id: 'experience', label: 'Опыт и управление' },
  { id: 'comparison', label: 'Ценность для команды' },
  { id: 'process', label: 'Методология (AI-assisted)' },
  { id: 'tech-stack', label: 'Стек технологий' },
] as const

const CASES_BY_ID: Record<string, CaseStudy> = Object.fromEntries(
  CASES_DATA_BY_LOCALE.ru.map((item) => [item.id, item])
)

const CASE_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>
    colorClass: string
    shadowHover: string
  }
> = {
  ainews: {
    icon: Terminal,
    colorClass:
      'text-amber-400 bg-amber-500/10 border-amber-500/25 group-hover:border-amber-400/50 group-hover:bg-amber-500/20',
    shadowHover: 'hover:shadow-[0_0_32px_rgba(245,158,11,0.14)] hover:border-amber-500/40',
  },
  medbot: {
    icon: Cpu,
    colorClass:
      'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 group-hover:border-cyan-400/40 group-hover:bg-cyan-500/20',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:border-cyan-500/30',
  },
  'sales-agent': {
    icon: Bot,
    colorClass:
      'text-violet-400 bg-violet-500/10 border-violet-500/20 group-hover:border-violet-400/40 group-hover:bg-violet-500/20',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:border-violet-500/30',
  },
  'saas-hub': {
    icon: Layers3,
    colorClass:
      'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/20',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:border-emerald-500/30',
  },
  'urfirma-ai': {
    icon: Workflow,
    colorClass:
      'text-amber-300 bg-amber-500/10 border-amber-500/20 group-hover:border-amber-400/40 group-hover:bg-amber-500/20',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] hover:border-amber-500/30',
  },
  drevo: {
    icon: Layers,
    colorClass:
      'text-teal-400 bg-teal-500/10 border-teal-500/20 group-hover:border-teal-400/40 group-hover:bg-teal-500/20',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(20,184,166,0.1)] hover:border-teal-500/30',
  },
}

const EXPERIENCE_TIMELINE = [
  {
    period: 'Октябрь 2025 — настоящее время',
    duration: 'Текущий фокус',
    role: 'AI-интегратор / AI Automation Engineer',
    org: 'Коммерческие AI-проекты и автоматизация (ГПХ / NDA)',
    summary:
      'Разбор бизнес-процессов, постановка ТЗ, проектирование архитектуры БД и RAG/мультиагентных сценариев, коммерческая поставка AI-сервисов по ТЗ и допсоглашениям (включая AI News Control Center), сборка и приёмка в формате AI-assisted engineering (Docker/VPS, 60+ автотестов).',
    highlights: ['Коммерческая поставка по ТЗ', 'Hybrid RAG + RLS/RBAC', '10+ интеграций API/CMS'],
  },
  {
    period: 'Январь 2022 — Октябрь 2025',
    duration: '3 года 10 мес.',
    role: 'Операционный руководитель / Проектный аналитик',
    org: 'Digital и аналитические веб-проекты',
    summary:
      'Управление мини-офисом до 6 человек, регламенты, учёт показателей, проверка гипотез и риск-менеджмент. Автоматизация отчётности, обработки заявок и уведомлений (таблицы, Telegram-боты, Senler/VK).',
    highlights: ['Команда до 6 чел.', 'Регламенты и KPI', 'Автоматизация отчётности'],
  },
  {
    period: 'Август 2019 — Январь 2022',
    duration: '2 года 6 мес.',
    role: 'Руководитель IT-проекта / Project Manager',
    org: 'WWMobile Agency (B2C digital-продукты)',
    summary:
      'Координация кросс-функциональных команд до 10+ человек (разработчики, дизайнеры, SEO, контент, закупка трафика), написание ТЗ, приёмка релизов и продуктовая аналитика. Запуск 3 digital-продуктов и автоматизация рутины команды.',
    highlights: ['Команда до 10+ чел.', '100 000+ пользователей', '+40% эффективности команды'],
  },
  {
    period: 'Январь 2017 — Январь 2019',
    duration: '2 года 1 мес.',
    role: 'Менеджер по продажам B2B IT-сервисов',
    org: 'СКБ Контур',
    summary:
      'B2B-продажи корпоративного ПО (бухгалтерия, ЭДО, информационная безопасность), выявление потребностей, проведение демо и защита решений перед бухгалтерами, юристами, ИБ и руководителями.',
    highlights: ['B2B-переговоры и демо', 'Корпоративное ПО и ЭДО', '+30–40% к плану продаж'],
  },
] as const

export function PortfolioView() {
  const [activeRole, setActiveRole] = useState<RoleType>('ai-automation')
  const [activeId, setActiveId] = useState<string>('hero-intro')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<'policy' | 'cookie' | null>(null)
  const legalModalRef = useRef<HTMLDivElement>(null)
  const legalCloseButtonRef = useRef<HTMLButtonElement>(null)

  const handleCloseDrawer = useCallback(() => {
    setSelectedCaseId(null)
  }, [])

  const selectedCaseObj = selectedCaseId ? CASES_BY_ID[selectedCaseId] || null : null

  // Точный scroll-spy без off-by-one смещения (учитывает шапку, верхнюю треть экрана, #hash и низ страницы)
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
  }, [activeRole])

  // Блокировка скролла, фокус-трап, Escape и возврат фокуса для модальных окон политики/cookie
  useEffect(() => {
    if (!activeModal) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight

    const scrollbarWidth = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActiveModal(null)
        return
      }
      if (event.key === 'Tab' && legalModalRef.current) {
        const focusables = Array.from(
          legalModalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null)

        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (event.shiftKey) {
          if (!active || active === first || !legalModalRef.current.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (!active || active === last || !legalModalRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    const focusFrame = window.requestAnimationFrame(() => {
      legalCloseButtonRef.current?.focus()
    })

    return () => {
      window.cancelAnimationFrame(focusFrame)
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      window.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused && previouslyFocused.isConnected && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [activeModal])

  // Контент под 3 целевые роли из data/candidate_profile.md
  const roleContent: Record<
    RoleType,
    {
      title: string
      description: string
      activeTabClass: string
      badge: string
      strengths: string[]
      casesOrder: string[]
    }
  > = {
    'ai-automation': {
      title: 'AI Automation & Integration Engineer',
      description:
        'Проектирую и внедряю AI-платформы, мультиагентные сценарии, RAG-контуры, CRM-автоматизации и API-интеграции. Работаю в формате AI-assisted engineering: перевожу бизнес-требования в ТЗ и архитектуру БД, собираю коммерческие сервисы и прототипы, покрываю критичные сценарии автотестами и довожу внедрение до стабильной эксплуатации.',
      activeTabClass:
        'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-[0_4px_20px_rgba(245,158,11,0.25)] border-t border-white/20',
      badge: 'AI-интеграция & Автоматизация',
      strengths: [
        'Проектирование RAG-контуров и мультиагентной логики (Hybrid RAG на pgvector, LangGraph, Pydantic AI)',
        'Контроль качества LLM: снижение галлюцинаций, двухэтапная валидация (ИИ-критик), Human-in-the-Loop и аудит логов',
        'Интеграции с внешними системами: REST API, вебхуки, Telegram Bot API / MTProto, CRM-воронки и n8n-оркестрация',
        'Проектирование БД и безопасности (PostgreSQL, Supabase RLS/RBAC, SQL-миграции, очереди задач с ретраями)',
        'AI-assisted сборка веб-админок и сервисов (Next.js, TypeScript, Python, Playwright, Docker/VPS) с автотестами',
      ],
      casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
    },
    'business-analyst': {
      title: 'Системный / Бизнес-аналитик (AI & Automation)',
      description:
        'Перевожу размытые запросы бизнеса и стейкхолдеров в чёткую техническую архитектуру, схемы процессов и проверяемые спецификации. Специализируюсь на декомпозиции AI-сценариев, контрактах API, моделировании БД, обработке сбоев и UAT-приёмке готового функционала.',
      activeTabClass:
        'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_4px_20px_rgba(6,182,212,0.25)] border-t border-white/20',
      badge: 'Системный & Бизнес-анализ',
      strengths: [
        'Сбор требований, интервью с заказчиками, декомпозиция задач в ТЗ, User Stories и acceptance criteria',
        'Описание процессов (BPMN 2.0, блок-схемы), контрактов REST API / webhooks и логических моделей БД',
        'Проектирование надёжных AI-контуров: границы сценариев, обработка ошибок, эскалация на оператора (Hand-off)',
        'Аудит узких мест в операционных процессах и подготовка дорожных карт внедрения автоматизации',
        'Проведение A/B-тестирования сценариев, аудита логов ошибок и приёмо-сдаточных испытаний (UAT)',
      ],
      casesOrder: ['ainews', 'saas-hub', 'urfirma-ai', 'medbot', 'drevo'],
    },
    'ai-pm': {
      title: 'AI Project / Product Manager (внедрение AI)',
      description:
        'Веду проекты внедрения AI-инструментов и автоматизаций от оценки бизнес-эффекта (OPEX/ROI) и постановки ТЗ до приёмки и передачи в эксплуатацию. Объединяю 6+ лет управления IT- и операционными командами (до 10+ человек), B2B-опыт защиты решений в СКБ Контур и практическую сборку AI-пилотов.',
      activeTabClass:
        'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_4px_20px_rgba(16,185,129,0.25)] border-t border-white/20',
      badge: 'AI PM & Внедрение',
      strengths: [
        'Управление полным циклом внедрения AI: приоритизация пилотов по бизнес-эффекту (OPEX/ROI), сроки и контроль рисков',
        'Координация кросс-функциональных команд (до 10+ человек): разработка, дизайн, аналитика, контент и бизнес-заказчики',
        'Защита продуктовых и технических решений перед руководителями и ЛПР (опыт B2B-переговоров и демо в СКБ Контур)',
        'Быстрая проверка гипотез на рабочих AI-прототипах до инвестиций в дорогостоящую разработку',
        'Выстраивание регламентов, метрик качества (SLA, Human-in-the-Loop, UAT-приёмка) и прозрачной отчётности',
      ],
      casesOrder: ['ainews', 'saas-hub', 'medbot', 'urfirma-ai'],
    },
  }

  const currentContent = roleContent[activeRole]

  // Категоризированный технологический стек (строго Tier A + Tier B, без Tier C)
  const techCategories = [
    {
      title: 'Анализ, Архитектура и PM',
      icon: Users,
      colorClass: 'text-amber-400 bg-amber-500/5 border-amber-500/15',
      items: ['ТЗ / User Stories', 'BPMN 2.0', 'RAG-контуры', 'Human-in-the-Loop', 'UAT / Приёмка', 'Scrum / Kanban'],
    },
    {
      title: 'AI & Оркестрация',
      icon: Brain,
      colorClass: 'text-cyan-400 bg-cyan-500/5 border-cyan-500/15',
      items: ['LLM API / OpenRouter', 'LangGraph', 'Pydantic AI', 'Prompt Engineering', 'pgvector', 'Langfuse'],
    },
    {
      title: 'Интеграции и Автоматизация',
      icon: Settings,
      colorClass: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/15',
      items: ['Python 3.11/3.13', 'Playwright', 'Pyrogram MTProto', 'n8n', 'Telegram Bot API', 'REST API / Webhooks'],
    },
    {
      title: 'Веб, БД и Инфраструктура',
      icon: Database,
      colorClass: 'text-violet-400 bg-violet-500/5 border-violet-500/15',
      items: ['PostgreSQL', 'Supabase + RLS', 'SQLite', 'Next.js / React', 'TypeScript', 'Docker / VPS'],
    },
  ]

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200">
      {/* Декоративные размытые неоновые сферы с изоляцией от overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[8%] left-[65%] h-[400px] w-[400px] rounded-full bg-amber-500/5 blur-[130px]" />
        <div className="absolute top-[38%] left-[8%] h-[450px] w-[450px] rounded-full bg-cyan-500/5 blur-[140px]" />
        <div className="absolute top-[68%] left-[55%] h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[130px]" />
      </div>

      {/* Header (исправлен overflow на 375px + личное позиционирование для найма) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
          <a
            href="#hero-intro"
            className="min-w-0 inline-flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-semibold tracking-tight text-white transition hover:opacity-90"
          >
            <img
              src="/brand-logo.png"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-lg border border-amber-400/25 object-cover shadow-[0_0_14px_rgba(245,158,11,0.22)]"
            />
            <span className="truncate">Илгизар Мухамадиев</span>
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Открыт к предложениям
            </span>
            <a
              href={resumeDownloadUrl}
              download
              aria-label="Скачать резюме PDF"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Резюме PDF</span>
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-white shadow-[0_2px_12px_rgba(245,158,11,0.25)] transition hover:from-amber-400 hover:to-orange-400 whitespace-nowrap"
            >
              <MessageCircleMore className="h-3.5 w-3.5 shrink-0" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Wrapper */}
      <div className="mx-auto flex w-full max-w-7xl items-start gap-0 lg:gap-12">
        {/* TOC Sidebar (desktop only) */}
        <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block">
          <nav aria-label="Содержание страницы" className="space-y-1 pt-12">
            <p className="mb-4 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-slate-500 px-3">
              Содержание
            </p>
            {TOC_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActiveId(s.id)}
                aria-current={activeId === s.id ? 'location' : undefined}
                className={`block rounded-lg px-3 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                  activeId === s.id
                    ? 'bg-amber-400/10 text-amber-300 font-bold border-l-2 border-amber-400'
                    : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="min-w-0 flex-1 px-4 sm:px-6 lg:px-0 lg:pr-8 pb-24">
          {/* Hero Section & Role Switcher */}
          <section id="hero-intro" className="scroll-mt-20 border-b border-white/10 pb-10 sm:pb-12 pt-6 sm:pt-10">
            <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-6 sm:gap-8 items-center">
              <div>
                <div>
                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 sm:text-5xl lg:text-6xl">
                    Илгизар Мухамадиев
                  </h1>
                  <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                    AI Automation &amp; Integration · Системный анализ · AI PM
                  </p>
                  <div className="mt-3.5 inline-flex max-w-full items-start sm:items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 sm:mt-0 text-amber-400 shrink-0" />
                    <span className="leading-snug">Удалённо (РФ, МСК) · Набережные Челны · Штат / ГПХ</span>
                  </div>
                </div>

                {/* Interactive Tabs/Role Switcher */}
                <div className="mt-6 sm:mt-8">
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-slate-500 mb-3 sm:mb-4 px-1">
                    Выберите интересующее вас направление:
                  </p>
                  <div
                    role="tablist"
                    aria-label="Целевые роли кандидата"
                    className="flex flex-col md:flex-row gap-1.5 sm:gap-2 rounded-2xl bg-white/[0.02] p-1.5 sm:p-2 border border-white/5 backdrop-blur-md"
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
                          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 sm:py-3 sm:px-4 text-xs font-bold whitespace-nowrap transition-all duration-300 flex-1 cursor-pointer ${
                            active
                              ? currentContent.activeTabClass
                              : 'text-slate-400 border border-transparent hover:border-white/5 hover:bg-white/[0.03] hover:text-white'
                          }`}
                        >
                          <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Правая колонка с фото */}
              <div className="flex justify-center lg:justify-end mt-2 lg:mt-0">
                <div>
                  <div className="relative group p-2 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md transition-all duration-500 hover:border-amber-400/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]">
                    <div
                      className="absolute inset-0 rounded-3xl blur-[40px] opacity-20 -z-10 transition-all duration-500"
                      style={{
                        backgroundColor:
                          activeRole === 'ai-automation'
                            ? '#f59e0b'
                            : activeRole === 'business-analyst'
                              ? '#06b6d4'
                              : '#10b981',
                      }}
                    />
                    <div className="relative h-[230px] w-[190px] sm:h-[310px] sm:w-[255px] overflow-hidden rounded-2xl border border-white/5">
                      <img
                        src="/ilgizar-portfolio-photo.webp"
                        alt="Илгизар Мухамадиев"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/15" />
                      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Intro Description */}
            <div>
              <div className="mt-6 sm:mt-8 relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.03] to-transparent p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                <div
                  className="absolute top-0 right-0 h-40 w-40 rounded-full blur-[60px] -z-10 transition-colors duration-500"
                  style={{
                    backgroundColor:
                      activeRole === 'ai-automation'
                        ? 'rgba(245,158,11,0.15)'
                        : activeRole === 'business-analyst'
                          ? 'rgba(6,182,212,0.15)'
                          : 'rgba(16,185,129,0.15)',
                  }}
                />

                <span className="inline-block rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-slate-300 mb-4">
                  {currentContent.badge}
                </span>

                <h2 className="text-xl font-bold text-white mb-3 tracking-wide">{currentContent.title}</h2>
                <p className="text-sm leading-relaxed text-slate-300 font-normal">{currentContent.description}</p>

                {/* Resume Actions */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href={hhResumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs transition duration-300 hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] px-6"
                  >
                    <Briefcase className="h-4 w-4" />
                    Посмотреть резюме на HH.ru
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </a>
                  <a
                    href={resumeDownloadUrl}
                    download
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 text-xs font-bold text-slate-200 transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.08]"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    Скачать резюме (.pdf)
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Strengths Section */}
          <section id="strengths" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-cyan-400 mb-2.5">Компетенции</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Ключевые сильные стороны
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                Практический инструментарий и архитектурные навыки, подтверждённые на реальных коммерческих и продуктовых кейсах.
              </p>
            </LocalReveal>

            {/* Рендерим список без opacity-0 reveal, чтобы при переключении табов не было задержки видимости */}
            <div className="mt-8 space-y-3">
              {currentContent.strengths.map((item) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.01] p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.02] hover:translate-x-1"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm leading-6 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Cases Section */}
          <section id="cases" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-emerald-400 mb-2.5">Кейсы</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Проекты в фокусе
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                Каждый кейс решает конкретную задачу бизнеса. Проекты отсортированы по релевантности под выбранную роль, флагманская коммерческая поставка — первая в списке.
              </p>
            </LocalReveal>

            {/* Рендерим карточки сразу видимыми (без whileInView/IO-задержки при переходе на #cases и смене таба) */}
            <div className="mt-10 space-y-6">
              {currentContent.casesOrder.map((caseId) => {
                const project = CASES_BY_ID[caseId]
                const visual = CASE_VISUALS[caseId]
                if (!project || !visual) return null
                const Icon = visual.icon
                return (
                  <div
                    key={caseId}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedCaseId(caseId)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setSelectedCaseId(caseId)
                      }
                    }}
                    className={`group flex flex-col sm:flex-row gap-5 rounded-2xl border ${
                      project.isFlagship
                        ? 'border-amber-500/25 bg-gradient-to-br from-amber-500/[0.05] via-white/[0.02] to-transparent'
                        : 'border-white/5 bg-gradient-to-br from-white/[0.015] to-transparent'
                    } p-6 transition-all duration-300 shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${visual.shadowHover}`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${visual.colorClass}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {project.isFlagship && (
                            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                              <Sparkles className="h-3 w-3" />
                              Флагман · Коммерческая поставка по ТЗ
                            </span>
                          )}
                          <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors tracking-wide">
                            {project.title}
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-amber-400 transition-all duration-300 flex items-center gap-1 shrink-0 pt-0.5">
                          Подробнее
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                        <strong className="text-slate-200">Роль и задача:</strong> {project.roleSummary}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                        <strong className="text-slate-200">Стек:</strong> {project.technologies.join(', ')}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/5 border border-emerald-500/15 px-3 py-1.5 text-xs text-emerald-300 font-semibold shadow-inner">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{project.resultSummary}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-400">
              Исходный код, архитектурные схемы и дашборды сохранены: на собеседовании готов разобрать структуру БД,
              очереди и код или поднять релевантный прототип на демо-стенде к созвону.
            </p>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Experience & Management Timeline Section */}
          <section id="experience" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-amber-400 mb-2.5">Карьера</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Опыт работы и управление командами
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                6+ лет управления IT- и операционными командами, 2 года B2B-продаж и внедрений в СКБ Контур и
                коммерческая поставка AI-систем под ключ.
              </p>
            </LocalReveal>

            <div className="mt-10 space-y-4">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <LocalReveal key={item.period} delay={idx * 40}>
                  <div className="rounded-2xl border border-white/5 bg-white/[0.015] p-5 sm:p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.025]">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">{item.role}</h3>
                        <p className="text-xs font-semibold text-amber-300/90 mt-0.5">{item.org}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-400 shrink-0">
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-slate-300">
                          {item.period}
                        </span>
                        <span className="text-slate-500">{item.duration}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">{item.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-slate-900/70 px-2.5 py-1 text-[11px] font-semibold text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </LocalReveal>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.015] px-4 py-3.5 text-xs text-slate-400">
              <GraduationCap className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-200">Образование:</strong> среднее специальное (СПО КГАМТ, 2013) —
                «Программное обеспечение вычислительной техники и автоматизированных систем». Английский — A1 (чтение
                техдокументации и работа с промптами через ИИ-инструменты).
              </span>
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Collaborative Value Section (replaces anti-developer comparison framing) */}
          <section id="comparison" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-cyan-400 mb-2.5">
                Формат взаимодействия
              </p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Ценность AI-assisted Engineering для команды
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                Не противопоставляю себя классической разработке, а усиливаю команду на стыке бизнеса, аналитики и
                AI-интеграций: снимаю рутину прототипирования и связок API, оставляя понятную архитектуру, миграции и тесты.
              </p>
            </LocalReveal>

            <div className="mt-8 space-y-4">
              <div className="hidden md:grid md:grid-cols-[1.2fr_1fr_1.15fr] gap-4 px-5 pb-1 text-[0.65rem] font-bold uppercase tracking-[0.2em]">
                <span className="text-slate-500">Задача в команде</span>
                <span className="text-slate-400 text-center">Узкое место без AI-контура</span>
                <span className="text-amber-400 text-center">AI-assisted Engineering в связке с командой</span>
              </div>
              {[
                {
                  label: 'Проверка гипотез и сборка MVP',
                  icon: LayoutDashboard,
                  classic: 'Долгий цикл согласований до первого демо',
                  ai: 'Рабочий прототип за 2–5 дней',
                  aiHighlight: 'быстрая валидация',
                },
                {
                  label: 'Перевод требований бизнеса в ТЗ',
                  icon: Workflow,
                  classic: 'Разрыв между бизнесом и разработкой',
                  ai: 'Схемы BPMN, контракты API, структура БД',
                  aiHighlight: 'единый язык',
                },
                {
                  label: 'Интеграции AI, RAG и внешних API',
                  icon: Brain,
                  classic: 'Отвлекает core-разработчиков от продукта',
                  ai: 'Выделенный контур интеграций и автоматизаций',
                  aiHighlight: 'разгрузка core-команды',
                },
                {
                  label: 'Надёжность и контроль LLM',
                  icon: ShieldCheck,
                  classic: 'Ручные проверки на уровне промптов',
                  ai: 'Валидация, Human-in-the-Loop, автотесты',
                  aiHighlight: 'предсказуемость',
                },
                {
                  label: 'Передача и сопровождение',
                  icon: Settings,
                  classic: '«Чёрный ящик» без документации и логов',
                  ai: 'SQL-миграции, журнал задач, документация',
                  aiHighlight: 'прозрачная приёмка',
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <LocalReveal key={item.label} delay={idx * 40}>
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-5 backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:bg-white/[0.02] grid md:grid-cols-[1.2fr_1fr_1.15fr] gap-4 items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 group-hover:text-amber-400 group-hover:border-amber-400/30 transition-all duration-300">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-200 tracking-wide group-hover:text-white transition-colors">
                          {item.label}
                        </h3>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center text-xs text-slate-300 flex items-center justify-center gap-2 font-medium">
                        <Clock3 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{item.classic}</span>
                      </div>

                      <div className="relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-3.5 text-center text-xs text-amber-300 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.03)] group-hover:border-amber-500/40 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.12)] transition-all duration-300">
                        <div className="flex items-center gap-1.5">
                          <Zap className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>{item.ai}</span>
                        </div>
                        <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/15 text-[0.6rem] font-bold uppercase tracking-wider text-amber-400 border border-amber-500/20">
                          {item.aiHighlight}
                        </span>
                      </div>
                    </div>
                  </LocalReveal>
                )
              })}
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Process Section */}
          <section id="process" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-amber-400 mb-2.5">Методология</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Процесс AI-assisted Engineering
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                Каждая задача проходит структурированный инженерный цикл: от формализации ТЗ и контрактов данных до
                автотестов и контролируемого релиза.
              </p>
            </LocalReveal>

            <div className="relative mt-10">
              <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-amber-500/20 via-cyan-500/10 to-transparent sm:block" />

              <div className="space-y-4 sm:space-y-6">
                {[
                  {
                    step: '01',
                    title: 'Анализ требований и постановка ТЗ',
                    text: 'Декомпозирую требования стейкхолдеров до атомарных сценариев и acceptance criteria. Фиксирую схемы процессов, контракты API, структуру БД и правила эскалации на человека.',
                    icon: MessageCircleMore,
                  },
                  {
                    step: '02',
                    title: 'Проектирование и AI-assisted Engineering',
                    text: 'Собираю рабочую кодовую базу (Python, Next.js, TypeScript, SQL-миграции) в связке с ИИ-инструментами, лично контролируя архитектуру, изоляцию данных (RLS/RBAC) и бизнес-логику.',
                    icon: Code2,
                  },
                  {
                    step: '03',
                    title: 'Интеграции API, вебхуки и оркестрация',
                    text: 'Связываю интерфейсы, CRM, PostgreSQL/Supabase, Telegram и внешние сервисы через REST API, вебхуки, очереди задач с ретраями и low-code оркестраторы (n8n).',
                    icon: Layers,
                  },
                  {
                    step: '04',
                    title: 'Контроль качества, LLM-валидация и тесты',
                    text: 'Проверяю галлюцинации и граничные кейсы, настраиваю двухэтапную валидацию (ИИ-критик), автотесты и UAT-приёмку на реальных сценариях до выката.',
                    icon: Play,
                  },
                  {
                    step: '05',
                    title: 'Поставка в контур и наблюдаемость',
                    text: 'Контейнеризирую и разворачиваю сервисы (Docker/VPS), настраиваю журналы задач, логирование ошибок и телеметрию стоимости/качества (Langfuse).',
                    icon: HeartHandshake,
                  },
                ].map((step, idx) => (
                  <LocalReveal key={step.step} delay={idx * 40}>
                    <div className="group flex gap-4 sm:gap-6">
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-xs font-extrabold text-slate-300 transition-all duration-300 group-hover:border-amber-400/40 group-hover:bg-amber-400/5 group-hover:text-amber-400 shadow-md">
                        {step.step}
                      </div>
                      <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 sm:p-6 transition-all duration-300 hover:bg-white/[0.02] hover:border-white/10 flex-1">
                        <div className="flex items-center gap-2.5">
                          <step.icon className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                          <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">{step.title}</h3>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400 font-normal">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </LocalReveal>
                ))}
              </div>
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Tech Stack Section */}
          <section id="tech-stack" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-cyan-400 mb-2.5">Технологии</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                Используемый технологический стек
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400 mb-8">
                Проверенный стек для системного анализа, AI-оркестрации, интеграций и AI-assisted сборки рабочих сервисов.
              </p>
            </LocalReveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {techCategories.map((cat, idx) => {
                const CatIcon = cat.icon
                return (
                  <LocalReveal key={cat.title} delay={idx * 40}>
                    <div className="rounded-2xl border border-white/5 bg-white/[0.015] p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.025]">
                      <div className="flex items-center gap-2.5 mb-4">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${cat.colorClass}`}>
                          <CatIcon className="h-4 w-4" />
                        </div>
                        <h3 className="text-sm font-bold text-white tracking-wide">{cat.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-xl border border-white/5 bg-slate-900/60 px-3 py-1.5 text-xs font-semibold text-slate-300 transition duration-300 hover:border-amber-400/20 hover:text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </LocalReveal>
                )
              })}
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* End CTA */}
          <section className="pt-16">
            <LocalReveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-8 sm:p-12 shadow-2xl backdrop-blur-md">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-10 opacity-30" />
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-amber-500/10 blur-[80px] pointer-events-none -z-10" />
                <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none -z-10" />

                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide max-w-2xl leading-tight">
                  Готов обсудить задачи и роль в вашей команде
                </h2>
                <p className="mt-4 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-400 font-normal">
                  Напишите в Telegram или на почту — разберём архитектуру коммерческих кейсов, обсудим ваши процессы и
                  при необходимости подниму рабочее демо на стенде к созвону.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 px-6 py-4 text-xs font-extrabold text-white transition duration-300 shadow-[0_4px_25px_rgba(245,158,11,0.25)] hover:shadow-[0_4px_30px_rgba(245,158,11,0.4)] border-t border-white/20"
                  >
                    <MessageCircleMore className="h-4.5 w-4.5" />
                    Написать в Telegram: {TELEGRAM_HANDLE}
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-xs font-bold text-slate-200 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/5 hover:text-cyan-300"
                  >
                    <Mail className="h-4.5 w-4.5 text-cyan-400" />
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </LocalReveal>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 md:flex-row">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2 font-bold text-slate-300">
              <img
                src="/brand-logo.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0 rounded-md border border-amber-400/20 object-cover"
              />
              Илгизар Мухамадиев · ilgizar.ru
            </span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
            <button
              type="button"
              onClick={() => setActiveModal('policy')}
              className="transition hover:text-slate-300 cursor-pointer"
            >
              Конфиденциальность
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('cookie')}
              className="transition hover:text-slate-300 cursor-pointer"
            >
              Cookie
            </button>
          </div>
        </div>
      </footer>

      {/* Drawer Details Modal */}
      <CaseDetailsDrawer
        caseData={selectedCaseObj}
        isOpen={selectedCaseId !== null}
        locale="ru"
        onClose={handleCloseDrawer}
      />

      {/* Policy / Cookie Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            key="legal-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
        )}
        {activeModal && (
          <motion.div
            key="legal-modal-container"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 z-[60] pointer-events-none"
          >
            <div
              ref={legalModalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="legal-modal-title"
              className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden pointer-events-auto rounded-2xl border border-white/10 bg-slate-950/95 p-6 sm:p-8 backdrop-blur-xl shadow-2xl flex flex-col"
            >
              <button
                ref={legalCloseButtonRef}
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="h-4 w-4" />
              </button>

                {activeModal === 'policy' ? (
                  <div className="flex flex-col h-full overflow-hidden">
                    <h3
                      id="legal-modal-title"
                      className="text-xl font-bold text-white mb-4 pb-3 border-b border-white/10 shrink-0 pr-8"
                    >
                      Политика конфиденциальности
                    </h3>
                    <div className="space-y-4 text-xs sm:text-sm text-slate-300 overflow-y-auto pr-2 scrollbar-thin flex-1">
                      <p>
                        Настоящая политика обработки персональных данных составлена в соответствии с требованиями
                        Федерального закона от 27.07.2006 №152-ФЗ «О персональных данных» и определяет порядок обработки
                        персональных данных и меры по обеспечению их безопасности Оператором сайта{' '}
                        <strong>ilgizar.ru</strong>.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">1. Общие положения</h4>
                      <p>
                        1.1. Оператор ставит важнейшей целью соблюдение прав и свобод человека при обработке его
                        персональных данных, включая защиту прав на неприкосновенность частной жизни.
                      </p>
                      <p>
                        1.2. Настоящая политика применяется ко всей информации, которую Оператор может получить о
                        посетителях веб-сайта <strong>https://ilgizar.ru</strong>.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">2. Основные понятия</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          <strong>Автоматизированная обработка</strong> — обработка данных с помощью средств
                          вычислительной техники.
                        </li>
                        <li>
                          <strong>Персональные данные</strong> — любая информация, относящаяся к определённому
                          Пользователю.
                        </li>
                        <li>
                          <strong>Пользователь</strong> — любой посетитель веб-сайта.
                        </li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">3. Сбор данных</h4>
                      <p>Мы обрабатываем:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Фамилию, имя, отчество (при наличии).</li>
                        <li>Электронный адрес (e-mail).</li>
                        <li>Номера телефонов и аккаунты в мессенджерах (Telegram).</li>
                        <li>Технические данные (cookie, IP-адреса) через сервисы аналитики.</li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">4. Цели обработки</h4>
                      <p>
                        Цель обработки — оперативная связь по вопросам найма и проектов, проведение консультаций по
                        автоматизации и предоставление доступа к сервисам сайта. Данные не передаются третьим лицам, за
                        исключением установленных законодательством случаев.
                      </p>
                      <p className="mt-4 pt-3 border-t border-white/5 text-slate-400">
                        По любым вопросам обработки данных обращайтесь на почту: <strong>{CONTACT_EMAIL}</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full overflow-hidden">
                    <h3
                      id="legal-modal-title"
                      className="text-xl font-bold text-white mb-4 pb-3 border-b border-white/10 shrink-0 pr-8"
                    >
                      Политика использования файлов cookie
                    </h3>
                    <div className="space-y-4 text-xs sm:text-sm text-slate-300 overflow-y-auto pr-2 scrollbar-thin flex-1">
                      <h4 className="text-sm font-bold text-white">1. Что такое cookie</h4>
                      <p>
                        Cookie — это небольшие текстовые файлы, которые сохраняются в вашем браузере при посещении
                        сайта. Они помогают корректно отображать страницы, обеспечивать базовую безопасность и сохранять
                        настройки.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">2. Какие cookie мы используем</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Обязательные технические cookie для корректной работы сайта.</li>
                        <li>Функциональные cookie для удобства использования интерфейса.</li>
                        <li>Аналитические cookie для анонимной оценки трафика.</li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">3. Управление cookie</h4>
                      <p>
                        Вы можете заблокировать или очистить файлы cookie в настройках своего браузера в любой момент.
                        Обратите внимание, что отключение обязательных файлов может нарушить работу интерактивных
                        элементов.
                      </p>
                      <p className="mt-4 pt-3 border-t border-white/5 text-slate-400">
                        Подробнее: <strong>{CONTACT_EMAIL}</strong>.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-white/10 flex justify-end shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition duration-300 cursor-pointer"
                  >
                    Понятно, закрыть
                  </button>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
