'use client'

import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { CONTACT_EMAIL, type Locale } from '@/lib/site'

interface LegalModalProps {
  activeModal: 'policy' | 'cookie' | null
  onClose: () => void
  locale?: Locale
}

export function LegalModal({ activeModal, onClose, locale = 'ru' }: LegalModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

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
        onCloseRef.current()
        return
      }
      if (event.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null)

        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (event.shiftKey) {
          if (!active || active === first || !modalRef.current.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (!active || active === last || !modalRef.current.contains(active)) {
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
  }, [activeModal])

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          key="legal-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md"
        />
      )}
      {activeModal && (
        <motion.div
          key="legal-modal-container"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="pointer-events-auto relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#060b18]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label={locale === 'en' ? 'Close' : 'Закрыть'}
            >
              <X className="h-4 w-4" />
            </button>

            {locale === 'en' ? (
              activeModal === 'policy' ? (
                <div className="flex h-full flex-col overflow-hidden">
                  <h3
                    id="legal-modal-title"
                    className="mb-4 shrink-0 border-b border-white/10 pr-8 pb-3 font-display text-xl font-bold text-white"
                  >
                    Privacy Policy (152-FZ)
                  </h3>
                  <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto pr-2 text-sm text-slate-300">
                    <p>
                      This privacy policy is prepared in accordance with Federal Law No. 152-FZ of July 27, 2006
                      “On Personal Data” and governs data handling on <strong>https://ilgizar.ru</strong>.
                    </p>
                    <h4 className="mt-4 text-sm font-bold text-white">1. Data Controller</h4>
                    <p>
                      The data controller is <strong>Ilgizar Bulatovich Mukhamadiev</strong> (Naberezhnye Chelny,
                      Republic of Tatarstan, Russia; contact email: <strong>{CONTACT_EMAIL}</strong>).
                    </p>
                    <h4 className="mt-4 text-sm font-bold text-white">2. Data Collected</h4>
                    <p>
                      This website is a personal portfolio and <strong>does not contain any web forms</strong> that
                      collect personal data. Direct contact regarding hiring or collaboration happens solely on your
                      initiative via external channels (Telegram <strong>@ilgizarchik</strong>,{' '}
                      <strong>MAX</strong> messenger, or email at <strong>{CONTACT_EMAIL}</strong>).
                    </p>
                    <p>
                      The site also includes a portfolio assistant chat with local search and a server-side privacy
                      filter. Do not enter personal, contact, or confidential information into the chat. Simple contacts
                      are masked and sensitive documents are blocked; regular project questions may be processed by an
                      external AI model to generate a reply. Chat content and input fields are excluded from
                      Yandex.Metrika Webvisor recording.
                    </p>
                    <p>
                      Web fonts (Manrope, Rubik, JetBrains Mono) are self-hosted inside the static bundle with zero
                      third-party font requests.
                    </p>
                    <h4 className="mt-4 text-sm font-bold text-white">
                      3. Yandex.Metrika Analytics & Local Processing
                    </h4>
                    <p>
                      The site uses <strong>Yandex.Metrika</strong> web analytics (counter ID <strong>115133656</strong>,
                      YANDEX LLC, Russia). Collection of anonymized traffic, session replay, and clickmap metrics starts{' '}
                      <strong>by default</strong> on page load unless you have disabled analytics.
                    </p>
                    <p>
                      Analytics data is processed and stored on servers located inside the Russian Federation without
                      cross-border personal data transfers.
                    </p>
                    <h4 className="mt-4 text-sm font-bold text-white">4. User Rights & Analytics Settings</h4>
                    <p>
                      Under Articles 9 and 14 of Law No. 152-FZ, you may disable analytics at any time using{' '}
                      <strong>“Cookie Settings”</strong> in the footer (analytics stops and <code>_ym_*</code> cookies
                      are deleted immediately) or by emailing <strong>{CONTACT_EMAIL}</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col overflow-hidden">
                  <h3
                    id="legal-modal-title"
                    className="mb-4 shrink-0 border-b border-white/10 pr-8 pb-3 font-display text-xl font-bold text-white"
                  >
                    Cookie Policy
                  </h3>
                  <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto pr-2 text-sm text-slate-300">
                    <h4 className="text-sm font-bold text-white">1. What Cookies & Local Storage Are</h4>
                    <p>
                      Cookies and <code>localStorage</code> are small pieces of data stored by your browser to remember
                      preferences (language choice, analytics settings) and power web analytics.
                    </p>
                    <h4 className="mt-4 text-sm font-bold text-white">2. Storage Keys & Cookies Used</h4>
                    <ul className="list-disc space-y-2 pl-5">
                      <li>
                        <strong>Essential localStorage keys (always active):</strong>{' '}
                        <code>ilgizar_cookie_consent_v1</code> (stores your Accept / Essential-only choice) and{' '}
                        <code>ilgizar_locale_v1</code> (stores your RU / EN interface language preference). Neither key is
                        shared with third parties.
                      </li>
                      <li>
                        <strong>Yandex.Metrika analytics cookies (enabled by default):</strong> <code>_ym_uid</code>,{' '}
                        <code>_ym_d</code>, <code>_ym_isad</code>, <code>_ym_visorc</code> (counter{' '}
                        <strong>115133656</strong>, YANDEX LLC, Russia), used unless disabled to evaluate
                        visits and UI usability.
                      </li>
                    </ul>
                    <h4 className="mt-4 text-sm font-bold text-white">3. How to Change Cookie Settings</h4>
                    <p>
                      You can change your choice anytime by clicking <strong>“Cookie Settings”</strong> in the footer or
                      managing cookies in your browser settings.
                    </p>
                    <p className="mt-4 border-t border-white/5 pt-3 text-slate-400">
                      Data controller contact: <strong>{CONTACT_EMAIL}</strong>.
                    </p>
                  </div>
                </div>
              )
            ) : activeModal === 'policy' ? (
              <div className="flex h-full flex-col overflow-hidden">
                <h3
                  id="legal-modal-title"
                  className="mb-4 shrink-0 border-b border-white/10 pr-8 pb-3 font-display text-xl font-bold text-white"
                >
                  Политика конфиденциальности (152-ФЗ)
                </h3>
                <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto pr-2 text-sm text-slate-300">
                  <p>
                    Настоящая политика обработки персональных данных составлена в соответствии с Федеральным законом
                    от 27.07.2006 №152-ФЗ «О персональных данных» и определяет порядок обработки данных и меры по
                    обеспечению их безопасности на сайте <strong>https://ilgizar.ru</strong>.
                  </p>
                  <h4 className="mt-4 text-sm font-bold text-white">1. Оператор персональных данных</h4>
                  <p>
                    Оператором является физическое лицо — <strong>Мухамадиев Илгизар Булатович</strong> (г.
                    Набережные Челны, Республика Татарстан, электронная почта для обращений:{' '}
                    <strong>{CONTACT_EMAIL}</strong>).
                  </p>
                  <h4 className="mt-4 text-sm font-bold text-white">2. Какие данные обрабатываются</h4>
                  <p>
                    Сайт является личным портфолио и <strong>не содержит встроенных веб-форм</strong> сбора
                    персональных данных. Прямая связь по вопросам найма и проектов происходит по инициативе посетителя
                    через внешние каналы (Telegram <strong>@ilgizarchik</strong>, мессенджер{' '}
                    <strong>MAX</strong> или почтовый клиент на <strong>{CONTACT_EMAIL}</strong>).
                  </p>
                  <p>
                    На сайте доступен чат-ассистент с локальным поиском и серверным фильтром данных. Не вводите в чат
                    персональные, контактные или конфиденциальные данные. Простые контакты маскируются, а чувствительные
                    документы блокируются; обычные вопросы о проектах и задачах могут обрабатываться внешней AI-моделью
                    для формирования ответа. Содержимое чата и поле ввода исключены из записи Вебвизора Яндекс.Метрики.
                  </p>
                  <p>
                    Веб-шрифты (Manrope, Rubik, JetBrains Mono) встроены локально в сборку сайта без обращения к
                    сторонним серверам шрифтов.
                  </p>
                  <h4 className="mt-4 text-sm font-bold text-white">
                    3. Веб-аналитика Яндекс.Метрика и локализация в РФ
                  </h4>
                  <p>
                    На сайте подключен сервис веб-аналитики <strong>Яндекс.Метрика</strong> (счетчик №{' '}
                    <strong>115133656</strong>, ООО «ЯНДЕКС», Россия). Сбор обезличенной статистики посещаемости,
                    вебвизора и карты кликов запускается <strong>по умолчанию</strong> при открытии страницы, если вы не отключили аналитику.
                  </p>
                  <p>
                    Обработка и хранение аналитических данных осуществляются на серверах на территории Российской
                    Федерации без трансграничной передачи персональных данных.
                  </p>
                  <h4 className="mt-4 text-sm font-bold text-white">4. Права пользователя и настройки аналитики</h4>
                  <p>
                    В соответствии со ст. 9 и ст. 14 Федерального закона №152-ФЗ вы вправе в любой момент отключить
                    аналитику через кнопку <strong>«Настройки cookie»</strong> в подвале сайта (аналитика
                    остановится, а cookie-файлы <code>_ym_*</code> будут очищены), либо направить запрос оператору на{' '}
                    <strong>{CONTACT_EMAIL}</strong>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col overflow-hidden">
                <h3
                  id="legal-modal-title"
                  className="mb-4 shrink-0 border-b border-white/10 pr-8 pb-3 font-display text-xl font-bold text-white"
                >
                  Политика использования файлов cookie
                </h3>
                <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto pr-2 text-sm text-slate-300">
                  <h4 className="text-sm font-bold text-white">1. Что такое cookie и локальное хранилище</h4>
                  <p>
                    Cookie и <code>localStorage</code> — это небольшие фрагменты данных, которые браузер хранит на
                    вашем устройстве для запоминания выбранных настроек и работы веб-аналитики.
                  </p>
                  <h4 className="mt-4 text-sm font-bold text-white">2. Какие данные использует сайт</h4>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Техническое локальное хранилище (всегда активно):</strong> ключи{' '}
                      <code>ilgizar_cookie_consent_v1</code> (выбор «Принять» или «Только необходимые») и{' '}
                      <code>ilgizar_locale_v1</code> (выбранный язык интерфейса RU / EN) в <code>localStorage</code>.
                      Не передаются третьим лицам.
                    </li>
                    <li>
                      <strong>Аналитические cookie Яндекс.Метрики (по умолчанию):</strong> файлы{' '}
                      <code>_ym_uid</code>, <code>_ym_d</code>, <code>_ym_isad</code>, <code>_ym_visorc</code> (счетчик
                      № <strong>115133656</strong>, ООО «ЯНДЕКС», РФ). Помогают оценивать посещаемость и удобство
                      интерфейса.
                    </li>
                  </ul>
                  <h4 className="mt-4 text-sm font-bold text-white">3. Как изменить выбор или отключить cookie</h4>
                  <p>
                    Вы можете изменить решение в любой момент, нажав <strong>«Настройки cookie»</strong> в нижней
                    части страницы, а также ограничить или очистить cookie в настройках своего браузера.
                  </p>
                  <p className="mt-4 border-t border-white/5 pt-3 text-slate-400">
                    Связь с оператором: <strong>{CONTACT_EMAIL}</strong>.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex shrink-0 justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 transition duration-300 hover:bg-amber-300 cursor-pointer"
              >
                {locale === 'en' ? 'Got it, close' : 'Понятно, закрыть'}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
