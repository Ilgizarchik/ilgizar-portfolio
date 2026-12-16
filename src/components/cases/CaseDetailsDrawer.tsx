'use client'

import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Mail, Send, Server, Sparkles, X } from 'lucide-react'
import type { CaseStudy } from '@/data/cases'
import { CONTACT_EMAIL, TELEGRAM_URL, type Locale } from '@/lib/site'
import { AnimatedMetric } from '@/components/ui/MotionPrimitives'
import { BeforeAfterShowcase } from './BeforeAfterShowcase'
import { CaseVisualPreview } from './CaseVisualPreview'
import { TechBadge } from './TechBadge'

interface CaseDetailsDrawerProps {
  caseData: CaseStudy | null
  isOpen: boolean
  onClose: () => void
  locale?: Locale
}

const DRAWER_COPY: Record<
  Locale,
  {
    closeLabel: string
    problem: string
    solution: string
    results: string
    tech: string
    architecture: string
    ctaTitle: string
    ctaText: string
    telegram: string
    email: string
  }
> = {
  ru: {
    closeLabel: 'Закрыть',
    problem: 'Задача и контекст',
    solution: 'Что собрано в системе',
    results: 'Ключевые показатели',
    tech: 'Технологический стек',
    architecture: 'Архитектура и инженерные решения',
    ctaTitle: 'Хотите разобрать этот кейс на собеседовании?',
    ctaText:
      'Покажу схемы архитектуры, структуру БД и ключевые узлы кода на созвоне. При необходимости подниму рабочий прототип на демо-стенде к встрече.',
    telegram: 'Написать в Telegram',
    email: 'Написать на почту',
  },
  en: {
    closeLabel: 'Close',
    problem: 'Problem & Context',
    solution: 'System Implementation',
    results: 'Key Metrics',
    tech: 'Tech Stack',
    architecture: 'Architecture & Engineering Decisions',
    ctaTitle: 'Want to review this case live on an interview call?',
    ctaText:
      'I can walk through architecture diagrams, DB schemas, and key runtime modules on our call, or spin up a live demo environment beforehand.',
    telegram: 'Message on Telegram',
    email: 'Send Email',
  },
}

