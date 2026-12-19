'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Locale } from '@/lib/site'

export const YA_METRIKA_ID = 115133656
const CONSENT_STORAGE_KEY = 'ilgizar_cookie_consent_v1'
const METRIKA_SCRIPT_URL = `https://mc.yandex.ru/metrika/tag.js?id=${YA_METRIKA_ID}`

type ConsentState = 'loading' | 'unset' | 'accepted' | 'declined'

interface MetrikaWindow extends Window {
  ym?: ((...args: unknown[]) => void) & { a?: unknown[]; l?: number }
  __ym115133656Inited?: boolean
}

function initYandexMetrika() {
  if (typeof window === 'undefined') return
  const win = window as MetrikaWindow
  if (win.__ym115133656Inited) return
  win.__ym115133656Inited = true

  if (!win.ym) {
    const ymQueue = ((...args: unknown[]) => {
      ;(ymQueue.a = ymQueue.a || []).push(args)
    }) as NonNullable<MetrikaWindow['ym']>
    ymQueue.l = Number(new Date())
    win.ym = ymQueue
  }

  const alreadyLoaded = Array.from(document.scripts).some((s) => s.src === METRIKA_SCRIPT_URL)
  if (!alreadyLoaded) {
    const script = document.createElement('script')
    script.async = true
    script.src = METRIKA_SCRIPT_URL
    const firstScript = document.getElementsByTagName('script')[0]
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript)
    } else {
      document.head.appendChild(script)
    }
  }

  win.ym(YA_METRIKA_ID, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: window.location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  })
}

function clearMetrikaCookies() {
  if (typeof document === 'undefined') return
  const host = window.location.hostname
  const parts = host.split('.')
  const rootDomain = parts.length >= 2 ? `.${parts.slice(-2).join('.')}` : ''

  for (const rawCookie of document.cookie.split(';')) {
    const eqIdx = rawCookie.indexOf('=')
    const name = (eqIdx >= 0 ? rawCookie.slice(0, eqIdx) : rawCookie).trim()
    if (!name) continue
    if (name.startsWith('_ym_') || name === 'yandexuid') {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
      if (host) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`
      }
      if (rootDomain) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${rootDomain}`
      }
    }
  }
}

interface CookieConsentMetrikaProps {
  forceOpen?: boolean
  onCloseForceOpen?: () => void
  onOpenPolicy: () => void
  onOpenCookiePolicy: () => void
  locale?: Locale
}

const CONSENT_COPY: Record<
  Locale,
  {
    asideAria: string
    badge: string
    closeAria: string
    textBefore: string
    policyLink: string
    textAnd: string
    cookieLink: string
    accept: string
    decline: string
  }
> = {
  ru: {
    asideAria: 'Уведомление о cookie и аналитике по 152-ФЗ',
    badge: '152-ФЗ · COOKIE И АНАЛИТИКА',
    closeAria: 'Закрыть настройки cookie',
    textBefore:
      'По умолчанию Яндекс.Метрика использует cookie и записывает клики и действия на странице через Вебвизор. Чтобы отключить аналитику, выберите «Только необходимые». Подробнее в',
    policyLink: 'Политике конфиденциальности',
    textAnd: 'и',
    cookieLink: 'Политике cookie',
    accept: 'Принять',
    decline: 'Только необходимые',
  },
  en: {
    asideAria: 'Cookie and 152-FZ analytics notice',
    badge: '152-FZ · COOKIES & ANALYTICS',
    closeAria: 'Close cookie settings',
    textBefore:
      'By default, Yandex.Metrika uses cookies and records clicks and session replays. Select “Essential only” to disable analytics. Learn more in the',
    policyLink: 'Privacy Policy',
    textAnd: 'and',
    cookieLink: 'Cookie Policy',
    accept: 'Accept',
    decline: 'Essential only',
  },
}

export function CookieConsentMetrika({
  forceOpen = false,
  onCloseForceOpen,
  onOpenPolicy,
  onOpenCookiePolicy,
  locale = 'ru',
}: CookieConsentMetrikaProps) {
  const [consent, setConsent] = useState<ConsentState>('loading')
  const copy = CONSENT_COPY[locale]

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY)
      if (saved === 'accepted' || saved === 'declined') {
        setConsent(saved)
      } else {
        setConsent('unset')
      }
    } catch {
      setConsent('declined')
    }
  }, [])

  useEffect(() => {
    if (consent === 'accepted' || consent === 'unset') {
      initYandexMetrika()
    }
  }, [consent])

  const handleAccept = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted')
    } catch {
      // ignore storage restrictions
    }
    setConsent('accepted')
    onCloseForceOpen?.()
  }

  const handleDecline = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'declined')
    } catch {
      // ignore storage restrictions
    }
    const win = window as MetrikaWindow
    if (win.__ym115133656Inited) {
      win.ym?.(YA_METRIKA_ID, 'destruct')
      win.__ym115133656Inited = false
    }
    clearMetrikaCookies()
    setConsent('declined')
    onCloseForceOpen?.()
  }

  const isVisible = consent === 'unset' || Boolean(forceOpen)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          key="cookie-consent-banner"
          aria-label={copy.asideAria}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="peer cookie-banner fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-4 z-[45] w-[min(430px,calc(100vw-2rem))] max-h-[calc(100dvh-6rem-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl min-[760px]:bottom-4"
        >
          <div className="rounded-2xl border border-white/12 bg-[#060b18]/94 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-5 linear-specular">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-200">
                  {copy.badge}
                </span>
              </div>

              {forceOpen && consent !== 'unset' && (
                <button
                  type="button"
                  onClick={onCloseForceOpen}
                  aria-label={copy.closeAria}
                  className="rounded-full border border-white/10 bg-white/5 p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-200">
              {copy.textBefore}{' '}
              <button
                type="button"
                onClick={onOpenPolicy}
                className="font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-2 transition hover:text-amber-200 cursor-pointer"
              >
                {copy.policyLink}
              </button>{' '}
              {copy.textAnd}{' '}
              <button
                type="button"
                onClick={onOpenCookiePolicy}
                className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 transition hover:text-cyan-200 cursor-pointer"
              >
                {copy.cookieLink}
              </button>
              .
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleAccept}
                className="flex-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 cursor-pointer"
              >
                {copy.accept}
              </button>
              <button
                type="button"
                onClick={handleDecline}
                className="flex-1 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] cursor-pointer"
              >
                {copy.decline}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
