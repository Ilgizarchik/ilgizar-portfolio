'use client'

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  Check,
  Clock3,
  Code2,
  Cpu,
  Database,
  Download,
  HeartHandshake,
  Layers,
  Layers3,
  LayoutDashboard,
  Mail,
  MessageCircleMore,
  Play,
  Search,
  Settings,
  Terminal,
  TrendingUp,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import { CaseDetailsDrawer } from '@/components/cases/CaseDetailsDrawer'
import { CASES_DATA_BY_LOCALE } from '@/data/cases'
import { CONTACT_EMAIL, TELEGRAM_HANDLE, TELEGRAM_URL } from '@/lib/site'

// Локальный аналог RevealOnScroll для изоляции
function LocalReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.02 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const hhResumeUrl = 'https://naberezhnye.hh.ru/resume/03e2bc9aff10a0da690039ed1f484f346d6844'
const resumeDownloadUrl = '/files/resume-ilgizar-mukhamadiev.doc'

type RoleType = 'ai-automation' | 'business-analyst' | 'crm-marketing'

const TOC_SECTIONS = [
  { id: 'hero-intro', label: 'Позиционирование' },
  { id: 'strengths', label: 'Сильные стороны' },
  { id: 'cases', label: 'Кейсы' },
  { id: 'comparison', label: 'Сравнение методов' },
  { id: 'process', label: 'Методология (AI-assisted)' },
  { id: 'tech-stack', label: 'Стек технологий' },
]