export function CaseDetailsDrawer({
  caseData,
  isOpen,
  onClose,
  locale = 'ru',
}: CaseDetailsDrawerProps) {
  const copy = DRAWER_COPY[locale]
  const dialogRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // Сбрасываем скролл при открытии нового кейса
  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = 0
    }
  }, [isOpen, caseData?.id])

  // Блокируем скролл, удерживаем фокус внутри диалога и возвращаем фокус при закрытии
  useEffect(() => {
    if (!isOpen) return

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
        onCloseRef.current()
        return
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null)

        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    return () => {
      window.cancelAnimationFrame(focusFrame)
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      window.removeEventListener('keydown', handleKeyDown)
      if (
        previouslyFocused &&
        previouslyFocused.isConnected &&
        typeof previouslyFocused.focus === 'function'
      ) {
        previouslyFocused.focus()
      }
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && caseData && (
        <motion.div
          key="case-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md"
        />
      )}

      {isOpen && caseData && (
        <motion.div
          key="case-drawer-panel"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-drawer-title"
          initial={{ x: '100%', opacity: 0.6 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{
            x: '100%',
            opacity: 0,
            transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
          }}
          transition={{ type: 'spring', damping: 32, stiffness: 280 }}
          className="fixed top-0 right-0 z-[60] flex h-full w-full flex-col border-l border-white/10 bg-[#050914] shadow-2xl md:w-[680px] lg:w-[760px]"
        >
          {/* Постоянная липкая верхняя панель */}
          <div className="sticky top-0 z-30 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-slate-950/95 px-4 py-3.5 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: caseData.accentHex }}
              />
              <span className="min-w-0 truncate font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
                {caseData.shortTitle}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-amber-400/40 hover:bg-amber-400/15 hover:text-amber-300 cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>{copy.closeLabel}</span>
            </button>
          </div>

          {/* Прокручиваемое содержимое кейса */}
          <div ref={scrollRef} className="scrollbar-thin flex-1 overflow-y-auto overscroll-contain">
            {/* Шапка кейса с живой архитектурной визуализацией */}
            <div className="relative flex min-h-[210px] flex-col justify-end overflow-hidden border-b border-white/[0.08] p-6 pb-7 sm:p-8">
              <div className="pointer-events-none absolute inset-0">
                <CaseVisualPreview project={caseData} variant="drawer" />
              </div>

              <div className="relative z-10">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-md">
                    {caseData.isFlagship && <Sparkles className="h-3 w-3 text-amber-400" />}
                    {caseData.category}
                  </span>
                </div>
                <h2
                  id="case-drawer-title"
                  className="font-display text-2xl font-extrabold leading-tight text-white md:text-3xl"
                >
                  {caseData.title}
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {caseData.description}
                </p>
              </div>
            </div>

            {/* Основной контент */}
            <div className="space-y-8 p-5 sm:p-8">
              {/* Анимированная лента ключевых KPI */}
              <section aria-label={copy.results}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {caseData.results.map((result, idx) => (
                    <motion.div
                      key={result.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, delay: idx * 0.07 }}
                      className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-slate-900/65 p-4 text-center linear-specular"
                    >
                      <div
                        className={`font-mono text-xl sm:text-[21px] font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r ${caseData.accentColor}`}
                      >
                        <AnimatedMetric value={result.value} triggerKey={`${caseData.id}-${idx}`} />
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-slate-400 leading-snug">
                        {result.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Интерактивный блок «До и После внедрения ИИ» + «Схема контура» */}
              <BeforeAfterShowcase caseData={caseData} locale={locale} />

              {/* Задача и контекст */}
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 }}
              >
                <div className="mb-3 flex items-center gap-2.5 text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <h3 className="font-display text-lg font-bold text-white">{copy.problem}</h3>
                </div>
                <p className="rounded-2xl border border-amber-400/20 bg-amber-500/[0.06] p-5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
                  {caseData.problem}
                </p>
              </motion.section>

              {/* Что реализовано */}
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.16 }}
              >
                <div className="mb-4 flex items-center gap-2.5 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold text-white">{copy.solution}</h3>
                </div>
                <ul className="space-y-3">
                  {caseData.solution.map((item, idx) => {
                    const [headline, ...rest] = item.split(': ')
                    return (
                      <motion.li
                        key={headline}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.18 + idx * 0.06 }}
                        className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-slate-900/55 p-4 sm:p-5"
                      >
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                        <div className="text-sm leading-relaxed">
                          <strong className="mb-1 block font-semibold text-white">{headline}</strong>
                          <span className="text-slate-300">{rest.join(': ')}</span>
                        </div>
                      </motion.li>
                    )
                  })}
                </ul>
              </motion.section>

              {/* Технологический стек и архитектура */}
              <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/90 p-5 sm:p-6 linear-specular">
                <div className="pointer-events-none absolute top-2 right-2 opacity-[0.04]">
                  <Server className="h-32 w-32" />
                </div>
                <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Server className="h-4.5 w-4.5 text-cyan-400" />
                  {copy.tech}
                </h3>
                <div className="mb-6 flex flex-wrap gap-2">
                  {caseData.technologies.map((tech) => (
                    <TechBadge key={tech} technology={tech} />
                  ))}
                </div>
                <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {copy.architecture}
                </h4>
                <ul className="space-y-2.5">
                  {caseData.architectureOptions.map((opt) => (
                    <li
                      key={opt}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-slate-900/75 p-3 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200"
                    >
                      <span className="shrink-0 text-amber-400">{'->'}</span>
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Финальный CTA внутри кейса */}
              <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-950 p-6 linear-specular">
                <h3 className="font-display text-lg font-bold text-white">{copy.ctaTitle}</h3>
                <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-300">{copy.ctaText}</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
                  >
                    <Send className="h-4 w-4" />
                    {copy.telegram}
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.1]"
                  >
                    <Mail className="h-4 w-4 text-cyan-400" />
                    {copy.email}
                  </a>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
