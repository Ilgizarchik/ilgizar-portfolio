'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AudioLines,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  GitFork,
  Globe,
  GraduationCap,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  MessageCircleMore,
  Newspaper,
  Play,
  SearchCheck,
  Workflow,
} from 'lucide-react'
import { CookieConsentMetrika } from '@/components/CookieConsentMetrika'
import { HeroPortrait } from './HeroPortrait'
import { useWinter } from './seasonal/useWinter'
import { AssistantMark } from './AssistantMark'
import { IntegrationProcess } from '@/components/IntegrationProcess'
import { StrengthsShowcase } from '@/components/StrengthsShowcase'
import { TeamValueMatrix } from '@/components/TeamValueMatrix'
import { TechStackMatrix } from '@/components/TechStackMatrix'
import { CaseBentoCard } from '@/components/cases/CaseBentoCard'

const ConstellationCanvas = dynamic(
  () => import('@/components/ui/ConstellationCanvas').then((m) => m.ConstellationCanvas),
  { ssr: false }
)
const PortfolioChat = dynamic(
  () => import('./PortfolioChat').then((m) => m.PortfolioChat),
  { ssr: false }
)
const CaseDetailsDrawer = dynamic(
  () => import('@/components/cases/CaseDetailsDrawer').then((m) => m.CaseDetailsDrawer),
  { ssr: false }
)
const LegalModal = dynamic(
  () => import('@/components/LegalModal').then((m) => m.LegalModal),
  { ssr: false }
)
const Garland = dynamic(() => import('./seasonal').then((m) => m.Garland), { ssr: false })
const Hat = dynamic(() => import('./seasonal').then((m) => m.Hat), { ssr: false })
const NetworkTree = dynamic(() => import('./seasonal').then((m) => m.NetworkTree), { ssr: false })
const Snow = dynamic(() => import('./seasonal').then((m) => m.Snow), { ssr: false })
const WinterToggle = dynamic(() => import('./seasonal').then((m) => m.WinterToggle), { ssr: false })
import {
  Reveal,
  ScrollProgressBar,
  ScrollTimelineTrack,
  SpotlightCard,
} from '@/components/ui/MotionPrimitives'
import { CASES_DATA_BY_LOCALE, type CaseStudy } from '@/data/cases'
import { buildHrBrief, UI_COPY, type RoleType } from '@/data/i18n'
import {
  CONTACT_EMAIL,
  DEFAULT_ROLE,
  LOCALE_STORAGE_KEY,
  MAX_URL,
  parseRoleParam,
  resolveClientLocale,
  resolveClientRole,
  ROLE_ORDER,
  SOCIAL_PROFILES,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  type Locale,
} from '@/lib/site'
import {
  trackContactClick,
  trackOpenCase,
  trackScrollToCases,
  type CaseOpenSource,
} from '@/lib/metrika'

const resumeDownloadUrl = '/files/resume-ilgizar-mukhamadiev.pdf'

const ROLE_ICONS: Record<RoleType, React.ComponentType<{ className?: string }>> = {
  'ai-automation': Workflow,
  'ai-builder': Code2,
}

const ROLE_CONSTELLATION_COLORS: Record<
  RoleType,
  { primary: readonly [number, number, number]; accent: readonly [number, number, number] }
> = {
  'ai-automation': { primary: [56, 189, 248], accent: [251, 191, 36] },
  'ai-builder': { primary: [34, 211, 238], accent: [129, 140, 248] },
}

const SECTION_IDS = [
  'hero-intro',
  'strengths',
  'cases',
  'experience',
  'comparison',
  'process',
  'tech-stack',
] as const

const PROCESS_STEP_ICONS = {
  message: MessageCircleMore,
  code: Code2,
  layers: Layers,
  play: Play,
  handshake: HeartHandshake,
} as const

const CASE_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>
    colorClass: string
    spotlightColor: string
  }
> = {
  ainews: {
    icon: Newspaper,
    colorClass: 'text-amber-300 bg-slate-950/85 border-amber-400/35',
    spotlightColor: 'rgba(245, 158, 11, 0.16)',
  },
  medbot: {
    icon: AudioLines,
    colorClass: 'text-cyan-300 bg-slate-950/85 border-cyan-400/35',
    spotlightColor: 'rgba(34, 211, 238, 0.15)',
  },
  'sales-agent': {
    icon: SearchCheck,
    colorClass: 'text-violet-300 bg-slate-950/85 border-violet-400/35',
    spotlightColor: 'rgba(167, 139, 250, 0.15)',
  },
  'saas-hub': {
    icon: Globe,
    colorClass: 'text-emerald-300 bg-slate-950/85 border-emerald-400/35',
    spotlightColor: 'rgba(52, 211, 153, 0.15)',
  },
  'urfirma-ai': {
    icon: Workflow,
    colorClass: 'text-amber-200 bg-slate-950/85 border-amber-300/35',
    spotlightColor: 'rgba(251, 191, 36, 0.15)',
  },
  drevo: {
    icon: GitFork,
    colorClass: 'text-teal-300 bg-slate-950/85 border-teal-400/35',
    spotlightColor: 'rgba(45, 212, 191, 0.15)',
  },
}