export function PortfolioView() {
  const [activeRole, setActiveRole] = useState<RoleType>('ai-automation')
  const [activeId, setActiveId] = useState<string>('hero-intro')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<'policy' | 'cookie' | null>(null)

  const selectedCaseObj = selectedCaseId
    ? (CASES_DATA_BY_LOCALE['ru'].find((c) => c.id === selectedCaseId) || null)
    : null

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveId('hero-intro')
        return
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveId(TOC_SECTIONS[TOC_SECTIONS.length - 1].id)
        return
      }

      let currentActiveId = TOC_SECTIONS[0].id
      for (const section of TOC_SECTIONS) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= 160) {
          currentActiveId = section.id
        }
      }

      setActiveId(currentActiveId)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Контент под разные роли (адаптированный под штатного сотрудника)
  const roleContent = {
    'ai-automation': {
      title: 'AI-Native Fullstack & Automation Engineer',
      description: 'Разрабатываю и внедряю ИИ-агентов, автоматизированные CRM-сценарии, внутренние веб-сервисы и интеграции. Работаю в парадигме AI-assisted development, поставляя готовые фичи и функциональные MVP в 3-5 раз быстрее традиционных подходов за счет оркестрации генеративных инструментов.',
      themeColor: 'from-amber-400 via-orange-500 to-yellow-500',
      activeTabClass: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-[0_4px_20px_rgba(245,158,11,0.25)] border-t border-white/20',
      shadowColor: 'rgba(245,158,11,0.15)',
      badge: 'Автоматизация & Разработка',
      strengths: [
        'Оркестрация и тонкая настройка промптов для LLM (GPT, Claude, Gemini)',
        'Построение долгосрочной памяти ИИ-агентов (RAG, векторные БД Supabase/PostgreSQL)',
        'Автоматизация внутренних бизнес-процессов любой сложности через n8n и вебхуки',
        'Разработка веб-интерфейсов (Next.js, Tailwind CSS) в связке с AI-генерацией кода',
        'Интеграция внутренних и внешних сервисов по API, вебхукам и системным событиям',
      ],
      casesOrder: ['saas-hub', 'medbot', 'urfirma-ai', 'ainews', 'sales-agent'],
    },
    'business-analyst': {
      title: 'Бизнес-аналитик / Системный аналитик',
      description: 'Транслирую требования бизнеса и стейкхолдеров в чёткую техническую архитектуру. Специализируюсь на детальной декомпозиции процессов, проектировании логических схем, составлении спецификаций для ИИ-агентов/разработчиков и приемке готового функционала.',
      themeColor: 'from-cyan-400 via-blue-500 to-indigo-500',
      activeTabClass: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_4px_20px_rgba(6,182,212,0.25)] border-t border-white/20',
      shadowColor: 'rgba(6,182,212,0.15)',
      badge: 'Системный & Бизнес Анализ',
      strengths: [
        'Декомпозиция бизнес-целей до уровня атомарных технических задач (ТЗ, User Stories)',
        'Проектирование карт процессов (BPMN 2.0, Flowcharts) и межсистемного взаимодействия (REST API, webhooks)',
        'Интеграционный и предпроектный аудит: выявление узких мест бизнеса (bottlenecks) и составление дорожных карт внедрения (Roadmaps)',
        'Постановка задач ИИ-агентам (Prompt Engineering) и контроль качества генерации кода',
        'Ручное и автоматизированное приемочное тестирование сценариев и контроль качества',
      ],
      casesOrder: ['saas-hub', 'urfirma-ai', 'drevo', 'medbot'],
    },
    'crm-marketing': {
      title: 'Специалист по CRM и автоматизации маркетинга',
      description: 'Проектирую и автоматизирую сквозные воронки продаж, системы квалификации лидов и триггерные коммуникации. Интегрирую ИИ в CRM, мессенджеры и рекламные кабинеты для ускорения обработки обращений.',
      themeColor: 'from-emerald-400 via-teal-500 to-green-500',
      activeTabClass: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_4px_20px_rgba(16,185,129,0.25)] border-t border-white/20',
      shadowColor: 'rgba(16,185,129,0.15)',
      badge: 'CRM & Маркетинг-автоматизация',
      strengths: [
        'Администрирование и кастомизация Bitrix24, amoCRM, интеграция с внешними базами данных',
        'Сегментация баз данных, настройка триггерных сценариев (Email, Telegram Bot API) и аналитика воронки (CTR, CPC, CPA, LTV)',
        'Внедрение ИИ-консультантов для первичной квалификации обращений пользователей',
        'Аналитика эффективности трафика: сбор и визуализация метрик CTR, CPC, CPA',
        'Автоматизация процессов генерации и дистрибуции контента в соцсети (AI Content Ops)',
      ],
      casesOrder: ['sales-agent', 'vkads', 'urfirma-ai', 'ainews'],
    },
  }

  // Общие данные кейсов с улучшенными Lucide иконками и тенями при наведении
  const casesData: Record<
    string,
    {
      title: string
      role: string
      stack: string
      result: string
      icon: React.ComponentType<{ className?: string }>
      colorClass: string
      shadowHover: string
    }
  > = {
    medbot: {
      title: 'AI-регистратура для медицинского центра',
      role: 'Проектирование сценария, логики диалога, распознавания голоса (Whisper) и передачи готовой заявки.',
      stack: 'n8n, OpenAI API, Whisper, amoCRM / Bitrix24, Supabase',
      result: 'Автоматическая передача квалифицированных лидов в amoCRM заказчика',
      icon: Cpu,
      colorClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 group-hover:border-cyan-400/40 group-hover:bg-cyan-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:border-cyan-500/30',
    },
    'urfirma-ai': {
      title: 'Юридический сайт с AI-консультантом и CRM-контуром',
      role: 'Декомпозиция воронки, проектирование ИИ-ассистента с базой знаний (RAG) и централизованной панели управления.',
      stack: 'Next.js, Supabase, Bitrix24 (интеграция по Webhooks), PostgreSQL',
      result: 'Заявки автоматически квалифицируются и попадают в единую CRM-панель без ручной работы.',
      icon: Workflow,
      colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20 group-hover:border-amber-400/40 group-hover:bg-amber-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] hover:border-amber-500/30',
    },
    ainews: {
      title: 'AI-редакция и автоматизация контента',
      role: 'Проектирование пайплайна сбора тем, адаптации одного материала под форматы 10+ каналов и автопубликации.',
      stack: 'OpenAI API, Claude API, Supabase, Python, Playwright',
      result: 'Команда ведет сетку медиа без рутины копирайтеров. Время выпуска материала сокращено до 60 секунд.',
      icon: Terminal,
      colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:border-emerald-500/30',
    },
    vkads: {
      title: 'CRM-автоматизация рекламного аудита VK Ads',
      role: 'Проектирование контура наблюдения за CPA/CPC и сценариев роботизированного контроля кампаний.',
      stack: 'Python, Playwright, API маркетплейсов (Ozon, Wildberries), Google Sheets API',
      result: 'Ежечасный автомониторинг отклонений от KPI, исключающий неэффективный расход бюджетов.',
      icon: BarChart3,
      colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/20 group-hover:border-rose-400/40 group-hover:bg-rose-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.1)] hover:border-rose-500/30',
    },
    drevo: {
      title: 'Генеалогическая платформа семейных архивов',
      role: 'Проектирование интерфейса бесконечного холста и логики автоматического расчета родственных связей персон.',
      stack: 'ReactFlow, Next.js, TypeScript, Supabase, PostgreSQL',
      result: 'Высокоскоростная отрисовка сложных графов связей (1000+ персон) без просадки производительности.',
      icon: Layers,
      colorClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20 group-hover:border-purple-400/40 group-hover:bg-purple-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:border-purple-500/30',
    },
    'sales-agent': {
      title: 'Автономный ИИ-агент продаж на фрилансе',
      role: 'Проектирование мультиагентного графа LangGraph, RAG-логики поиска кейсов, эмуляции сессий и отправки в Telegram.',
      stack: 'Python 3.13, LangGraph, Pydantic AI, PostgreSQL, pgvector, Langfuse',
      result: 'Стабильная генерация предложений с конверсией 30% в диалог без ручной работы.',
      icon: Bot,
      colorClass: 'text-violet-400 bg-violet-500/10 border-violet-500/20 group-hover:border-violet-400/40 group-hover:bg-violet-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:border-violet-500/30',
    },
    'saas-hub': {
      title: 'Масштабируемая SaaS-экосистема для бизнеса',
      role: 'Проектирование мультиарендной базы данных (Data Isolation), маршрутизации по доменам и ИИ-агентов.',
      stack: 'Next.js, Node.js, Prisma, PostgreSQL, Docker, Server Actions',
      result: 'Запуск новых сайтов в 10 раз быстрее с единой панелью управления и лидогенерации.',
      icon: Layers3,
      colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/20',
      shadowHover: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:border-emerald-500/30',
    },
  }

  const currentContent = roleContent[activeRole]

  // Категоризированный технологический стек
  const techCategories = [
    {
      title: 'AI & Orchestration',
      icon: Brain,
      colorClass: 'text-amber-400 bg-amber-500/5 border-amber-500/10',
      items: ['OpenAI API', 'Claude API', 'Gemini API', 'LangGraph', 'RAG / pgvector'],
    },
    {
      title: 'Frontend & UI Core',
      icon: Code2,
      colorClass: 'text-cyan-400 bg-cyan-500/5 border-cyan-500/10',
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'ReactFlow'],
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      colorClass: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10',
      items: ['PostgreSQL', 'Supabase', 'Docker', 'Vercel', 'Prisma'],
    },
    {
      title: 'Automation & CRM',
      icon: Settings,
      colorClass: 'text-rose-400 bg-rose-500/5 border-rose-500/10',
      items: ['n8n', 'Bitrix24 / amoCRM', 'Telegram Bot API', 'Python', 'Playwright'],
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

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#hero-intro"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-wider text-white transition hover:opacity-90"
          >
            <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 p-1 text-white shadow-[0_0_10px_rgba(245,158,11,0.3)]">
              <Zap className="h-4 w-4" />
            </span>
            <span className="whitespace-nowrap">ILGIZAR AUTOMATION</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Открыт к предложениям
            </span>
            <a
              href={resumeDownloadUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Резюме</span>
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-[0_2px_12px_rgba(245,158,11,0.25)] transition hover:from-amber-400 hover:to-orange-400"
            >
              <MessageCircleMore className="h-3.5 w-3.5" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Wrapper */}
      <div className="mx-auto flex w-full max-w-7xl items-start gap-0 lg:gap-12">

        {/* TOC Sidebar (desktop only) */}
        <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block">
          <nav className="space-y-1 pt-12">
            <p className="mb-4 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-slate-500 px-3">Содержание</p>
            {TOC_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActiveId(s.id)}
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
                  <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                    AI-Native Development / Automation / BA
                  </p>
                </div>

                {/* Interactive Tabs/Role Switcher (Glassmorphic) */}
                <div className="mt-6 sm:mt-8">
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-slate-500 mb-3 sm:mb-4 px-1">Выберите интересующее вас направление:</p>
                  <div className="flex flex-col md:flex-row gap-1.5 sm:gap-2 rounded-2xl bg-white/[0.02] p-1.5 sm:p-2 border border-white/5 backdrop-blur-md">
                    {[
                      { id: 'ai-automation', label: 'AI Automation', icon: Bot },
                      { id: 'business-analyst', label: 'Business Analyst', icon: Search },
                      { id: 'crm-marketing', label: 'CRM & Marketing', icon: TrendingUp },
                    ].map((tab) => {
                      const Icon = tab.icon
                      const active = activeRole === tab.id
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveRole(tab.id as RoleType)}
                          className={`flex items-center justify-center gap-2.5 rounded-xl py-2.5 px-3 sm:py-3 sm:px-4 text-xs font-bold whitespace-nowrap transition-all duration-300 flex-1 ${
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

              {/* Правая колонка с премиальным фото */}
              <div className="flex justify-center lg:justify-end mt-2 lg:mt-0">
                <div>
                  <div className="relative group p-2 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md transition-all duration-500 hover:border-amber-400/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]">
                    {/* Неоновый фон сзади фото, меняющий цвет под роль */}
                    <div
                      className="absolute inset-0 rounded-3xl blur-[40px] opacity-20 -z-10 transition-all duration-500"
                      style={{
                        backgroundColor: activeRole === 'ai-automation'
                          ? '#f59e0b'
                          : activeRole === 'business-analyst'
                            ? '#06b6d4'
                            : '#10b981'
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
                {/* Подсветка активной темы */}
                <div
                  className="absolute top-0 right-0 h-40 w-40 rounded-full blur-[60px] -z-10 transition-colors duration-500"
                  style={{ backgroundColor: activeRole === 'ai-automation' ? 'rgba(245,158,11,0.15)' : activeRole === 'business-analyst' ? 'rgba(6,182,212,0.15)' : 'rgba(16,185,129,0.15)' }}
                />

                <span className="inline-block rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-slate-300 mb-4">
                  {currentContent.badge}
                </span>

                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{currentContent.title}</h3>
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
                    Скачать резюме (.doc)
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
                Практический инструментарий и архитектурные навыки, подтвержденные на реальных кейсах.
              </p>
            </LocalReveal>

            <div className="mt-8 space-y-3">
              {currentContent.strengths.map((item, idx) => (
                <LocalReveal key={item} delay={idx * 50}>
                  <div className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.01] p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.02] hover:translate-x-1">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 mt-0.5">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-xs sm:text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                </LocalReveal>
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
                Каждый проект решает конкретную задачу бизнеса. Проекты отсортированы по релевантности под выбранную вакансию.
              </p>
            </LocalReveal>

            <div className="mt-10 space-y-6">
              {currentContent.casesOrder.map((caseId, idx) => {
                const project = casesData[caseId]
                if (!project) return null
                const Icon = project.icon
                return (
                  <LocalReveal key={caseId} delay={idx * 60}>
                    <div
                      onClick={() => setSelectedCaseId(caseId)}
                      className={`group flex flex-col sm:flex-row gap-5 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.015] to-transparent p-6 transition-all duration-500 shadow-lg cursor-pointer ${project.shadowHover}`}
                    >
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${project.colorClass}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors tracking-wide">
                            {project.title}
                          </h3>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-amber-400 transition-all duration-300 flex items-center gap-1 shrink-0">
                            Подробнее
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                          <strong className="text-slate-200">Направление:</strong> {project.role}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                          <strong className="text-slate-200">Стек:</strong> {project.stack}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400 font-semibold shadow-inner">
                          <Check className="h-3.5 w-3.5 shrink-0" />
                          <span>{project.result}</span>
                        </div>
                      </div>
                    </div>
                  </LocalReveal>
                )
              })}
            </div>
          </section>

          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

          {/* Comparison Section */}
          <section id="comparison" className="scroll-mt-20 py-16 md:py-20">
            <LocalReveal>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-rose-400 mb-2.5">Эффективность</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide">
                AI-Native vs Традиционный подход
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                За счёт глубокой интеграции ИИ в рабочий цикл разработки я закрываю задачи быстрее классических программистов, ускоряя поставку готовых решений.
              </p>
            </LocalReveal>

            <div className="mt-8 space-y-4">
              <div className="hidden md:grid md:grid-cols-[1.2fr_1fr_1.1fr] gap-4 px-5 pb-1 text-[0.65rem] font-bold uppercase tracking-[0.2em]">
                <span className="text-slate-500">Критерий</span>
                <span className="text-slate-400 text-center">Традиционный подход</span>
                <span className="text-amber-400 text-center">AI-Native подход</span>
              </div>
              {[
                {
                  label: 'Сборка MVP / Прототипирование',
                  icon: LayoutDashboard,
                  classic: '2 - 4 недели (минимум)',
                  ai: '2 - 5 дней',
                  aiHighlight: 'быстрее в 5 раз',
                },
                {
                  label: 'Адаптация под изменения',
                  icon: Settings,
                  classic: 'Затяжной рефакторинг кода',
                  ai: 'Быстрая перегенерация',
                  aiHighlight: 'динамично',
                },
                {
                  label: 'Эффективность на человека',
                  icon: TrendingUp,
                  classic: 'Стандартная скорость кодинга',
                  ai: 'Повышена в 3-5 раз',
                  aiHighlight: 'рост в 3-5 раз',
                },
                {
                  label: 'Интеграция ИИ-сценариев',
                  icon: Brain,
                  classic: 'Кастомная разработка с нуля',
                  ai: 'Нативная архитектура',
                  aiHighlight: 'готовые паттерны',
                },
                {
                  label: 'Старт в процессах компании',
                  icon: Workflow,
                  classic: 'Требует длительной раскачки',
                  ai: 'Быстрый запуск по ТЗ',
                  aiHighlight: 'за 24 часа',
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <LocalReveal key={item.label} delay={idx * 50}>
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-5 backdrop-blur-sm transition-all duration-500 hover:border-white/10 hover:bg-white/[0.02] grid md:grid-cols-[1.2fr_1fr_1.1fr] gap-4 items-center">
                      {/* Left: Criterion */}
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 group-hover:text-amber-400 group-hover:border-amber-400/30 transition-all duration-300">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-200 tracking-wide group-hover:text-white transition-colors">{item.label}</h4>
                      </div>

                      {/* Middle: Classic */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center text-xs text-slate-300 flex items-center justify-center gap-2 font-medium">
                        <Clock3 className="h-3.5 w-3.5 text-slate-400" />
                        <span>{item.classic}</span>
                      </div>

                      {/* Right: AI-Native */}
                      <div className="relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-3.5 text-center text-xs text-amber-300 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.03)] group-hover:border-amber-500/40 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.12)] transition-all duration-500">
                        <div className="flex items-center gap-1.5">
                          <Zap className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                          <span>{item.ai}</span>
                        </div>
                        <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/15 text-[0.6rem] font-bold uppercase tracking-wider text-amber-400 border border-amber-500/20 scale-90">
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
                Процесс AI-assisted разработки
              </h2>
              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-400">
                Каждая задача проходит структурированный пайплайн для минимизации ошибок и обеспечения высокой стабильности.
              </p>
            </LocalReveal>

            <div className="relative mt-10">
              <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-amber-500/20 via-cyan-500/10 to-transparent sm:block" />

              <div className="space-y-4 sm:space-y-6">
                {[
                  {
                    step: '01',
                    title: 'Анализ требований бизнеса',
                    text: 'Декомпозирую требования стейкхолдеров до уровня атомарных процессов. Фиксирую в Markdown логику работы, API-методы и структуры БД.',
                    icon: MessageCircleMore,
                  },
                  {
                    step: '02',
                    title: 'Генерация кода & Vibe Coding',
                    text: 'Передаю проработанное ТЗ специализированным ИИ-агентам. Формирую кодовую базу (Next.js, Python), управляя качеством генерации.',
                    icon: Code2,
                  },
                  {
                    step: '03',
                    title: 'Оркестрация n8n & API',
                    text: 'Связываю интерфейс, внешние CRM, базы данных Supabase и Telegram по вебхукам. Настраиваю оркестрацию моделей LLM.',
                    icon: Layers,
                  },
                  {
                    step: '04',
                    title: 'Контроль качества & Тестирование',
                    text: 'Провожу ручное и автоматизированное приемочное тестирование. Ловлю и исправляю ошибки логики, передаю доработки ИИ-кодеру.',
                    icon: Play,
                  },
                  {
                    step: '05',
                    title: 'Деплой в контур компании',
                    text: 'Разворачиваю веб-сервисы в корпоративном контуре (Vercel/Docker), настраиваю логирование для контроля стабильности ИИ-агентов 24/7.',
                    icon: HeartHandshake,
                  },
                ].map((step, idx) => {
                  return (
                    <LocalReveal key={step.step} delay={idx * 60}>
                      <div className="group flex gap-4 sm:gap-6">
                        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-xs font-extrabold text-slate-300 transition-all duration-300 group-hover:border-amber-400/40 group-hover:bg-amber-400/5 group-hover:text-amber-400 shadow-md">
                          {step.step}
                        </div>
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 sm:p-6 transition-all duration-300 hover:bg-white/[0.02] hover:border-white/10 flex-1">
                          <div className="flex items-center gap-2.5">
                            <step.icon className="h-4.5 w-4.5 text-amber-400" />
                            <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">{step.title}</h3>
                          </div>
                          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400 font-normal">{step.text}</p>
                        </div>
                      </div>
                    </LocalReveal>
                  )
                })}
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
                Сгруппированные инструменты разработки и оркестрации систем.
              </p>
            </LocalReveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {techCategories.map((cat, idx) => {
                const CatIcon = cat.icon
                return (
                  <LocalReveal key={cat.title} delay={idx * 60}>
                    <div className="rounded-2xl border border-white/5 bg-white/[0.015] p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.025]">
                      <div className="flex items-center gap-2.5 mb-4">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${cat.colorClass}`}>
                          <CatIcon className="h-4 w-4" />
                        </div>
                        <h4 className="text-sm font-bold text-white tracking-wide">{cat.title}</h4>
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
                {/* Декоративная фоновая сетка */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-10 opacity-30" />
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-amber-500/10 blur-[80px] pointer-events-none -z-10" />
                <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none -z-10" />

                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl tracking-wide max-w-2xl leading-tight">
                  Готов к обсуждению задач и роли в вашей команде
                </h2>
                <p className="mt-4 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-400 font-normal">
                  Свяжитесь со мной в Telegram или напишите на почту — буду рад ответить на вопросы, пройти техническое собеседование или выполнить тестовое задание.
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
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2 font-bold text-slate-400">
              <Zap className="h-4 w-4 text-amber-400" />
              ILGIZAR AUTOMATION
            </span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
            <button onClick={() => setActiveModal('policy')} className="transition hover:text-slate-300">Конфиденциальность</button>
            <button onClick={() => setActiveModal('cookie')} className="transition hover:text-slate-300">Cookie</button>
          </div>
        </div>
      </footer>

      {/* Drawer Details Modal */}
      <CaseDetailsDrawer
        caseData={selectedCaseObj}
        isOpen={selectedCaseId !== null}
        locale="ru"
        onClose={() => setSelectedCaseId(null)}
      />

      {/* Policy / Cookie Modal */}
      <AnimatePresence>
        {activeModal && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setActiveModal(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-300"
            />

            {/* Modal Content Wrapper */}
            <div className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 z-50 pointer-events-none">
              <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden pointer-events-auto rounded-2xl border border-white/10 bg-slate-950/95 p-6 sm:p-8 backdrop-blur-xl shadow-2xl flex flex-col">

                {/* Close button */}
                <button
                  onClick={() => setActiveModal(null)}
                  className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                  aria-label="Закрыть"
                >
                  <X className="h-4 w-4" />
                </button>

                {activeModal === 'policy' ? (
                  <div className="flex flex-col h-full overflow-hidden">
                    <h3 className="text-xl font-bold text-white mb-4 pb-3 border-b border-white/10 shrink-0">Политика конфиденциальности</h3>
                    <div className="space-y-4 text-xs sm:text-sm text-slate-300 overflow-y-auto pr-2 scrollbar-thin flex-1">
                      <p>
                        Настоящая политика обработки персональных данных составлена в соответствии с требованиями Федерального закона от 27.07.2006. №152-ФЗ «О персональных данных» и определяет порядок обработки персональных данных и меры по обеспечению их безопасности Оператором сайта <strong>ilgizar.ru</strong>.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">1. Общие положения</h4>
                      <p>
                        1.1. Оператор ставит важнейшей целью соблюдение прав и свобод человека при обработке его персональных данных, включая защиту прав на неприкосновенность частной жизни.
                      </p>
                      <p>
                        1.2. Настоящая политика применяется ко всей информации, которую Оператор может получить о посетителях веб-сайта <strong>https://ilgizar.ru</strong>.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">2. Основные понятия</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li><strong>Автоматизированная обработка</strong> – обработка данных с помощью средств вычислительной техники.</li>
                        <li><strong>Персональные данные</strong> – любая информация, относящаяся к определенному Пользователю.</li>
                        <li><strong>Пользователь</strong> – любой посетитель веб-сайта.</li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">3. Сбор данных</h4>
                      <p>Мы обрабатываем:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Фамилия, имя, отчество (при наличии).</li>
                        <li>Электронный адрес (e-mail).</li>
                        <li>Номера телефонов и аккаунты в мессенджерах (Telegram).</li>
                        <li>Технические данные (cookie, IP-адреса) через сервисы аналитики.</li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">4. Цели обработки</h4>
                      <p>
                        Цель обработки — оперативная связь, проведение консультаций по автоматизации и предоставление доступа к сервисам сайта. Данные не передаются третьим лицам, за исключением установленных законодательством случаев.
                      </p>
                      <p className="mt-4 pt-3 border-t border-white/5 text-slate-400">
                        По любым вопросам обработки данных обращайтесь на почту: <strong>{CONTACT_EMAIL}</strong>
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full overflow-hidden">
                    <h3 className="text-xl font-bold text-white mb-4 pb-3 border-b border-white/10 shrink-0">Политика использования файлов cookie</h3>
                    <div className="space-y-4 text-xs sm:text-sm text-slate-300 overflow-y-auto pr-2 scrollbar-thin flex-1">
                      <h4 className="text-sm font-bold text-white">1. Что такое cookie</h4>
                      <p>
                        Cookie - это небольшие текстовые файлы, которые сохраняются в вашем браузеере при посещении сайта. Они помогают корректно отображать страницы, обеспечивать базовую безопасность и сохранять настройки.
                      </p>
                      <h4 className="text-sm font-bold text-white mt-4">2. Какие cookie мы используем</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Обязательные технические cookie для функционирования сессий.</li>
                        <li>Функциональные cookie для удобства использования интерфейса.</li>
                        <li>Аналитические cookie для анонимной оценки трафика.</li>
                      </ul>
                      <h4 className="text-sm font-bold text-white mt-4">3. Управление cookie</h4>
                      <p>
                        Вы можете заблокировать или очистить файлы cookie в настройках своего браузера в любой момент. Обратите внимание, что отключение обязательных файлов может нарушить работу интерактивных элементов.
                      </p>
                      <p className="mt-4 pt-3 border-t border-white/5 text-slate-400">
                        Подробнее: <strong>{CONTACT_EMAIL}</strong>
                      </p>
                    </div>
                  </div>
                )}

                {/* Action button */}
                <div className="mt-6 pt-4 border-t border-white/10 flex justify-end shrink-0">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition duration-300"
                  >
                    Я согласен, вернуться
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
