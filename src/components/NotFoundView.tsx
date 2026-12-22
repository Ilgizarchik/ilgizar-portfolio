'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Home, MessageCircleMore } from 'lucide-react'
import { ConstellationCanvas } from '@/components/ui/ConstellationCanvas'
import { SpotlightCard } from '@/components/ui/MotionPrimitives'
import { MAX_URL, resolveClientLocale, TELEGRAM_URL, type Locale } from '@/lib/site'
import { trackContactClick } from '@/lib/metrika'

const NOT_FOUND_COPY: Record<
  Locale,
  {
    documentTitle: string
    brand: string
    eyebrow: string
    title: string
    description: string
    homeBtn: string
    backBtn: string
    casesLink: string
    stackLink: string
  }
> = {
  ru: {
    documentTitle: '404 | Страница не найдена | Илгизар Мухамадиев',
    brand: 'Илгизар Мухамадиев',
    eyebrow: 'Ошибка 404',
    title: 'Страница не найдена',
    description:
      'Похоже, ссылка устарела или в адресе есть опечатка. Проекты и контакты есть на главной странице.',
    homeBtn: 'На главную',
    backBtn: 'Вернуться назад',
    casesLink: 'Проекты',
    stackLink: 'Стек технологий',
  },
  en: {
    documentTitle: '404 | Page Not Found | Ilgizar Mukhamadiev',
    brand: 'Ilgizar Mukhamadiev',
    eyebrow: 'HTTP 404 · ROUTE NOT FOUND',
    title: 'Page not found',
    description:
      'This link may be outdated or mistyped. All featured case studies, tech capabilities, and contact links are available on the main portfolio page.',
    homeBtn: 'Back to Home',
    backBtn: 'Go Back',
    casesLink: 'Cases & AI Impact',
    stackLink: 'Tech Stack',
  },
}