let pendingScroll: AbortController | undefined

function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

  const { hash } = event.currentTarget
  const isHeroTarget = hash === '' || hash === '#hero-intro'
  const targetId = isHeroTarget ? 'hero-intro' : hash.slice(1)
  const section = document.getElementById(targetId)
  if (!section) return

  event.preventDefault()
  if (isHeroTarget) {
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
  } else if (window.location.hash !== hash) {
    window.history.pushState(null, '', hash)
  }
  section.focus({ preventScroll: true })
  pendingScroll?.abort()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    section.scrollIntoView({ behavior: 'instant' })
    return
  }

  const controller = new AbortController()
  pendingScroll = controller
  const stop = () => controller.abort()
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'hashchange']) {
    window.addEventListener(type, stop, { passive: true, signal: controller.signal })
  }

  const start = window.scrollY
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  const distance = Math.max(0, start + section.getBoundingClientRect().top - margin) - start
  const started = performance.now()
  const step = (now: number) => {
    if (controller.signal.aborted || !section.isConnected) return stop()
    const progress = Math.min(1, Math.max(0, (now - started) / 650))
    const eased = progress * progress * (3 - 2 * progress)
    window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
    if (progress < 1) requestAnimationFrame(step)
    else stop()
  }
  requestAnimationFrame(step)
}

