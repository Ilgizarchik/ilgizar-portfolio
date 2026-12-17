'use client'

import { useCallback, useRef } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/MotionPrimitives'
import { ROLE_ORDER, type Locale, type RoleType } from '@/lib/site'

export type StrengthRoleType = RoleType

const STRENGTHS = {
  'ai-automation': [
    {
      caseId: 'ainews',
      stack: 'Hybrid RAG · pgvector',
      ru: {
        title: 'Поиск по документам',
        summary: 'Настраиваю поиск по смыслу и ключевым словам. ИИ находит в документах компании нужные фрагменты для ответа.',
        detail: 'В AI News поиск ограничен базой знаний текущей редакции. Результаты текстового и векторного поиска поступают в контекст модели.',
      },
      en: {
        title: 'Document search',
        summary: 'I combine keyword and semantic search so the assistant can find relevant passages in company documents.',
        detail: 'In AI News, each newsroom searches its own knowledge base. Text and vector matches provide context for the model.',
      },
    },
    {
      caseId: 'sales-agent',
      stack: 'LangGraph · Langfuse',
      ru: {
        title: 'Проверка ответов ИИ',
        summary: 'Настраиваю повторную проверку черновиков. Человек может исправить текст или отклонить его перед отправкой.',
        detail: 'В агенте для поиска заказов один модуль пишет отклик, другой проверяет его по условиям задачи. Финальный текст согласуется в Telegram.',
      },
      en: {
        title: 'AI response review',
        summary: 'I add a second review pass for drafts. A person can edit or reject the text before sending it.',
        detail: 'In the sales agent, one node drafts a proposal and another checks it against the brief. The final draft goes to Telegram for approval.',
      },
    },
    {
      caseId: 'urfirma-ai',
      stack: 'RAG · CRM',
      ru: {
        title: 'Заявки из чатов в CRM',
        summary: 'Связываю чат на сайте с CRM. Менеджер получает контакты клиента и суть запроса в одной карточке.',
        detail: 'На сайте юридической компании ассистент сохраняет контекст диалога, извлекает контакты и передаёт заявку в CRM примерно за две секунды.',
      },
      en: {
        title: 'Chat to CRM',
        summary: 'I connect website chat to the CRM so the team gets contact details and a request summary in one record.',
        detail: 'The legal assistant keeps conversation context, extracts contact details and transfers the lead to the CRM in about two seconds.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'PostgreSQL · REST API',
      ru: {
        title: 'Публикации по каналам',
        summary: 'Редактор утверждает материал один раз. Если канал недоступен, система повторяет отправку только в него.',
        detail: 'В AI News очередь publish_jobs хранит статус каждой отправки. По журналу ошибок можно найти причину сбоя конкретной интеграции.',
      },
      en: {
        title: 'Multi-channel publishing',
        summary: 'An editor approves an article once. If a channel is unavailable, the system retries only that delivery.',
        detail: 'The AI News publish_jobs queue tracks each delivery. Its error log helps identify the integration that failed.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'Supabase · RLS · RBAC',
      ru: {
        title: 'Работа редакции',
        summary: 'В одной панели редактор видит черновики, очередь публикаций и ошибки. Настраиваю доступ по ролям.',
        detail: 'В AI News роли определяют доступные действия, а политики базы данных ограничивают доступ к записям рабочего пространства.',
      },
      en: {
        title: 'Newsroom operations',
        summary: 'Editors see drafts, queued posts and errors in one dashboard. I configure access by role.',
        detail: 'AI News roles define allowed actions. Database policies restrict access to records in each workspace.',
      },
    },
  ],
  'ai-builder': [
    {
      caseId: 'saas-hub',
      stack: 'SaaS · PostgreSQL',
      ru: {
        title: 'Веб-приложения и SaaS',
        summary: 'Создаю общую платформу для нескольких сайтов. Каждая команда работает со своими данными.',
        detail: 'В Central Automation Hub домен определяет рабочее пространство. Для нового сайта можно использовать уже готовые модули.',
      },
      en: {
        title: 'Web apps and SaaS',
        summary: 'I build shared platforms for multiple sites while keeping each team’s data separate.',
        detail: 'Central Automation Hub routes requests by domain. New sites reuse existing modules.',
      },
    },
    {
      caseId: 'drevo',
      stack: 'React Flow · BFS · DFS',
      ru: {
        title: 'Рабочие интерфейсы',
        summary: 'Создаю интерактивные схемы и карточки для работы с большими наборами связанных данных.',
        detail: 'В семейном архиве на одном холсте размещается более тысячи узлов. Алгоритмы обхода графа определяют степень родства.',
      },
      en: {
        title: 'Interactive interfaces',
        summary: 'I build interactive diagrams and detail views for large collections of connected records.',
        detail: 'The family archive displays over a thousand nodes on one canvas. Graph traversal algorithms determine kinship.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'Supabase · PostgreSQL · REST API',
      ru: {
        title: 'Базы данных и API',
        summary: 'Проектирую структуру данных и подключаю внешние сервисы. Отслеживаю изменения схемы через миграции.',
        detail: 'Для AI News подготовил более 50 миграций и подключил свыше десяти внешних API и CMS.',
      },
      en: {
        title: 'Databases and APIs',
        summary: 'I design data models, connect external services and track schema changes through migrations.',
        detail: 'For AI News I wrote over 50 migrations and integrated more than ten external APIs and CMS platforms.',
      },
    },
    {
      caseId: 'sales-agent',
      stack: 'LangGraph · pgvector · Langfuse',
      ru: {
        title: 'AI-агенты и поиск',
        summary: 'Разделяю задачу между агентами, которые подбирают материалы, пишут текст и проверяют результат.',
        detail: 'В агенте для поиска заказов векторный поиск подбирает примеры из портфолио под конкретное задание. В Langfuse можно проследить каждый этап.',
      },
      en: {
        title: 'AI agents and retrieval',
        summary: 'I split research, writing and review into separate steps handled by specialized agents.',
        detail: 'The sales agent uses vector search to match portfolio examples to a brief. Langfuse traces each step.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'Docker · VPS',
      ru: {
        title: 'Тесты и развёртывание',
        summary: 'Проверяю ключевые сценарии автотестами, упаковываю приложение в контейнеры и запускаю на сервере.',
        detail: 'Для AI News написал более 60 автотестов. Платформа развёрнута в закрытом контуре заказчика.',
      },
      en: {
        title: 'Testing and deployment',
        summary: 'I test critical workflows, package applications in containers and deploy them to a server.',
        detail: 'I wrote over 60 automated tests for AI News. The platform runs in the client’s private environment.',
      },
    },
  ],
}

interface StrengthsShowcaseProps {
  activeRole: StrengthRoleType
  onRoleChange: (role: StrengthRoleType) => void
  onOpenCase: (id: string) => void
  locale?: Locale
}

export function StrengthsShowcase({
  activeRole,
  onRoleChange,
  onOpenCase,
  locale = 'ru',
}: StrengthsShowcaseProps) {
  const tabRefs = useRef<Partial<Record<StrengthRoleType, HTMLButtonElement | null>>>({})
  const ru = locale === 'ru'
  const automation = activeRole === 'ai-automation'
  const heading = automation
    ? ru ? 'Что я автоматизирую' : 'What I automate'
    : ru ? 'Что я разрабатываю' : 'What I build'
  const labels = {
    'ai-automation': ru ? 'AI-интегратор' : 'AI Integrator',
    'ai-builder': ru ? 'Вайбкодер / AI-dev' : 'AI Developer',
  }

  const handleTabKeyDown = useCallback(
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
      onRoleChange(nextRole)
      tabRefs.current[nextRole]?.focus()
    },
    [onRoleChange]
  )

  return (
    <>
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
              {ru ? '02 · Компетенции' : '02 · Skills'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
              {heading}
            </h2>
          </div>

          {/* Компактный синхронизированный переключатель ролей прямо в секции */}
          <div
            role="tablist"
            aria-label={ru ? 'Выбор роли' : 'Select role'}
            className="grid w-full grid-cols-2 items-center gap-1 self-start rounded-xl border border-white/10 bg-slate-900/75 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:shrink-0 sm:self-end"
          >
            {ROLE_ORDER.map((roleId, idx) => {
              const active = activeRole === roleId
              return (
                <button
                  key={roleId}
                  ref={(el) => {
                    tabRefs.current[roleId] = el
                  }}
                  id={`strengths-role-tab-${roleId}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="strengths-role-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onRoleChange(roleId)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`relative rounded-lg px-2.5 py-2 text-center text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:py-1.5 ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="strengths-role-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-lg border border-amber-400/40 bg-amber-400/15`}
                    />
                  )}
                  <span className="relative z-10">{labels[roleId]}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <div
        id="strengths-role-panel"
        role="tabpanel"
        aria-labelledby={`strengths-role-tab-${activeRole}`}
      >
        <div key={activeRole} className="mt-6 divide-y divide-white/15 border-y border-white/15">
          {STRENGTHS[activeRole].map(({ caseId, stack, ...text }, index) => {
            const item = text[locale]
            return (
              <details key={item.title} className="group">
                <summary className="grid cursor-pointer list-none grid-cols-[1.4rem_1fr_auto] items-baseline gap-x-3 gap-y-2 py-5 focus-visible:outline-amber-400 xl:grid-cols-[2rem_30%_1fr_auto] xl:py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-sm text-amber-400" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-medium leading-snug text-slate-50 transition-colors group-hover:text-amber-300 xl:text-[19px]">
                    {item.title}
                  </span>
                  <span className="col-span-2 col-start-2 text-base font-normal leading-relaxed text-pretty text-slate-300 xl:col-span-1 xl:col-start-3">
                    {item.summary}
                  </span>
                  <Plus aria-hidden="true" className="col-start-3 row-start-1 size-5 self-center text-amber-400 transition-transform group-open:rotate-45 xl:col-start-4" />
                </summary>
                <div className="mb-6 ml-9 max-w-3xl border-l-2 border-amber-400/50 pl-4 xl:ml-11">
                  <p className="text-sm font-semibold text-slate-100">{ru ? 'Как реализовано' : 'Implementation'}</p>
                  <p className="mt-1 leading-relaxed text-slate-300">{item.detail}</p>
                  <p className="mt-3 font-mono text-xs text-slate-400">{stack}</p>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpenCase(caseId)}
                    className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-amber-400 hover:underline"
                  >
                    {ru ? 'Открыть кейс' : 'View case'}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </>
  )
}
