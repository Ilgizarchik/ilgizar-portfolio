export type Locale = 'ru' | 'en'
export type RoleType = 'ai-automation' | 'ai-builder'

export const LOCALE_STORAGE_KEY = 'ilgizar_locale_v1'
export const DEFAULT_ROLE: RoleType = 'ai-automation'
export const ROLE_ORDER: readonly RoleType[] = ['ai-automation', 'ai-builder'] as const

export const SITE_URL = 'https://ilgizar.ru'
export const SITE_NAME = 'Илгизар Мухамадиев | Портфолио'
export const CONTACT_EMAIL = 'ilgizarchik@gmail.com'
export const TELEGRAM_URL = 'https://t.me/ilgizarchik'
export const TELEGRAM_HANDLE = '@ilgizarchik'
export const MAX_URL = 'https://max.ru/u/f9LHodD0cOLu9l7hdpfzWdgz5t8iJHnN3jRnGSRXHLaB0qR9BGD9SBRsgOM'
export const MAX_LABEL = 'MAX'

export const ROLE_HH_URLS: Record<RoleType, string> = {
  'ai-automation': 'https://naberezhnye.hh.ru/resume/03e2bc9aff10a0da690039ed1f484f346d6844',
  'ai-builder': 'https://naberezhnye.hh.ru/resume/0d0b3b29ff11898da80039ed1f6e454a556e7a',
}

const ROLE_QUERY_ALIASES: Record<string, RoleType> = {
  'ai-automation': 'ai-automation',
  'ai-integrator': 'ai-automation',
  integrator: 'ai-automation',
  automation: 'ai-automation',
  'ai-builder': 'ai-builder',
  vibecoder: 'ai-builder',
  'ai-dev': 'ai-builder',
  'ai-developer': 'ai-builder',
  'product-builder': 'ai-builder',
}

export const SOCIAL_PROFILES = [
  { label: 'TenChat', href: 'https://tenchat.ru/ilgizarchik' },
  { label: 'Дзен', href: 'https://dzen.ru/ilgizarchik' },
  { label: 'VC.ru', href: 'https://vc.ru/id190210' },
  { label: 'GitHub', href: 'https://github.com/Ilgizarchik' },
  { label: 'Telegram', href: TELEGRAM_URL },
  { label: 'MAX', href: MAX_URL },
] as const

export function parseRoleParam(raw: string | null | undefined): RoleType | null {
  if (!raw) return null
  const normalized = raw.trim().toLowerCase()
  return ROLE_QUERY_ALIASES[normalized] ?? null
}

export function resolveClientRole(): RoleType {
  if (typeof window === 'undefined') return DEFAULT_ROLE

  try {
    const params = new URLSearchParams(window.location.search)
    return parseRoleParam(params.get('role')) ?? DEFAULT_ROLE
  } catch {
    return DEFAULT_ROLE
  }
}

export function buildPortfolioShareUrl(locale: Locale, role: RoleType): string {
  const url = new URL(`${SITE_URL}/portfolio/`)
  if (locale === 'en') {
    url.searchParams.set('lang', 'en')
  }
  url.searchParams.set('role', role)
  return url.toString()
}

export function resolveClientLocale(): Locale {
  if (typeof window === 'undefined') return 'ru'

  try {
    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')?.trim().toLowerCase()
    if (queryLang === 'en' || queryLang === 'ru') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, queryLang)
      } catch {
        // Ignore storage errors (private mode / blocked storage)
      }
      return queryLang
    }

    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (stored === 'en' || stored === 'ru') {
      return stored
    }
  } catch {
    // Fallback cleanly to default RU locale
  }

  return 'ru'
}