export function PortfolioView() {
  const winter = useWinter()
  const [decorReady, setDecorReady] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMounted, setChatMounted] = useState(false)
  const [caseDrawerMounted, setCaseDrawerMounted] = useState(false)
  const [legalModalMounted, setLegalModalMounted] = useState(false)
  const [locale, setLocale] = useState<Locale>('ru')
  const [activeRole, setActiveRole] = useState<RoleType>(DEFAULT_ROLE)
  const [copyBriefStatus, setCopyBriefStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const [showAllCases, setShowAllCases] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero-intro')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<'policy' | 'cookie' | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const copyRequestIdRef = useRef(0)
  const heroTabRefs = useRef<Partial<Record<RoleType, HTMLButtonElement | null>>>({})
  const experienceListRef = useRef<HTMLDivElement>(null)
  const [experienceActiveIdx, setExperienceActiveIdx] = useState(0)
  const processListRef = useRef<HTMLDivElement>(null)
  const [processActiveIdx, setProcessActiveIdx] = useState(0)
  const casesHeaderRef = useRef<HTMLDivElement>(null)
  const casesViewedRef = useRef(false)
  const trackedCaseIdRef = useRef<string | null>(null)
  const activeRoleRef = useRef<RoleType>(activeRole)
  const localeRef = useRef<Locale>(locale)

  useEffect(() => {
    activeRoleRef.current = activeRole
  }, [activeRole])

  useEffect(() => {
    localeRef.current = locale
  }, [locale])

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setDecorReady(true), { timeout: 1200 })
      return () => win.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(() => setDecorReady(true), 700)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (chatOpen) setChatMounted(true)
  }, [chatOpen])

  useEffect(() => {
    if (selectedCaseId !== null) setCaseDrawerMounted(true)
  }, [selectedCaseId])

  useEffect(() => {
    if (activeModal !== null) setLegalModalMounted(true)
  }, [activeModal])

  const resetCopyStatus = useCallback(() => {
    copyRequestIdRef.current += 1
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = null
    }
    setCopyBriefStatus('idle')
  }, [])

  useEffect(() => {
    const syncFromLocation = () => {
      const resolvedLocale = resolveClientLocale()
      const resolvedRole = resolveClientRole()
      localeRef.current = resolvedLocale
      activeRoleRef.current = resolvedRole
      setLocale(resolvedLocale)
      setActiveRole(resolvedRole)
      document.documentElement.lang = resolvedLocale
      document.title = UI_COPY[resolvedLocale].documentTitle

      try {
        const url = new URL(window.location.href)
        let changed = false

        if (url.searchParams.has('role')) {
          const parsedRole = parseRoleParam(url.searchParams.get('role'))
          if (parsedRole) {
            if (url.searchParams.get('role') !== parsedRole) {
              url.searchParams.set('role', parsedRole)
              changed = true
            }
          } else {
            url.searchParams.delete('role')
            changed = true
          }
        }

        if (url.searchParams.has('lang')) {
          const rawLang = url.searchParams.get('lang')
          const normalizedLang = rawLang?.trim().toLowerCase()
          if (normalizedLang === 'en') {
            if (rawLang !== 'en') {
              url.searchParams.set('lang', 'en')
              changed = true
            }
          } else {
            url.searchParams.delete('lang')
            changed = true
          }
        }

        if (url.hash === '#hero-intro') {
          url.hash = ''
          changed = true
        }

        if (changed) {
          const nextUrl = `${url.pathname}${url.search}${url.hash}`
          window.history.replaceState(null, '', nextUrl)
        }
      } catch {
        // Ignore URL / history errors
      }
    }

    syncFromLocation()
    window.addEventListener('popstate', syncFromLocation)

    return () => {
      window.removeEventListener('popstate', syncFromLocation)
      copyRequestIdRef.current += 1
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
        copyTimerRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    const targetTitle = UI_COPY[locale].documentTitle
    document.documentElement.lang = locale
    document.title = targetTitle
    const rafId = window.requestAnimationFrame(() => {
      if (document.title !== targetTitle) document.title = targetTitle
    })
    const timerId = window.setTimeout(() => {
      if (document.title !== targetTitle) document.title = targetTitle
    }, 250)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timerId)
    }
  }, [locale])

  const handleRoleChange = useCallback(
    (nextRole: RoleType) => {
      setActiveRole(nextRole)
      resetCopyStatus()
      try {
        const url = new URL(window.location.href)
        url.searchParams.set('role', nextRole)
        const nextUrl = `${url.pathname}${url.search}${url.hash}`
        window.history.replaceState(null, '', nextUrl)
      } catch {
        // Ignore history errors
      }
    },
    [resetCopyStatus]
  )

  const handleLocaleChange = useCallback(
    (nextLocale: Locale) => {
      setLocale(nextLocale)
      resetCopyStatus()
      document.documentElement.lang = nextLocale
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale)
      } catch {
        // Ignore storage errors
      }
      try {
        const url = new URL(window.location.href)
        if (nextLocale === 'en') {
          url.searchParams.set('lang', 'en')
        } else {
          url.searchParams.delete('lang')
        }
        const nextUrl = `${url.pathname}${url.search}${url.hash}`
        window.history.replaceState(null, '', nextUrl)
      } catch {
        // Ignore history errors
      }
    },
    [resetCopyStatus]
  )

  const handleHeroTabKeyDown = useCallback(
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
      handleRoleChange(nextRole)
      heroTabRefs.current[nextRole]?.focus()
    },
    [handleRoleChange]
  )

  const handleCopyHrBrief = useCallback(async () => {
    const requestId = ++copyRequestIdRef.current
    const text = buildHrBrief(locale, activeRole)
    let copied = false

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        copied = true
      }
    } catch {
      copied = false
    }

    if (copyRequestIdRef.current !== requestId) {
      return
    }

    if (!copied && typeof document !== 'undefined') {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.top = '-9999px'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      try {
        textarea.focus({ preventScroll: true })
        textarea.select()
        textarea.setSelectionRange(0, text.length)
        copied = document.execCommand('copy')
      } catch {
        copied = false
      } finally {
        textarea.remove()
      }
    }

    if (copyRequestIdRef.current !== requestId) {
      return
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    setCopyBriefStatus(copied ? 'copied' : 'error')
    copyTimerRef.current = window.setTimeout(() => {
      if (copyRequestIdRef.current === requestId) {
        setCopyBriefStatus('idle')
        copyTimerRef.current = null
      }
    }, 2500)
  }, [activeRole, locale])

  const returnToChat = useRef(false)
  const caseOrigin = useRef('')
  const openCase = useCallback((id: string, source: CaseOpenSource = 'cases_grid') => {
    if (!CASES_DATA_BY_LOCALE.ru.some(item=>item.id===id)) return
    caseOrigin.current = window.location.hash
    trackedCaseIdRef.current = id
    trackOpenCase(id, source, activeRoleRef.current, localeRef.current)
    window.history.pushState({portfolioCase:id}, '', '#' + id)
    setSelectedCaseId(id)
  }, [])
  const closeCase = useCallback(() => {
    trackedCaseIdRef.current = null
    setSelectedCaseId(null)
    if (returnToChat.current) setChatOpen(true)
    returnToChat.current = false
    caseOrigin.current = ''
  }, [])
  const handleCloseDrawer = useCallback(() => {
    if (window.history.state?.portfolioCase === selectedCaseId) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', location.pathname + location.search + caseOrigin.current)
    closeCase()
  }, [selectedCaseId, closeCase])

  useEffect(() => {
    function syncCase() {
      const id = window.location.hash.slice(1)
      if (CASES_DATA_BY_LOCALE.ru.some(item=>item.id===id)) {
        if (trackedCaseIdRef.current !== id) {
          trackedCaseIdRef.current = id
          trackOpenCase(id, 'direct_hash', activeRoleRef.current, localeRef.current)
        }
        setChatOpen(false)
        setSelectedCaseId(id)
      } else closeCase()
    }
    syncCase()
    window.addEventListener('hashchange',syncCase)
    return () => window.removeEventListener('hashchange',syncCase)
  },[closeCase])

  useEffect(() => {
    const target = casesHeaderRef.current
    if (!target || casesViewedRef.current || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !casesViewedRef.current) {
          casesViewedRef.current = true
          trackScrollToCases(activeRoleRef.current, localeRef.current)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const handleCloseLegalModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  const copy = UI_COPY[locale]
  const localizedCases = CASES_DATA_BY_LOCALE[locale]
  const casesById: Record<string, CaseStudy> = Object.fromEntries(
    localizedCases.map((item) => [item.id, item])
  )
  const allCaseIds = localizedCases.map((c) => c.id)

  const currentContent = copy.roles[activeRole]
  const constellationColors = ROLE_CONSTELLATION_COLORS[activeRole]
  const selectedCaseObj = selectedCaseId ? casesById[selectedCaseId] || null : null

  const displayedCaseIds = showAllCases
    ? [
        ...currentContent.casesOrder,
        ...allCaseIds.filter((id) => !currentContent.casesOrder.includes(id)),
      ]
    : currentContent.casesOrder

  // Точный scroll-spy с учетом шапки, #hash и низа страницы
  useEffect(() => {
    const updateActiveSection = () => {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.75)
      if (window.scrollY < 80) {
        setActiveId(SECTION_IDS[0])
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActiveId(SECTION_IDS[SECTION_IDS.length - 1])
        return
      }

      const activationLine = Math.min(Math.max(window.innerHeight * 0.3, 150), 260)
      let currentActiveId: string = SECTION_IDS[0]

      for (const sectionId of SECTION_IDS) {
        const el = document.getElementById(sectionId)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= activationLine) {
          currentActiveId = sectionId
        }
      }

      setActiveId(currentActiveId)
    }

    const handleHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '')
      if (hashId && SECTION_IDS.some((id) => id === hashId)) {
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
            className="absolute inset-0 bg-tech-grid opacity-20"
            style={{
              maskImage: 'radial-gradient(ellipse 85% 55% at 50% 0%, #000 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 55% at 50% 0%, #000 35%, transparent 100%)',
            }}
          />
          {decorReady && (
            <ConstellationCanvas
              primaryRgb={constellationColors.primary}
              accentRgb={constellationColors.accent}
            />
          )}
          <div
            className="absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[140px] opacity-15 transition-colors duration-700"
            style={{ backgroundColor: currentContent.accentHex }}
          />
          <div className="absolute top-[45%] left-[4%] h-[360px] w-[360px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
          <div className="absolute bottom-[10%] right-[6%] h-[360px] w-[360px] rounded-full bg-emerald-500/[0.05] blur-[140px]" />
          {decorReady && winter.active && <Snow />}
        </div>

        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#030712]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
            <a
              href="/"
              onClick={scrollToSection}
              className="relative inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition hover:opacity-90"
            >
              {decorReady && winter.active && <span className="absolute left-0 size-8"><Hat /></span>}
              <img
                src="/brand-logo.svg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <span className="sr-only sm:not-sr-only font-display">{copy.brandName}</span>
            </a>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              <span className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 lg:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {copy.header.openToOffers}
              </span>

              {decorReady && winter.available && <WinterToggle winter={winter} lang={locale} />}
              <div
                role="group"
                aria-label={copy.header.localeSwitchAria}
                className="inline-flex shrink-0 items-center rounded-lg border border-white/10 bg-slate-900/85 p-0.5 font-mono text-[11px] font-bold"
              >
                {(['ru', 'en'] as const).map((lang) => {
                  const active = locale === lang
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleLocaleChange(lang)}
                      aria-pressed={active}
                      style={{ backgroundColor: 'transparent' }}
                      className={`relative rounded-md px-2 py-1 uppercase cursor-pointer ${
                        active ? 'font-extrabold text-slate-950' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="header-locale-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md bg-amber-400"
                        />
                      )}
                      <span
                        className={`relative z-10 ${active ? 'text-slate-950' : 'text-slate-400'}`}
                      >
                        {lang}
                      </span>
                    </button>
                  )
                })}
              </div>

              <a
                href={resumeDownloadUrl}
                download
                aria-label={copy.header.resumePdfAria}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08] sm:px-3"
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                <span className="hidden sm:inline">{copy.header.resumePdfLabel}</span>
              </a>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('telegram', 'header', locale)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-2.5 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 sm:px-3"
              >
                <MessageCircleMore className="h-3.5 w-3.5 shrink-0" />
                <span>{copy.header.telegramLabel}</span>
              </a>

              <a
                href={MAX_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('max', 'header', locale)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-400/35 bg-sky-500/15 px-2.5 py-1.5 text-xs font-bold text-sky-200 transition hover:border-sky-300/60 hover:bg-sky-500/25 hover:text-white sm:px-3"
              >
                <MessageCircleMore className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                <span>{copy.header.maxLabel}</span>
              </a>
            </div>
          </div>
          {decorReady && winter.active && <Garland />}
        </header>

        {/* Main Layout */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start gap-0 lg:gap-12">
          {/* Desktop Sticky TOC */}
          <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block pl-8">
            <nav aria-label={copy.toc.navAria} className="space-y-1 pt-10">
              <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {copy.toc.title}
              </p>
              {copy.toc.sections.map((s) => {
                const isActive = activeId === s.id
                return (
                  <a
                    key={s.id}
                    href={s.id === 'hero-intro' ? '/' : `#${s.id}`}
                    onClick={(event) => {
                      scrollToSection(event)
                      if (event.defaultPrevented) setActiveId(s.id)
                    }}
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
                      className={`relative z-10 font-mono text-[11px] ${
                        isActive ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {s.code}
                    </span>
                    <span className="relative z-10 truncate">{s.label}</span>
                  </a>
                )
              })}

              {/* Быстрая карточка локации и статуса под оглавлением */}
              <div className="mt-6 rounded-xl border border-white/[0.07] bg-slate-900/75 p-3.5 text-xs leading-relaxed text-slate-400">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                  {copy.toc.formatLabel}
                </div>
                <div className="mt-1 font-medium text-slate-200">{copy.toc.formatLocation}</div>
                <div className="mt-0.5 text-slate-400">{copy.toc.formatEmployment}</div>
              </div>
            </nav>
          </aside>

          {/* Content Area */}
          <main className="min-w-0 flex-1 px-4 pb-24 sm:px-6 lg:px-0 lg:pr-8">
            {/* 01. HERO SECTION */}
            <section
              id="hero-intro"
              tabIndex={-1}
              className="scroll-mt-20 pt-6 sm:pt-9 lg:pt-7"
            >
              <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 lg:items-end lg:gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div className="contents lg:block lg:min-w-0">
                  <div className="contents lg:block">
                    <div className="col-span-2 inline-flex max-w-full justify-self-start items-start gap-2 rounded-2xl border border-white/10 bg-slate-900/75 px-3.5 py-2 text-xs text-slate-300 backdrop-blur-md sm:items-center sm:rounded-full sm:py-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400 sm:mt-0" />
                      <span className="leading-snug">{copy.hero.locationBadge}</span>
                    </div>

                    <h1 className="mt-5 font-display text-[clamp(28px,8vw,40px)] leading-tight font-bold tracking-[-0.015em] text-slate-50 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                      {copy.hero.name}
                    </h1>

                    <p className="col-span-2 mt-3 text-base font-medium text-slate-200 sm:text-xl">
                      {copy.hero.subtitle}
                    </p>
                  </div>

                  {/* Интерактивный Role Switcher с плавным layoutId-переключением */}
                  <div className="col-span-2 mt-6">
                    <p className="mb-2.5 text-xs font-medium tracking-[0.02em] text-slate-300">
                      {copy.hero.roleSwitchPrompt}
                    </p>
                    <div
                      role="tablist"
                      aria-label={copy.hero.roleTablistAria}
                      className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-slate-900/75 p-1.5 backdrop-blur-md sm:flex-row"
                    >
                      {ROLE_ORDER.map((roleId, idx) => {
                        const Icon = ROLE_ICONS[roleId]
                        const active = activeRole === roleId
                        return (
                          <button
                            key={roleId}
                            ref={(el) => {
                              heroTabRefs.current[roleId] = el
                            }}
                            id={`hero-role-tab-${roleId}`}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-controls="hero-role-panel"
                            tabIndex={active ? 0 : -1}
                            onClick={() => handleRoleChange(roleId)}
                            onKeyDown={(event) => handleHeroTabKeyDown(event, idx)}
                            className={`relative flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-center text-xs leading-snug font-bold transition-colors cursor-pointer sm:py-3 xl:px-4 xl:whitespace-nowrap ${
                              active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="active-role-pill"
                                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                className="absolute inset-0 rounded-xl"
                                style={{
                                  background:
                                    activeRole === 'ai-automation'
                                      ? '#ffb51b'
                                      : '#55cffa',
                                }}
                              />
                            )}
                            <Icon
                              className={`relative z-10 h-4 w-4 shrink-0 ${
                                active ? 'text-slate-950' : 'text-slate-400'
                              }`}
                            />
                            <span className="relative z-10">{copy.roles[roleId].tabLabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Фотография в Linear-рамке */}
                <div className="col-start-2 row-start-2 mt-5 lg:row-start-1 lg:mt-0">
                  <div className="group relative">
                    <div
                      className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-10 blur-[42px] transition-colors duration-700"
                      style={{ backgroundColor: currentContent.accentHex }}
                    />
                    <HeroPortrait alt={copy.hero.photoAlt} badge={currentContent.photoBadge} ru={locale === 'ru'} />
                  </div>
                </div>
              </div>

              {/* Динамическая карточка роли */}
              <SpotlightCard
                id="hero-role-panel"
                role="tabpanel"
                aria-labelledby={`hero-role-tab-${activeRole}`}
                spotlightColor={`${currentContent.accentHex}24`}
                className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/55 p-5 sm:p-7 lg:mt-[18px] lg:px-6 lg:py-5"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeRole}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="relative z-10"
                  >
                    <h2 className="font-display text-xl font-semibold text-slate-50 sm:text-[26px]">
                      {currentContent.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-200 sm:text-base">
                      {currentContent.description}
                    </p>
                    {currentContent.aiToolkit && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cyan-300/90">
                          {currentContent.aiToolkit.label}:
                        </span>
                        {currentContent.aiToolkit.items.map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-medium text-cyan-100"
                          >
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Основные действия */}
                <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                  <a
                    href={currentContent.hhResumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={currentContent.hhButtonAria}
                    title={currentContent.hhButtonAria}
                    className="inline-flex min-h-11 sm:min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-400 px-2 text-xs font-extrabold text-slate-950 transition duration-300 hover:bg-amber-300 sm:text-sm"
                  >
                    <Briefcase className="h-4 w-4 shrink-0" />
                    {copy.hero.hhButton}
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyHrBrief}
                    aria-label={locale === 'ru' ? 'Скопировать бриф для HR' : 'Copy HR Brief'}
                    title={locale === 'ru' ? 'Скопировать бриф для HR' : 'Copy HR Brief'}
                    aria-live="polite"
                    className={`inline-flex min-h-11 sm:min-h-12 shrink-0 items-center justify-center gap-2 text-center rounded-xl border px-2 text-xs font-bold transition duration-300 cursor-pointer sm:text-sm ${
                      copyBriefStatus === 'copied'
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 shadow-[0_0_20px_rgba(52,211,153,0.18)]'
                        : copyBriefStatus === 'error'
                          ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                          : 'border-white/12 bg-white/[0.04] text-slate-100 hover:border-amber-400/45 hover:bg-white/[0.09]'
                    }`}
                  >
                    {copyBriefStatus === 'copied' ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-amber-300" />
                    )}
                    {copyBriefStatus === 'copied'
                      ? copy.hero.copyBriefCopied
                      : copyBriefStatus === 'error'
                        ? copy.hero.copyBriefFailed
                        : copy.hero.copyBriefButton}
                  </button>
                  <a
                    href={resumeDownloadUrl}
                    download
                    className="inline-flex min-h-11 sm:min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-2 text-xs font-bold text-slate-100 transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.09] sm:text-sm"
                  >
                    <Download className="h-4 w-4 shrink-0 text-cyan-400" />
                    {copy.hero.pdfButton}
                  </a>
                  <a
                    href="#cases"
                    onClick={scrollToSection}
                    className="inline-flex min-h-11 sm:min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.08] bg-transparent px-2 text-xs font-semibold text-slate-300 transition hover:border-white/20 hover:text-white sm:text-sm"
                  >
                    {copy.hero.casesButton}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>
                <button type="button" onClick={() => setChatOpen(true)}
                  className="relative z-10 mt-4 flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 cursor-pointer">
                  <AssistantMark size={23} />
                  {locale === 'ru' ? 'Обсудить задачу или проект с AI' : 'Discuss a task or project with AI'}
                  <ArrowUpRight size={16} />
                </button>
              </SpotlightCard>

              <ul className="mt-7 grid gap-3 border-y border-white/15 py-5 sm:mt-8 sm:py-6 md:flex md:items-center md:justify-between lg:mt-[18px] lg:py-4">
                {copy.hero.telemetry.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 text-sm text-slate-200 xl:text-[15px]">
                    <strong className="w-28 shrink-0 whitespace-nowrap font-display text-xl sm:text-2xl tracking-tight text-amber-400 md:w-auto xl:text-[28px]">
                      {item.value}
                    </strong>
                    {item.label}
                  </li>
                ))}
              </ul>
            </section>

            {/* 02. STRENGTHS SECTION */}
            <section id="strengths" className="scroll-mt-20 py-14 md:py-18 lg:pt-11">
              <StrengthsShowcase
                onOpenCase={(id) => openCase(id, 'strengths')}
                activeRole={activeRole}
                onRoleChange={handleRoleChange}
                locale={locale}
              />
              {activeRole === 'ai-automation' && <IntegrationProcess locale={locale} />}
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 03. CASES BENTO GRID SECTION */}
            <section id="cases" tabIndex={-1} className="scroll-mt-20 py-14 md:py-18">
              <div ref={casesHeaderRef}>
              <Reveal>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-400">
                      {copy.casesSection.eyebrow}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                      {copy.casesSection.heading}
                    </h2>
                    <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                      {copy.casesSection.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllCases((prev) => !prev)}
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/12 bg-slate-900/75 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300 cursor-pointer sm:self-end"
                  >
                    {showAllCases ? copy.casesSection.showRoleFocus : copy.casesSection.showAll}
                  </button>
                </div>
              </Reveal>
              </div>

              <LayoutGroup>
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {displayedCaseIds.map((caseId, idx) => {
                    const project = casesById[caseId]
                    const visual = CASE_VISUALS[caseId]
                    if (!project || !visual) return null

                    // Флагман всегда на 2 колонки; при показе всех 6 кейсов последний элемент тоже растягиваем на 2 колонки, чтобы сетка была ровной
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
                        onOpen={(id) => openCase(id, 'cases_grid')}
                        featured={isFeatured}
                        locale={locale}
                      />
                    )
                  })}
                </div>
              </LayoutGroup>

              <div className="mt-6 rounded-xl border border-white/[0.08] bg-slate-900/75 px-4 py-3.5 text-[15px] leading-relaxed text-slate-300">
                {copy.casesSection.demoDisclaimer}
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 04. EXPERIENCE TIMELINE SECTION */}
            <section id="experience" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber-400">
                  {copy.experienceSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                  {copy.experienceSection.heading}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  {copy.experienceSection.description}
                </p>
              </Reveal>

              <div ref={experienceListRef} className="relative mt-8 space-y-4">
                <ScrollTimelineTrack
                  containerRef={experienceListRef}
                  gradientClass="from-amber-400 via-amber-300/90 to-cyan-400"
                  onActiveIndexChange={setExperienceActiveIdx}
                />

                {copy.experienceSection.items.map((item, idx) => {
                  const isReached = idx <= experienceActiveIdx
                  const isCurrent = idx === experienceActiveIdx
                  return (
                    <div key={item.period} className="relative z-10 flex gap-5">
                      <div className="hidden pt-5 sm:block">
                        <span
                          data-timeline-node="true"
                          className={`relative z-10 flex h-9 w-[54px] items-center justify-center overflow-hidden rounded-full border bg-[#030712] font-mono text-[11px] font-bold tracking-tight transition-all duration-300 ${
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
                          <span className="relative z-10">{item.year}</span>
                        </span>
                      </div>

                      <Reveal delay={idx * 45} className="flex-1 min-w-0">
                        <div
                          className={`rounded-2xl border p-5 transition-colors duration-300 sm:p-6 linear-specular ${
                            isCurrent
                              ? 'border-amber-400/25 bg-slate-900/85'
                              : 'border-white/[0.08] bg-slate-900/75 hover:border-white/18 hover:bg-slate-900/85'
                          }`}
                        >
                          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                            <div>
                              <h3 className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                                {item.role}
                              </h3>
                              <p className="mt-0.5 text-sm font-semibold text-amber-300/95">{item.org}</p>
                            </div>
                            <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                              <span className="rounded-md border border-white/10 bg-slate-950/80 px-2.5 py-1 text-slate-200">
                                {item.period}
                              </span>
                              <span className="text-slate-400">{item.duration}</span>
                            </div>
                          </div>

                          <p className="mt-3 text-[15px] leading-relaxed text-slate-200">{item.summary}</p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-lg border border-white/[0.08] bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-200"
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
                <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-slate-900/75 px-5 py-4 text-[15px] leading-relaxed text-slate-200">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <span>
                    <strong className="text-white">{copy.experienceSection.educationLabel}</strong>{' '}
                    {copy.experienceSection.educationText}{' '}
                    <strong className="text-white">{copy.experienceSection.englishLabel}</strong>{' '}
                    {copy.experienceSection.englishText}
                  </span>
                </div>
              </Reveal>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 05. TEAM VALUE SECTION */}
            <section id="comparison" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
                  {copy.teamValueSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                  {copy.teamValueSection.heading}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  {copy.teamValueSection.description}
                </p>
              </Reveal>

              <Reveal delay={60}>
                <TeamValueMatrix locale={locale} />
              </Reveal>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 06. PROCESS SECTION */}
            <section id="process" className="scroll-mt-20 py-14 md:py-18">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber-400">
                  {copy.processSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                  {copy.processSection.heading}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  {copy.processSection.description}
                </p>
              </Reveal>

              <div ref={processListRef} className="relative mt-8">
                <ScrollTimelineTrack
                  containerRef={processListRef}
                  gradientClass="from-amber-400 via-cyan-400 to-emerald-400"
                  onActiveIndexChange={setProcessActiveIdx}
                />

                <div className="relative z-10 space-y-4">
                  {copy.processSection.steps.map((step, idx) => {
                    const StepIcon = PROCESS_STEP_ICONS[step.iconKey]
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
                                ? 'border-cyan-400/25 bg-slate-900/85'
                                : 'border-white/[0.08] bg-slate-900/75 hover:border-white/18 hover:bg-slate-900/85'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <StepIcon className="h-4.5 w-4.5 shrink-0 text-amber-400" />
                              <h3 className="font-display text-base font-semibold text-slate-50">
                                {step.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{step.text}</p>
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
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
                  {copy.techStackSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                  {copy.techStackSection.heading}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  {copy.techStackSection.description}
                </p>
              </Reveal>

              <Reveal delay={60}>
                <TechStackMatrix onOpenCase={(id) => openCase(id, 'tech_stack')} locale={locale} />
              </Reveal>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* FINAL CTA */}
            <section className="pt-14">
              <Reveal>
                {decorReady && winter.active && <NetworkTree />}
                <div id="contacts" className="grid items-center gap-6 rounded-2xl border border-white/10 bg-slate-900/55 p-5 sm:p-8 xl:grid-cols-[1fr_17rem] xl:gap-10">
                  <div>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                      <span className="size-2 rounded-full bg-emerald-400" />
                      {copy.ctaSection.badge}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-slate-50 sm:text-3xl">
                      {copy.ctaSection.heading}
                    </h2>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:text-base">
                      {copy.ctaSection.description}
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    <a
                      href={TELEGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={TELEGRAM_HANDLE}
                      onClick={() => trackContactClick('telegram', 'contacts', locale)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
                    >
                      <MessageCircleMore className="size-4" />
                      {copy.ctaSection.telegramCta}
                      <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      href={MAX_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContactClick('max', 'contacts', locale)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3 text-sm font-bold text-sky-100 transition hover:border-sky-300/60 hover:bg-sky-500/25 hover:text-white"
                    >
                      <MessageCircleMore className="size-4 text-sky-300" />
                      {copy.ctaSection.maxCta}
                      <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      onClick={() => trackContactClick('email', 'contacts', locale)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-sm font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/10 sm:col-span-2 xl:col-span-1"
                    >
                      <Mail className="size-4" />
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </Reveal>
            </section>
          </main>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/[0.08] bg-[#030712]/85 py-9 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-300">
                <img
                  src="/brand-logo.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                />
                {copy.footer.brandLine}
              </span>
              <span className="font-mono" suppressHydrationWarning>© {new Date().getFullYear()}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-400">
              <nav
                aria-label={locale === 'ru' ? 'Профили и публикации' : 'Profiles and publications'}
                className="flex flex-wrap items-center justify-center gap-4 border-white/10 sm:border-r sm:pr-5"
              >
                {SOCIAL_PROFILES.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    onClick={() => {
                      if (profile.label === 'Telegram') trackContactClick('telegram', 'footer', locale)
                      else if (profile.label === 'MAX') trackContactClick('max', 'footer', locale)
                    }}
                    className="text-slate-400 transition hover:text-amber-300"
                  >
                    {profile.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => setActiveModal('policy')}
                className="transition hover:text-slate-300 cursor-pointer"
              >
                {copy.footer.policyButton}
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('cookie')}
                className="transition hover:text-slate-300 cursor-pointer"
              >
                {copy.footer.cookieButton}
              </button>
              <button
                type="button"
                onClick={() => setCookieSettingsOpen(true)}
                className="transition hover:text-amber-300 cursor-pointer"
              >
                {copy.footer.cookieSettingsButton}
              </button>
            </div>
          </div>
        </footer>

        {/* Case Details Drawer */}
        {caseDrawerMounted && (
          <CaseDetailsDrawer
            caseData={selectedCaseObj}
            isOpen={selectedCaseId !== null}
            onClose={handleCloseDrawer}
            locale={locale}
          />
        )}

        {/* 152-ФЗ Cookie Consent & Yandex.Metrika 115133656 */}
        <CookieConsentMetrika
          forceOpen={cookieSettingsOpen}
          onCloseForceOpen={() => setCookieSettingsOpen(false)}
          onOpenPolicy={() => setActiveModal('policy')}
          onOpenCookiePolicy={() => setActiveModal('cookie')}
          locale={locale}
        />

        {!selectedCaseId && !activeModal && !chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            data-winter-chat={(decorReady && winter.active) || undefined}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 min-[760px]:bottom-6 sm:right-6 z-30 flex items-center gap-2 rounded-full bg-amber-400 px-4 h-11 font-bold text-sm text-slate-950 shadow-xl hover:bg-amber-300 cursor-pointer"
          >
            <span className="relative">
              {decorReady && winter.active && <Hat />}
              <AssistantMark size={24} inverse />
            </span>
            <span className={decorReady && winter.active ? 'sr-only sm:not-sr-only' : undefined}>
              {locale === 'ru' ? 'AI-ассистент' : 'AI assistant'}
            </span>
          </button>
        )}
        {chatMounted && (
          <PortfolioChat
            key={locale}
            lang={locale}
            open={chatOpen}
            onClose={() => setChatOpen(false)}
            onCase={(id) => {
              returnToChat.current = true
              openCase(id, 'chat')
            }}
            onOpenPolicy={() => {
              setChatOpen(false)
              setActiveModal('policy')
            }}
          />
        )}
        {showBackToTop && selectedCaseId === null && !activeModal && !chatOpen && (
          <a
            href="/"
            onClick={scrollToSection}
            aria-label={locale === 'ru' ? 'Наверх' : 'Back to top'}
            title={locale === 'ru' ? 'Наверх' : 'Back to top'}
            className="fixed right-4 bottom-18 z-30 grid size-11 place-items-center rounded-full border border-amber-400/40 bg-slate-950/95 text-amber-400 shadow-lg transition-colors hover:bg-amber-400 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-amber-400 sm:right-6 sm:bottom-20 peer-[.cookie-banner]:hidden"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        )}

        {/* Policy / Cookie Modal */}
        {legalModalMounted && (
          <LegalModal activeModal={activeModal} onClose={handleCloseLegalModal} locale={locale} />
        )}
      </div>
    </MotionConfig>
  )
}
