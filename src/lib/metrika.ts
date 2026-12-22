import type { Locale, RoleType } from '@/lib/site'

export const YA_METRIKA_ID = 115133656
export const CONSENT_STORAGE_KEY = 'ilgizar_cookie_consent_v1'

export interface MetrikaWindow extends Window {
  ym?: ((...args: unknown[]) => void) & { a?: unknown[]; l?: number }
  __ym115133656Inited?: boolean
}

export type MetrikaGoal =
  | 'scroll_to_cases'
  | 'open_case'
  | 'ai_chat_question'
  | 'contact_click'

export type ContactChannel = 'telegram' | 'max' | 'email'

export type ContactPlacement =
  | 'header'
  | 'contacts'
  | 'footer'
  | 'case_drawer'
  | 'case_actions'
  | 'chat_action'
  | 'chat_mode'
  | 'not_found'

export type CaseOpenSource =
  | 'cases_grid'
  | 'strengths'
  | 'tech_stack'
  | 'chat'
  | 'direct_hash'

export type ChatQuestionMode = 'question' | 'job' | 'task'

export function reachMetrikaGoal(
  goal: MetrikaGoal,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return

  try {
    if (window.localStorage.getItem(CONSENT_STORAGE_KEY) === 'declined') return
  } catch {
    return
  }

  const win = window as MetrikaWindow
  if (!win.__ym115133656Inited || typeof win.ym !== 'function') return

  try {
    if (params && Object.keys(params).length > 0) {
      win.ym(YA_METRIKA_ID, 'reachGoal', goal, params)
    } else {
      win.ym(YA_METRIKA_ID, 'reachGoal', goal)
    }
  } catch {
    // Ignore analytics errors so UX is never disrupted
  }
}

export function trackScrollToCases(role: RoleType, locale: Locale): void {
  reachMetrikaGoal('scroll_to_cases', { role, locale })
}

export function trackOpenCase(
  caseId: string,
  source: CaseOpenSource,
  role: RoleType,
  locale: Locale
): void {
  reachMetrikaGoal('open_case', {
    case_id: caseId,
    source,
    role,
    locale,
  })
}

export function trackChatQuestion(params: {
  mode: ChatQuestionMode
  preset?: string
  locale: Locale
}): void {
  reachMetrikaGoal('ai_chat_question', {
    mode: params.mode,
    source: params.preset ? 'preset' : 'custom',
    ...(params.preset ? { preset: params.preset } : {}),
    locale: params.locale,
  })
}

export function trackContactClick(
  channel: ContactChannel,
  placement: ContactPlacement,
  locale: Locale,
  caseId?: string
): void {
  reachMetrikaGoal('contact_click', {
    channel,
    placement,
    locale,
    ...(caseId ? { case_id: caseId } : {}),
  })
}
