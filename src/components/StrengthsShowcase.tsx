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
      stack: 'REST API · Webhooks · Python · PostgreSQL',
      ru: {
        title: 'Интеграции через API',
        summary: 'Соединяю сервисы, чтобы сотруднику не приходилось переносить одни и те же данные из окна в окно.',
        method: 'Определяю, какое событие запустит обмен и в каком формате каждый сервис ждёт данные. Если один из них недоступен, настраиваю повторную отправку.',
        detail: 'В AI News Control Center связал парсеры сайтов и RSS с генерацией контента для Telegram, VK, Дзена и других площадок. Для OpenCart настроил подготовку статьи и SEO-метаданных.',
      },
      en: {
        title: 'API integrations',
        summary: 'I connect services so staff only have to enter information once.',
        method: 'I map the data each service expects, choose an event to trigger the exchange and set up retries for failed requests.',
        detail: 'In AI News Control Center I connected website and RSS parsers to content generation for Telegram, VK, Dzen and other channels. For OpenCart I configured article and SEO metadata generation.',
      },
    },
    {
      caseId: 'urfirma-ai',
      stack: 'Vercel AI SDK · PostgreSQL · Webhooks',
      ru: {
        title: 'ИИ-ассистенты и CRM',
        summary: 'Ассистент уточняет, с чем обратился клиент, и собирает контакты по ходу разговора. Менеджер получает готовую заявку.',
        method: 'Согласую с командой, что понадобится для первого звонка. Сопоставляю данные из переписки с полями CRM и проверяю, как заполняется карточка.',
        detail: 'Для юридической компании связал чат на сайте с CRM. Юрист получает контакты и краткое описание ситуации. Передача готовой заявки занимала около двух секунд.',
      },
      en: {
        title: 'AI assistants and CRM',
        summary: 'The assistant asks follow-up questions and collects contact details as the customer describes the issue. Staff get a complete inquiry.',
        method: 'I ask the team what they need for a first call, map details from the chat to CRM fields and check the resulting record.',
        detail: 'I connected a law firm’s website chat to its CRM. Transferring the contact details and a summary of the issue took about two seconds.',
      },
    },
    {
      caseId: 'medbot',
      stack: 'n8n · Telegram Bot API · PostgreSQL',
      ru: {
        title: 'Автоматизация в n8n',
        summary: 'Разбираю с сотрудниками, как они обрабатывают обращения. Повторяющиеся действия собираю в сценарий, который сам сверяет данные и передаёт результат.',
        method: 'Настраиваю запуск по входящему сообщению. Для текста и голосовых делаю разные ветки, а после расшифровки обрабатываю их одинаково.',
        detail: 'Для клиники собрал сценарий из 75+ узлов. Бот проверял цены и район выезда врача по адресу пациента. До 85% первичных вопросов он решал без администратора.',
      },
      en: {
        title: 'Workflow automation with n8n',
        summary: 'I work with staff to identify repetitive steps in handling requests, then automate the checks and delivery.',
        method: 'An incoming message starts the workflow. Voice notes go through transcription before joining the same path as text messages.',
        detail: 'I built a clinic workflow with over 75 nodes. The bot checked prices and home visit coverage and handled up to 85% of initial questions without staff help.',
      },
    },
    {
      caseId: 'sales-agent',
      stack: 'LangGraph · pgvector · Langfuse · Telegram',
      ru: {
        title: 'ИИ-агенты',
        summary: 'Разделяю работу между агентами. Один ищет подходящие материалы, другой готовит ответ, третий сверяет его с заданием.',
        method: 'Задаю критерии проверки и ограничиваю число доработок. В журнале видно, на каком шаге возникла ошибка и сколько стоили запросы к модели.',
        detail: 'В помощнике для фриланса агент проверяет отклик более чем по 15 критериям. Готовый текст приходит мне в Telegram, и я решаю, отправлять ли его.',
      },
      en: {
        title: 'AI agents',
        summary: 'I split work between agents that find relevant material, draft a response and check it against the brief.',
        method: 'I set review criteria and limit revision attempts. Traces show which step failed and how much the model calls cost.',
        detail: 'My freelance assistant checks each proposal against more than 15 criteria. I review the draft in Telegram and decide whether to send it.',
      },
    },
    {
      caseId: 'saas-hub',
      stack: 'RAG · PostgreSQL · Next.js',
      ru: {
        title: 'Поиск по базе знаний',
        summary: 'Подключаю к ассистенту документы и инструкции компании. Настраиваю, какие материалы он может использовать для ответа.',
        method: 'Сначала определяю, к какому проекту относится вопрос. Поиск идёт только по его документам. Если нужен сотрудник, он получает всю переписку.',
        detail: 'В Central Automation Hub по домену сайта выбирается база знаний конкретного клиента. Так консультант одного сайта не использует документы другого.',
      },
      en: {
        title: 'Knowledge base search',
        summary: 'I connect assistants to company documents and define which sources they can use.',
        method: 'The service identifies the project before searching its documents. If staff need to step in, they receive the conversation history.',
        detail: 'In Central Automation Hub the website domain determines which knowledge base is available. Each assistant can only search its own client’s documents.',
      },
    },
    {
      caseId: 'medbot',
      stack: 'Node.js · PostgreSQL · Telegram Bot API',
      ru: {
        title: 'Рабочие панели',
        summary: 'Собираю обращения и статусы обработки на одном экране. Сотрудник видит, где нужен его ответ и что уже сделал бот.',
        method: 'Связываю панель с базой заявок и настраиваю обновление данных по мере поступления сообщений.',
        detail: 'Для администраторов клиники сделал веб-панель. В ней можно следить за заявками из Telegram, в том числе за теми, которые пациенты оставили ночью.',
      },
      en: {
        title: 'Staff dashboards',
        summary: 'I bring requests and their status together so staff can see what the bot has done and where they need to step in.',
        method: 'I connect the dashboard to the database and update it as messages arrive.',
        detail: 'I built a dashboard for clinic staff to follow Telegram requests, including those submitted overnight.',
      },
    },
  ],
  'ai-builder': [
    {
      caseId: 'saas-hub',
      stack: 'Next.js · React · Node.js · PostgreSQL',
      ru: {
        title: 'Веб-сервисы и SaaS',
        summary: 'Разрабатываю приложения, в которых несколько команд могут работать на общей платформе. У каждой свои настройки и данные.',
        method: 'Использую общие модули для всех сайтов. При входе по домену сервис выбирает настройки клиента, его базу знаний и оформление.',
        detail: 'В Central Automation Hub подключение нового сайта занимало в 10 раз меньше времени. Для каждого запуска больше не требовалась отдельная копия приложения.',
      },
      en: {
        title: 'Web apps and SaaS',
        summary: 'I build shared applications where each team has its own settings and data.',
        method: 'I keep common features in one codebase. The domain selects the client’s settings, documents and design.',
        detail: 'With Central Automation Hub, launching a site was ten times faster because each new site could use the existing application.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'PostgreSQL · Supabase · SQL · RLS',
      ru: {
        title: 'Базы данных и доступ',
        summary: 'Проектирую связи между данными и определяю, кто может их читать и менять. Изменения структуры базы сохраняю в миграциях.',
        method: 'Для каждой роли задаю доступные действия. Отдельно ограничиваю доступ к строкам в самой базе данных.',
        detail: 'В AI News Control Center объединил поиск по словам и по смыслу. При подготовке статьи ИИ получает справочные материалы только из базы своей редакции. Для базы данных подготовил 50+ миграций.',
      },
      en: {
        title: 'Databases and permissions',
        summary: 'I design data relationships, define who can read and change records and track schema changes in migrations.',
        method: 'I define permissions for each role and restrict access to individual rows in the database.',
        detail: 'I combined keyword and semantic search in AI News Control Center. Drafts draw on documents from the current newsroom only. I prepared over 50 database migrations.',
      },
    },
    {
      caseId: 'sales-agent',
      stack: 'Python · LangGraph · Pydantic AI · pgvector',
      ru: {
        title: 'ИИ в приложениях',
        summary: 'Встраиваю поиск и генерацию текста в сервис. Проверяю, что приложение получит от модели данные в нужном формате.',
        method: 'Описываю структуру ответа и проверяю её перед следующим шагом. Если текст не соответствует заданию, возвращаю его на доработку.',
        detail: 'В помощнике для фриланса добавил поиск по удачным откликам. Он подбирает примеры под конкретный заказ, а отдельный модуль проверяет черновик.',
      },
      en: {
        title: 'AI features in web apps',
        summary: 'I add search and text generation to applications and check that model outputs match the format the app expects.',
        method: 'I define an output schema and validate it before the next step. Drafts that miss requirements go back for revision.',
        detail: 'My freelance assistant searches successful proposals for relevant examples. A separate module checks each draft.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'REST API · PostgreSQL · Python',
      ru: {
        title: 'API и фоновые задачи',
        summary: 'Долгие операции выношу в очередь. Пользователь может продолжить работу и позже посмотреть, что выполнилось, а где произошёл сбой.',
        method: 'Разбиваю операцию на независимые задачи. Для каждой храню статус, историю попыток и причину ошибки.',
        detail: 'В AI News Control Center парсеры по расписанию находят новые материалы. После проверки редактором каждая версия статьи или поста попадает в отдельную задачу на отправку. Сбой одного канала можно обработать отдельно.',
      },
      en: {
        title: 'APIs and background jobs',
        summary: 'I queue slow operations so people can keep working and check the outcome later.',
        method: 'I split operations into independent jobs and record the status, attempts and errors for each one.',
        detail: 'In AI News Control Center scheduled parsers collect new stories. After editorial review, each article or social post gets its own delivery job so failed sends can be retried independently.',
      },
    },
    {
      caseId: 'drevo',
      stack: 'TypeScript · React Flow · Supabase',
      ru: {
        title: 'Интерактивные схемы',
        summary: 'Когда в таблице трудно проследить связи, показываю данные на схеме. Из неё можно открыть отдельную запись.',
        method: 'Отделяю расчёты от отрисовки. Один модуль находит связи, другой расставляет элементы так, чтобы было удобно читать схему.',
        detail: 'В семейном древе больше тысячи человек. Можно выбрать двух родственников и увидеть кратчайший путь между ними.',
      },
      en: {
        title: 'Interactive diagrams',
        summary: 'When relationships are hard to follow in a table, I build diagrams with links to individual records.',
        method: 'I separate calculations from rendering. One module finds connections and another arranges the elements on screen.',
        detail: 'The family archive shows more than a thousand people. Select any two relatives to see the shortest path between them.',
      },
    },
    {
      caseId: 'ainews',
      stack: 'Docker · VPS · SQL',
      ru: {
        title: 'Тесты и запуск',
        summary: 'Проверяю ключевые сценарии перед обновлением, разворачиваю приложение на сервере и настраиваю журнал ошибок.',
        method: 'Сверяю поведение сервиса с ТЗ. Для повторяющихся проверок пишу автотесты, а приложение и его зависимости упаковываю в Docker.',
        detail: 'Для AI News Control Center подготовил больше 60 автотестов и передал систему заказчику для работы в закрытом контуре.',
      },
      en: {
        title: 'Testing and deployment',
        summary: 'I check key workflows before a release, deploy the application and set up error logging.',
        method: 'I check the app against the specification, automate recurring tests and package the application and its dependencies in Docker.',
        detail: 'I prepared over 60 automated tests for AI News Control Center and delivered it for use on the client’s infrastructure.',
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
    ? ru ? 'Что я могу внедрить' : 'What I can integrate'
    : ru ? 'Что я разрабатываю' : 'What I build'
  const labels = {
    'ai-automation': ru ? 'AI-интегратор' : 'AI Integrator',
    'ai-builder': ru ? 'AI-разработчик' : 'AI Developer',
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
              {ru ? '02 · Навыки' : '02 · Skills'}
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
                  <p className="text-sm font-semibold text-slate-100">{ru ? 'Как реализую' : 'How I do it'}</p>
                  <p className="mt-1 leading-relaxed text-slate-300">{item.method}</p>
                  <p className="mt-4 text-sm font-semibold text-slate-100">{ru ? 'Пример из проекта' : 'Project example'}</p>
                  <p className="mt-1 leading-relaxed text-slate-300">{item.detail}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={ru ? 'Технологии' : 'Tools'}>
                    {stack.split(' · ').map(tool => (
                      <li key={tool} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-xs text-slate-300">
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpenCase(caseId)}
                    className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-amber-400 hover:underline"
                  >
                    {ru ? 'Посмотреть проект' : 'View project'}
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