export function NotFoundView() {
  const router = useRouter()
  const [requestedPath, setRequestedPath] = useState('/404')
  const [locale, setLocale] = useState<Locale>('ru')

  useEffect(() => {
    const resolved = resolveClientLocale()
    setLocale(resolved)
    const targetTitle = NOT_FOUND_COPY[resolved].documentTitle
    document.documentElement.lang = resolved
    document.title = targetTitle

    if (typeof window !== 'undefined' && window.location.pathname) {
      setRequestedPath(window.location.pathname)
    }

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
  }, [])

  const copy = NOT_FOUND_COPY[locale]
  const homeHref = locale === 'en' ? '/?lang=en' : '/'
  const casesHref = locale === 'en' ? '/?lang=en#cases' : '/#cases'
  const stackHref = locale === 'en' ? '/?lang=en#tech-stack' : '/#tech-stack'

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push(homeHref)
    }
  }

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12 text-slate-200">
      {/* Фиксированный интерактивный фон как на главной */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-tech-grid opacity-20"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 60% at 50% 45%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 60% at 50% 45%, #000 35%, transparent 100%)',
          }}
        />
        <ConstellationCanvas primaryRgb={[56, 189, 248]} accentRgb={[251, 191, 36]} />
        <div className="absolute top-[22%] left-1/2 h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-amber-500/12 blur-[130px]" />
        <div className="absolute bottom-[15%] left-[35%] h-[300px] w-[380px] rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      {/* Верхняя ссылка бренда */}
      <div className="relative z-10 mb-6">
        <Link
          href={homeHref}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-900/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-400/40"
        >
          <img
            src="/brand-logo.svg"
            alt=""
            width={22}
            height={22}
            className="h-5.5 w-5.5"
          />
          <span className="font-display">{copy.brand}</span>
        </Link>
      </div>

      {/* Центральная карточка 404 */}
      <SpotlightCard
        spotlightColor="rgba(251, 191, 36, 0.14)"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/12 bg-slate-900/80 p-6 text-center backdrop-blur-md sm:p-10"
      >
        <div className="relative z-10">
          {/* Анимированная SVG-схема потерянного маршрута */}
          <div className="mx-auto mb-5 max-w-[380px]">
            <svg
              aria-hidden="true"
              data-notfound-svg="true"
              viewBox="0 0 420 96"
              fill="none"
              className="h-20 w-full"
            >
              <defs>
                <linearGradient id="nf-left-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="nf-right-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.85" />
                </linearGradient>
                <path id="nf-left-path" d="M 46 48 C 92 48, 114 28, 168 48" />
                <path id="nf-right-path" d="M 252 48 C 306 68, 328 48, 374 48" />
              </defs>

              {/* Входящий поток к обрыву */}
              <path
                d="M 46 48 C 92 48, 114 28, 168 48"
                stroke="url(#nf-left-grad)"
                strokeWidth="1.75"
                strokeDasharray="5 4"
                className="animate-svg-flow"
              />
              <circle r="2.6" fill="#fde68a">
                <animateMotion dur="2.2s" repeatCount="indefinite">
                  <mpath href="#nf-left-path" />
                </animateMotion>
              </circle>

              {/* Обратный маршрут восстановления на главную */}
              <path
                d="M 252 48 C 306 68, 328 48, 374 48"
                stroke="url(#nf-right-grad)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="animate-svg-flow"
              />
              <circle r="2.3" fill="#6ee7b7">
                <animateMotion dur="2.6s" repeatCount="indefinite" begin="0.6s">
                  <mpath href="#nf-right-path" />
                </animateMotion>
              </circle>

              {/* Левый и правый узлы */}
              <circle cx="46" cy="48" r="10" fill="#38bdf8" fillOpacity="0.1" />
              <circle cx="46" cy="48" r="4.5" fill="#0b1120" stroke="#38bdf8" strokeWidth="1.6" />

              <circle cx="168" cy="48" r="4" fill="#0b1120" stroke="#fbbf24" strokeWidth="1.5" />
              <circle cx="252" cy="48" r="4" fill="#0b1120" stroke="#34d399" strokeWidth="1.5" />

              <circle cx="374" cy="48" r="11" fill="#34d399" fillOpacity="0.12" />
              <circle cx="374" cy="48" r="5" fill="#0b1120" stroke="#34d399" strokeWidth="1.75" />

              {/* Центральный радар потерянного узла */}
              <circle cx="210" cy="48" r="30" fill="#fbbf24" fillOpacity="0.08" />
              <circle
                cx="210"
                cy="48"
                r="24"
                stroke="#fbbf24"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="5 5"
                className="animate-orbit-slow"
              />
              <circle cx="210" cy="48" r="11" fill="#0b1120" stroke="#fbbf24" strokeWidth="1.8" />
              <path
                d="M 206 44 L 214 52 M 214 44 L 206 52"
                stroke="#fbbf24"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-amber-300">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            {copy.eyebrow}
          </span>

          <div className="mt-4 font-mono text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-cyan-300 sm:text-7xl">
            404
          </div>

          <h1 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
            {copy.title}
          </h1>

          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate-200">
            {copy.description}
          </p>

          <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/[0.08] bg-slate-950/85 px-3 py-1.5 font-mono text-xs text-slate-400">
            <span className="text-amber-300">GET</span>
            <span className="truncate text-slate-200">{requestedPath}</span>
            <span className="text-rose-400">{'->'} 404</span>
          </div>

          {/* Кнопки возврата */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={homeHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-xs font-extrabold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.22)] transition hover:bg-amber-300 sm:text-sm"
            >
              <Home className="h-4 w-4" />
              {copy.homeBtn}
            </Link>
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 text-xs font-bold text-slate-100 transition hover:border-cyan-400/45 hover:bg-white/[0.09] sm:text-sm cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-cyan-400" />
              {copy.backBtn}
            </button>
          </div>

          {/* Быстрые переходы */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-xs font-medium text-slate-300">
            <Link href={casesHref} className="transition hover:text-amber-300">
              {copy.casesLink}
            </Link>
            <Link href={stackHref} className="transition hover:text-cyan-300">
              {copy.stackLink}
            </Link>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick('telegram', 'not_found', locale)}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <MessageCircleMore className="h-3.5 w-3.5 text-amber-400" />
              Telegram
            </a>
            <a
              href={MAX_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick('max', 'not_found', locale)}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <MessageCircleMore className="h-3.5 w-3.5 text-sky-300" />
              MAX
            </a>
          </div>
        </div>
      </SpotlightCard>
    </div>
  )
}
