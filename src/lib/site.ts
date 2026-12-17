export type Locale = 'ru' | 'en'

export const LOCALE_STORAGE_KEY = 'ilgizar_locale_v1'

export const SITE_URL = 'https://ilgizar.ru'
export const SITE_NAME = 'Илгизар Мухамадиев — Портфолио'
export const CONTACT_EMAIL = 'ilgizarchik@gmail.com'
export const TELEGRAM_URL = 'https://t.me/ilgizarchik'
export const TELEGRAM_HANDLE = '@ilgizarchik'

export const SOCIAL_PROFILES = [
  { label: 'TenChat', href: 'https://tenchat.ru/ilgizarchik' },
  { label: 'Дзен', href: 'https://dzen.ru/ilgizarchik' },
  { label: 'VC.ru', href: 'https://vc.ru/id190210' },
  { label: 'GitHub', href: 'https://github.com/Ilgizarchik' },
  { label: 'Telegram', href: TELEGRAM_URL },
] as const

export function resolveClientLocale(): Locale {
  if (typeof window === 'undefined') return 'ru'

  try {
    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')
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
