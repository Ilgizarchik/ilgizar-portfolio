import type { Locale } from '@/lib/site'

export type ImpactMetric = {
  label: string
  beforeValue: string
  afterValue: string
  beforePercent: number
  afterPercent: number
  deltaBadge: string
  direction: 'lower-is-better' | 'higher-is-better'
}

export type PipelineStep = {
  id: string
  stage: string
  title: string
  detail: string
  tag: string
}

export type CaseStudy = {
  id: string
  title: string
  shortTitle: string
  description: string
  category: string
  isFlagship?: boolean
  comparisonType?: 'ai' | 'architecture'
  roleSummary: string
  accentColor: string
  accentHex: string

  // Ключевой визуальный показатель на Bento-карточке
  heroMetric: {
    value: string
    label: string
    beforeShort: string
    afterShort: string
    beforeBar: number
    afterBar: number
    deltaBadge: string
  }

  // Интерактивный блок «До / После внедрения» и схема контура внутри Drawer
  impactComparison: {
    headline: string
    summary: string
    metrics: ImpactMetric[]
    pipelineSteps: PipelineStep[]
  }

  // Бизнес-часть
  problem: string
  solution: string[]
  results: { label: string; value: string }[]

  // Техническая часть
  technologies: string[]
  architectureOptions: string[]
}

export const CASES_DATA: CaseStudy[] = [
  {
    id: 'ainews',
    shortTitle: 'AI News Control Center',
    title: 'AI News Control Center: коммерческая AI-платформа',
    description:
      'Коммерческая AI-платформа полного цикла по ТЗ и допсоглашениям: Hybrid RAG с изоляцией данных, очередь publish_jobs с ретраями и дистрибуция в 10+ внешних API и CMS.',
    category: 'Коммерческая AI-платформа · Флагман',
    isFlagship: true,
    roleSummary:
      'Спроектировал архитектуру БД и Hybrid RAG, написал ТЗ, интегрировал 10+ внешних API и CMS, собрал очередь publish_jobs с ретраями, настроил RLS/RBAC и покрыл критичную логику 60+ автотестами.',
    accentColor: 'from-amber-400 to-orange-500',
    accentHex: '#f59e0b',
    heroMetric: {
      value: 'До 90%',
      label: 'экономия ручного времени команды',
      beforeShort: 'Ручной цикл по 10+ площадкам',
      afterShort: 'Очередь publish_jobs < 60 сек',
      beforeBar: 96,
      afterBar: 12,
      deltaBadge: '-90% рутины',
    },
    impactComparison: {
      headline: 'От ручной рутины по 10+ площадкам к управляемой AI-платформе',
      summary:
        'Собрали единый закрытый контур по ТЗ: источники проходят через AI Gate и базу знаний Hybrid RAG, редактор утверждает черновик, а асинхронная очередь рассылает материалы с ретраями и логом событий.',
      metrics: [
        {
          label: 'Доля ручной работы команды',
          beforeValue: '100% ручная подготовка и перенос',
          afterValue: 'Экономия до 90% времени',
          beforePercent: 98,
          afterPercent: 12,
          deltaBadge: '-90% времени',
          direction: 'lower-is-better',
        },
        {
          label: 'Выпуск в 10+ внешних API и CMS',
          beforeValue: 'Поочередный ручной постинг',
          afterValue: '< 60 сек через publish_jobs',
          beforePercent: 92,
          afterPercent: 14,
          deltaBadge: '< 60 сек',
          direction: 'lower-is-better',
        },
        {
          label: 'Контроль релизов и миграций',
          beforeValue: 'Ручные правки без автопроверок',
          afterValue: '60+ автотестов и 50+ SQL-миграций',
          beforePercent: 18,
          afterPercent: 96,
          deltaBadge: '59 тест-файлов',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'ingest',
          stage: '01',
          title: 'Источники и Hybrid RAG',
          detail:
            'Загрузка PDF, RSS и TGStat в pgvector с изоляцией данных по воркспейсам через Supabase RLS и RBAC.',
          tag: 'pgvector · RLS',
        },
        {
          id: 'gate',
          stage: '02',
          title: 'AI Gate и адаптация',
          detail:
            'Оценка релевантности материала и адаптация форматов под требования каждой площадки с проверкой ограничений.',
          tag: 'AI SDK · OpenRouter',
        },
        {
          id: 'hitl',
          stage: '03',
          title: 'Human-in-the-Loop',
          detail:
            'Пошаговое согласование (черновик -> проверка -> публикация) и расписание fixed_schedule без неконтролируемого автопостинга.',
          tag: 'Контроль качества',
        },
        {
          id: 'publish',
          stage: '04',
          title: 'Очередь publish_jobs',
          detail:
            'Асинхронная доставка с ретраями, статусами и логом publish_job_events в 10+ API/CMS (Telegram MTProto, VK, Дзен CDP, OpenCart и др.).',
          tag: '10+ API / CMS',
        },
      ],
    },
    problem:
      'Коммерческий заказ по ТЗ и допсоглашениям. Команде нужна была единая AI-платформа для работы с источниками, корпоративной базой знаний, редакционным согласованием и дистрибуцией материалов в 10+ каналов и CMS. Критичными условиями были строгая изоляция воркспейсов и контролируемые релизы.',
    solution: [
      'Hybrid RAG и изоляция рабочих пространств: Настроил загрузку PDF и документов в pgvector, строгую изоляцию данных по воркспейсам через Supabase RLS и RBAC, а также раздельное управление API-ключами.',
      'AI Gate и интеграция 10+ внешних API/CMS: Реализовал скоринг релевантности источников, мультиформатную адаптацию и публикацию в Telegram (MTProto через Pyrogram + Bot API как резервный транспорт), VK, Яндекс.Дзен (изолированные профили Playwright/CDP для публикации и аналитики), OpenCart CMS, Threads, Facebook, X, MAX, RSS и TGStat.',
      'Очередь publish_jobs и Human-in-the-Loop: Собрал асинхронную очередь задач с ретраями, статусами (blocked / partial / cancelled), журналом диагностики publish_job_events, фиксированным расписанием и пошаговым согласованием (черновик -> проверка -> публикация).',
    ],
    results: [
      { label: 'Экономия времени команды', value: 'До 90%' },
      { label: 'Выпуск в 10+ API / CMS', value: '< 60 сек' },
      { label: 'Автотесты / SQL-миграции', value: '60+ / 50+' },
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Supabase (PostgreSQL, pgvector, RLS)',
      'AI SDK / OpenRouter',
      'Python',
      'Playwright',
      'Pyrogram MTProto',
      'Docker',
    ],
    architectureOptions: [
      'Коммерческая поставка по ТЗ и допсоглашениям с контролируемым релизным циклом',
      'Hybrid RAG (pgvector) с изоляцией данных по воркспейсам на уровне Supabase RLS / RBAC',
      'Асинхронная очередь publish_jobs с ретраями, статусами и журналом диагностики publish_job_events',
      'Python Bridge: Telegram MTProto (Pyrogram), изолированные Playwright/CDP-профили для Дзена и OpenCart CMS',
      '50+ SQL-миграций и 59 тест-файлов (60+ автотестов на Node test runner)',
    ],
  },
  {
    id: 'medbot',
    shortTitle: 'AI-Регистратура',
    title: 'AI-регистратура для частного медицинского центра',
    description:
      'Ассистент клиники в Telegram: прием текстовых и голосовых обращений 24/7, ответы строго по прайсу и зонам выезда, запись на прием и веб-панель для администраторов.',
    category: 'Медицина и автоматизация',
    roleSummary:
      'Спроектировал сценарий на 75+ узлах в n8n, диалоговую логику по базе клиники, распознавание голосовых сообщений и веб-панель контроля для администраторов.',
    accentColor: 'from-cyan-400 to-sky-500',
    accentHex: '#22d3ee',
    heroMetric: {
      value: 'До 85%',
      label: 'первичных вопросов закрывает бот',
      beforeShort: 'Ответы вручную и пауза ночью',
      afterShort: '24/7 запись (+40% ночью), 5x быстрее',
      beforeBar: 94,
      afterBar: 18,
      deltaBadge: '+40% ночью',
    },
    impactComparison: {
      headline: 'Мгновенная обработка заявок 24/7 вместо очередей в чате',
      summary:
        'Пациенты часто пишут вечером или отправляют голосовые сообщения. Сценарий в n8n сам расшифровывает речь, проверяет прайс и зону выезда врача, а администратору отдает готовую карточку.',
      metrics: [
        {
          label: 'Ручная нагрузка на регистратуру',
          beforeValue: '100% первичных чатов вручную',
          afterValue: 'До 85% обращений закрывает бот',
          beforePercent: 100,
          afterPercent: 15,
          deltaBadge: '85% авто',
          direction: 'lower-is-better',
        },
        {
          label: 'Запись пациентов в ночное время',
          beforeValue: 'Заявки ждали администратора до утра',
          afterValue: 'Рост ночной записи на 40%',
          beforePercent: 40,
          afterPercent: 86,
          deltaBadge: '+40% записей',
          direction: 'higher-is-better',
        },
        {
          label: 'Скорость разбора одной заявки',
          beforeValue: 'Ручная сверка прайса и адреса',
          afterValue: 'В 5 раз быстрее с готовой карточкой',
          beforePercent: 90,
          afterPercent: 18,
          deltaBadge: '5x быстрее',
          direction: 'lower-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'intake',
          stage: '01',
          title: 'Текст и голос 24/7',
          detail:
            'Прием сообщений через Telegram Webhooks и расшифровка аудио пациентов через модуль распознавания речи.',
          tag: 'Telegram · Голос',
        },
        {
          id: 'n8n',
          stage: '02',
          title: 'Оркестрация (75+ узлов)',
          detail:
            'Извлечение симптомов и желаемых дат, проверка района выезда врача по картам и расчет стоимости по прайсу клиники.',
          tag: 'n8n · 75+ узлов',
        },
        {
          id: 'db',
          stage: '03',
          title: 'PostgreSQL + Retry Logic',
          detail:
            'Сохранение карточки пациента (имя, телефон, адрес, детали) с логикой повторных попыток при сетевых сбоях.',
          tag: 'PostgreSQL',
        },
        {
          id: 'handoff',
          stage: '04',
          title: 'Веб-панель администратора',
          detail:
            'Живой мониторинг обращений и быстрая передача нестандартных вопросов живому сотруднику (Hand-off).',
          tag: 'Панель админа',
        },
      ],
    },
    problem:
      'Администраторы тратили часы на однотипные вопросы в Telegram: стоимость услуг, состав процедур, районы выезда врача, запись и прослушивание голосовых. В часы пик ответы задерживались, а ночные заявки разбирались только утром.',
    solution: [
      'Сценарий на 75+ узлах и распознавание речи: Настроил обработку текста и голосовых сообщений с извлечением симптомов и дат, проверкой зоны выезда по картам и расчетом цены.',
      'Диалоговая запись 24/7: Ассистент сверяется строго с прайсом и базой знаний клиники, собирает имя, телефон, адрес и детали обращения.',
      'Панель мониторинга и Hand-off: Настроил сохранение заявок в PostgreSQL с Retry Logic и передачу готовой карточки пациента администратору в веб-панель.',
    ],
    results: [
      { label: 'Первичных обращений', value: 'До 85%' },
      { label: 'Рост ночной записи', value: '+40%' },
      { label: 'Обработка заявок', value: 'В 5 раз быстрее' },
    ],
    technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
    architectureOptions: [
      'Оркестрация сценария на 75+ узлов в n8n с проверкой зоны выезда и расчетом прайса',
      'Распознавание голосовых сообщений (Whisper) и извлечение сущностей диалога',
      'Сохранение заявок в PostgreSQL с Retry Logic и живая веб-панель с передачей на администратора',
    ],
  },
  {
    id: 'sales-agent',
    shortTitle: 'Мультиагентный конвейер',
    title: 'Мультиагентный ИИ-конвейер лидогенерации',
    description:
      'Единая эволюционная система поиска заказов на фриланс-биржах: подбор кейсов через динамический RAG, самокоррекция отклика ИИ-критиком и подтверждение в Telegram.',
    category: 'Мультиагентные системы',
    roleSummary:
      'Спроектировал мультиагентный граф LangGraph (Scout, Writer, Critic), динамический RAG на pgvector, телеметрию Langfuse и Human-in-the-Loop контроль через Telegram.',
    accentColor: 'from-violet-400 to-fuchsia-400',
    accentHex: '#a78bfa',
    heroMetric: {
      value: '~1.5 мин',
      label: 'на персональный отклик вместо 15 мин',
      beforeShort: '15-20 мин и до 6 ч/день вручную',
      afterShort: '~1.5 мин · 30% конверсия в диалог',
      beforeBar: 94,
      afterBar: 10,
      deltaBadge: '10x быстрее',
    },
    impactComparison: {
      headline: 'Сжатие цикла отклика в 10 раз с защитой от шаблонов',
      summary:
        'Две последовательные итерации одной системы лидогенерации: от базового графа LangGraph до конвейера с динамическим pgvector RAG, валидацией Pydantic AI и телеметрией в Langfuse.',
      metrics: [
        {
          label: 'Подготовка персонального отклика',
          beforeValue: '15-20 мин ручного разбора и текста',
          afterValue: '~1.5 мин с подбором кейсов (RAG)',
          beforePercent: 95,
          afterPercent: 10,
          deltaBadge: '10x быстрее',
          direction: 'lower-is-better',
        },
        {
          label: 'Ежедневная рутина на бирже',
          beforeValue: 'До 6 часов на мониторинг и отклики',
          afterValue: 'Проверка и клик в Telegram (HITL)',
          beforePercent: 90,
          afterPercent: 15,
          deltaBadge: '-6 ч/день',
          direction: 'lower-is-better',
        },
        {
          label: 'Конверсия отклика в диалог',
          beforeValue: 'Шаблонные отклики без проверки',
          afterValue: '30% конверсия (Critic по 15+ пунктам)',
          beforePercent: 26,
          afterPercent: 86,
          deltaBadge: '30% в диалог',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'scout',
          stage: '01',
          title: 'Агент Scout',
          detail:
            'Мониторинг ленты через Playwright с управлением сессиями и отсев заказов по бюджету, стеку и стоп-словам.',
          tag: 'Playwright · Фильтр',
        },
        {
          id: 'writer',
          stage: '02',
          title: 'Агент Writer + RAG',
          detail:
            'Поиск релевантных прошлых кейсов и успешных откликов в PostgreSQL + pgvector и сборка адресного черновика.',
          tag: 'pgvector RAG',
        },
        {
          id: 'critic',
          stage: '03',
          title: 'Агент Critic (до 3 циклов)',
          detail:
            'Проверка текста по 15+ критериям качества и схемам Pydantic AI с циклом самокоррекции и SQLite-чекпоинтером.',
          tag: 'LangGraph · Critic',
        },
        {
          id: 'telegram',
          stage: '04',
          title: 'Telegram HITL + Langfuse',
          detail:
            'Готовый текст приходит в Telegram (aiogram) на подтверждение в 1 клик. Стоимость и качество шагов пишутся в Langfuse.',
          tag: 'HITL · Langfuse',
        },
      ],
    },
    problem:
      'На фриланс-биржах решает скорость и точность попадания в задачу. Ручной поиск проектов, подбор релевантных кейсов и написание адресного отклика занимали 15-20 минут на заявку и до 6 часов в день.',
    solution: [
      'Граф состояний LangGraph (Scout -> Writer -> Critic): Scout отсеивает заказы по бюджету и критериям, Writer подбирает кейсы через RAG и пишет черновик, Critic проверяет текст по 15+ параметрам с циклом самокоррекции до 3 итераций.',
      'Динамический RAG и устойчивость: Настроил автоматическое сохранение успешных откликов в PostgreSQL + pgvector, персистентность шагов через SQLite-чекпоинтер и валидацию схем через Pydantic AI.',
      'Human-in-the-Loop и телеметрия: Telegram-бот на aiogram присылает готовый отклик на подтверждение в один клик, а стоимость и трассировка вызовов пишутся в Langfuse.',
    ],
    results: [
      { label: 'Конверсия в диалог', value: '30%' },
      { label: 'Экономия времени', value: 'До 6 ч/день' },
      { label: 'Скорость отклика', value: '~1.5 мин' },
    ],
    technologies: [
      'Python 3.13',
      'LangGraph',
      'Pydantic AI',
      'Playwright',
      'PostgreSQL + pgvector',
      'SQLite',
      'aiogram',
      'Langfuse',
    ],
    architectureOptions: [
      'Мультиагентный StateGraph (Scout, Writer, Critic) с циклом самокоррекции до 3 итераций',
      'Динамический RAG на PostgreSQL + pgvector и SQLite-чекпоинтер для восстановления после сбоев',
      'Браузерная автоматизация Playwright с управлением сессиями и телеметрия вызовов в Langfuse',
    ],
  },
  {
    id: 'saas-hub',
    shortTitle: 'Central Automation Hub',
    title: 'Central Automation Hub: мультиарендная SaaS-платформа',
    description:
      'Мультиарендная SaaS-архитектура для сети независимых сайтов с ИИ-консультантами, изоляцией клиентских БД, маршрутизацией по доменам и Hand-off в CRM.',
    category: 'SaaS-архитектура и ИИ',
    roleSummary:
      'Спроектировал мультиарендную БД (Data Isolation), маршрутизацию по доменам, RAG-ассистентов и сценарий передачи сложных диалогов оператору (Hand-off).',
    accentColor: 'from-emerald-400 to-teal-300',
    accentHex: '#34d399',
    heroMetric: {
      value: '10x',
      label: 'ускорение запуска новых сайтов',
      beforeShort: 'Недели на отдельный код и сервер',
      afterShort: 'Часы на едином multi-tenant ядре',
      beforeBar: 95,
      afterBar: 12,
      deltaBadge: 'Часы вместо недель',
    },
    impactComparison: {
      headline: 'Единое SaaS-ядро вместо десятков разрозненных сайтов',
      summary:
        'Вместо копирования репозиториев и ручной настройки серверов под каждый проект платформа определяет клиента по домену, изолирует его БД и подключает нужную базу знаний RAG.',
      metrics: [
        {
          label: 'Запуск нового сайта с ИИ-агентом',
          beforeValue: 'Недели на сборку, БД и деплой',
          afterValue: 'Часы на едином ядре (в 10 раз быстрее)',
          beforePercent: 95,
          afterPercent: 12,
          deltaBadge: '10x быстрее',
          direction: 'lower-is-better',
        },
        {
          label: 'Обслуживание и миграции БД',
          beforeValue: 'Отдельные инстансы и ручные правки',
          afterValue: 'Единые скрипты миграций и Data Isolation',
          beforePercent: 88,
          afterPercent: 18,
          deltaBadge: 'Multi-tenant',
          direction: 'lower-is-better',
        },
        {
          label: 'Контроль качества ответов ИИ',
          beforeValue: 'Свободные ответы без эскалации',
          afterValue: 'Строгий RAG по базе + Hand-off в CRM',
          beforePercent: 30,
          afterPercent: 94,
          deltaBadge: 'RAG + Hand-off',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'routing',
          stage: '01',
          title: 'Domain-based Routing',
          detail:
            'Reverse Proxy и роутер определяют проект по входящему домену и подгружают нужный конфиг дизайна и агента.',
          tag: 'Роутинг доменов',
        },
        {
          id: 'isolation',
          stage: '02',
          title: 'Data Isolation в PostgreSQL',
          detail:
            'Динамическое переключение изолированных баз клиентов и централизованные скрипты одновременных миграций.',
          tag: 'PostgreSQL · SaaS',
        },
        {
          id: 'rag',
          stage: '03',
          title: 'RAG-агент проекта',
          detail:
            'Ассистент консультирует строго по базе знаний конкретного клиента без утечки контекста между проектами.',
          tag: 'Изоляция RAG',
        },
        {
          id: 'crm',
          stage: '04',
          title: 'Hand-off в CRM',
          detail:
            'При нестандартном вопросе или готовности к сделке диалог передается оператору с полной историей контекста.',
          tag: 'Передача в CRM',
        },
      ],
    },
    problem:
      'При расширении сети проектов каждый новый сайт с ИИ-логикой требовал отдельного кода, серверов и баз данных. Это раздувало расходы на поддержку и дробило аналитику заявок.',
    solution: [
      'Multi-tenant Data Isolation: Одно ядро обслуживает сеть независимых проектов с изоляцией данных на уровне СУБД и общими скриптами миграций.',
      'Domain-based Routing: Платформа определяет проект по входящему домену и автоматически подгружает нужный дизайн и профиль ИИ-агента.',
      'Контроль ответов и Hand-off в CRM: Ассистенты отвечают строго по базе знаний проекта (RAG), а сложные обращения передают оператору с сохранением полного контекста диалога.',
    ],
    results: [
      { label: 'Запуск нового проекта', value: '10x быстрее' },
      { label: 'Изоляция данных', value: 'Multi-tenant' },
      { label: 'Контроль ответов', value: 'RAG + Hand-off' },
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Drizzle / Prisma', 'Docker', 'Reverse Proxy'],
    architectureOptions: [
      'Изоляция клиентских данных на уровне СУБД (Multi-tenant Data Isolation) и единые миграции',
      'Domain-based Routing: определение проекта по домену и загрузка конфигурации ИИ-агента',
      'Контроль релевантности по базе знаний (RAG) и передача сложных диалогов человеку (Hand-off в CRM)',
    ],
  },
  {
    id: 'urfirma-ai',
    shortTitle: 'Legal AI Consultant',
    title: 'Юридический сайт с AI-консультантом и CRM-контуром',
    description:
      'Веб-платформа для юридической компании: RAG-консультант с памятью диалога, автоизвлечение контактов и сути запроса, передача карточки в CRM за ~2 сек.',
    category: 'RAG и квалификация лидов',
    roleSummary:
      'Декомпозировал воронку, спроектировал RAG-ассистента с памятью диалога, модуль извлечения сущностей и централизованную панель заявок.',
    accentColor: 'from-amber-400 to-yellow-300',
    accentHex: '#fbbf24',
    heroMetric: {
      value: '~2 сек',
      label: 'передача готового лида в CRM',
      beforeShort: 'Потеря заявок между чатами и формами',
      afterShort: 'Квалификация 24/7 и карточка за ~2 сек',
      beforeBar: 86,
      afterBar: 10,
      deltaBadge: '24/7 · ~2 сек',
    },
    impactComparison: {
      headline: 'От разрозненных заявок к квалификации и CRM-карточке за ~2 секунды',
      summary:
        'Посетитель получает ответ по базе законов и кейсов прямо в диалоге без длинных анкет, а система сама собирает контакты, суть проблемы и отправляет структурированный лид в CRM.',
      metrics: [
        {
          label: 'Доступность первичной консультации',
          beforeValue: 'Только в рабочие часы офиса',
          afterValue: 'Прием и квалификация 24/7',
          beforePercent: 35,
          afterPercent: 100,
          deltaBadge: '24/7 онлайн',
          direction: 'higher-is-better',
        },
        {
          label: 'Передача карточки лида в CRM',
          beforeValue: 'Ручной перенос из форм и чатов',
          afterValue: 'Автоматически за ~2 сек по вебхуку',
          beforePercent: 85,
          afterPercent: 10,
          deltaBadge: '~2 сек',
          direction: 'lower-is-better',
        },
        {
          label: 'Сбор вводных от клиента',
          beforeValue: 'Длинные формы и потеря контекста',
          afterValue: 'Извлечение сущностей из диалога + 1 админка',
          beforePercent: 78,
          afterPercent: 18,
          deltaBadge: '1 админка',
          direction: 'lower-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'chat',
          stage: '01',
          title: 'Чат с памятью диалога',
          detail:
            'Пользователь задает вопрос свободным языком 24/7, система удерживает контекст беседы без повторных уточнений.',
          tag: 'Vercel AI SDK',
        },
        {
          id: 'legal-rag',
          stage: '02',
          title: 'Юридический RAG',
          detail:
            'Поиск релевантных норм и кейсов компании из базы знаний, чтобы ответы оставались предметными.',
          tag: 'RAG · PostgreSQL',
        },
        {
          id: 'extract',
          stage: '03',
          title: 'Извлечение сущностей',
          detail: 'Автоматическое выделение контактов, бюджета и сути проблемы прямо из текста диалога.',
          tag: 'Извлечение данных',
        },
        {
          id: 'webhook',
          stage: '04',
          title: 'CRM Webhook (~2 сек)',
          detail: 'Квалифицированная карточка лида мгновенно попадает в единую панель управления и CRM.',
          tag: 'Webhooks · CRM',
        },
      ],
    },
    problem:
      'Посетители юридического сайта задавали десятки типовых вопросов до заявки, а обращения терялись между сайтом, чатом, мессенджерами и CRM без единого контура учета.',
    solution: [
      'RAG-консультант с памятью диалога: Ассистент отвечает по базе законов и кейсов компании, удерживает контекст беседы и аккуратно ведет к целевому шагу.',
      'Автоматическое извлечение сущностей: Система выделяет из свободной речи контакты, суть проблемы и бюджет без громоздких анкет.',
      'Единая панель и CRM-интеграция: Квалифицированная карточка лида автоматически уходит в общую админку и CRM по вебхукам за ~2 секунды.',
    ],
    results: [
      { label: 'Прием обращений', value: '24/7' },
      { label: 'Передача лида в CRM', value: '~2 сек' },
      { label: 'Контур управления', value: '1 админка' },
    ],
    technologies: ['Next.js', 'React', 'Vercel AI SDK', 'RAG', 'PostgreSQL', 'Supabase', 'Webhooks / CRM'],
    architectureOptions: [
      'Память диалога и RAG-поиск по юридической базе знаний и кейсам компании',
      'Извлечение структурированных сущностей (контакты, суть запроса, бюджет) из свободной речи',
      'Централизованная панель заявок с маршрутизацией и передачей в CRM по вебхукам',
    ],
  },
  {
    id: 'drevo',
    shortTitle: 'Genealogy Viz Platform',
    title: 'Платформа семейных архивов и визуализации графа связей',
    description:
      'Интерактивная платформа для семейных архивов: бесконечный холст ReactFlow на 1000+ узлов, карточки персон и расчет степени родства алгоритмами BFS/DFS.',
    category: 'Платформы и визуализация данных',
    comparisonType: 'architecture',
    roleSummary:
      'Спроектировал модульную архитектуру (Data Hooks / Computation / UI), бесконечный холст ReactFlow и графовые алгоритмы расчета родства (BFS/DFS).',
    accentColor: 'from-teal-400 to-emerald-500',
    accentHex: '#2dd4bf',
    heroMetric: {
      value: '1000+',
      label: 'узлов на холсте без просадки FPS',
      beforeShort: 'Путаница в таблицах и пересечения веток',
      afterShort: 'Бесконечный холст + авторасчет BFS/DFS',
      beforeBar: 24,
      afterBar: 96,
      deltaBadge: 'BFS / DFS',
    },
    impactComparison: {
      headline: 'От плоских таблиц к интерактивному графу на 1000+ узлов',
      summary:
        'Разделили хранение данных, математику графа и рендер интерфейса на три независимых слоя. Холст раскладывает поколения без пересечений и автоматически находит кратчайший путь родства.',
      metrics: [
        {
          label: 'Масштабируемость визуального графа',
          beforeValue: 'Списки и таблицы ломаются на сотнях связей',
          afterValue: '1000+ узлов без падения FPS (в т.ч. mobile)',
          beforePercent: 22,
          afterPercent: 96,
          deltaBadge: '1000+ узлов',
          direction: 'higher-is-better',
        },
        {
          label: 'Определение степени родства',
          beforeValue: 'Ручной просмотр веток поколений',
          afterValue: 'Автопоиск кратчайшего пути (BFS / DFS)',
          beforePercent: 86,
          afterPercent: 12,
          deltaBadge: 'BFS / DFS',
          direction: 'lower-is-better',
        },
        {
          label: 'Чистота и развитие архитектуры',
          beforeValue: 'Перегруженный монолитный интерфейс',
          afterValue: '3 слоя: Data Hooks / Computation / UI',
          beforePercent: 28,
          afterPercent: 94,
          deltaBadge: '3 модуля',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'data-hooks',
          stage: '01',
          title: 'Data Hooks (Supabase)',
          detail:
            'Загрузка и синхронизация карточек персон, документов и связей из PostgreSQL / Supabase.',
          tag: 'Supabase · Данные',
        },
        {
          id: 'bfs-dfs',
          stage: '02',
          title: 'Computation Layer (BFS / DFS)',
          detail:
            'Обход графа для автоматического вычисления кратчайшего пути родства и генерации текстового описания связи.',
          tag: 'BFS / DFS',
        },
        {
          id: 'layout',
          stage: '03',
          title: 'Custom Layouting Engine',
          detail: 'Математическая раскладка поколений и ветвей на бесконечном холсте без пересечения линий.',
          tag: 'Движок раскладки',
        },
        {
          id: 'canvas',
          stage: '04',
          title: 'Presentation (ReactFlow)',
          detail: 'Плавный интерактивный рендеринг 1000+ узлов с карточками архива без просадок FPS.',
          tag: 'ReactFlow · 1000+',
        },
      ],
    },
    problem:
      'Таблицы и плоские списки перестают работать, когда в семейном архиве сотни персон, документы, фотографии и пересекающиеся ветви поколений.',
    solution: [
      'Интерактивный холст (Custom Layouting Engine): Собрал бесконечный холст на ReactFlow с математической моделью раскладки узлов и поколений без пересечения линий.',
      'Графовые алгоритмы родства (BFS/DFS): Реализовал автоматический поиск кратчайшего пути между персонами и генерацию понятного текстового описания родства.',
      'Модульная архитектура: Разделил логику на Data Hooks (состояние), Computation Layer (расчет связей) и Presentation Layer (интерфейс) для стабильной работы на больших графах.',
    ],
    results: [
      { label: 'Узлов без лагов', value: '1000+' },
      { label: 'Поиск родства', value: 'BFS / DFS' },
      { label: 'Архитектура', value: '3 модуля' },
    ],
    technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
    architectureOptions: [
      'Разделение на Data Hooks, Computation Layer и Presentation Layer вместо перегруженного монолита',
      'Custom Layouting Engine для автоматического выравнивания ветвей и поколений без пересечений',
      'Алгоритмы поиска в графе (BFS/DFS) для вычисления кратчайшего пути родства',
    ],
  },
]

export const CASES_DATA_EN: CaseStudy[] = [
  {
    id: 'ainews',
    shortTitle: 'AI News Control Center',
    title: 'AI News Control Center: Commercial AI Platform',
    description:
      'Commercial full-cycle AI platform delivered to specification: Hybrid RAG with workspace isolation, async publish_jobs queue with retries, and 10+ external API/CMS integrations.',
    category: 'Commercial AI Platform · Flagship',
    isFlagship: true,
    roleSummary:
      'Designed PostgreSQL & Hybrid RAG architecture, wrote technical specs, integrated 10+ external APIs/CMS, built the publish_jobs retry queue, configured RLS/RBAC, and covered core logic with 60+ automated tests.',
    accentColor: 'from-amber-400 to-orange-500',
    accentHex: '#f59e0b',
    heroMetric: {
      value: 'Up to 90%',
      label: 'manual team time saved',
      beforeShort: 'Manual workflow across 10+ channels',
      afterShort: 'publish_jobs queue < 60 sec',
      beforeBar: 96,
      afterBar: 12,
      deltaBadge: '-90% routine',
    },
    impactComparison: {
      headline: 'From manual multi-channel routine to a controlled AI platform',
      summary:
        'Built an isolated closed-loop system to technical spec: sources pass through AI Gate and Hybrid RAG, editors approve drafts via Human-in-the-Loop, and an async queue dispatches releases with retries and event logs.',
      metrics: [
        {
          label: 'Share of manual team work',
          beforeValue: '100% manual prep & copy-pasting',
          afterValue: 'Up to 90% time saved',
          beforePercent: 98,
          afterPercent: 12,
          deltaBadge: '-90% time',
          direction: 'lower-is-better',
        },
        {
          label: 'Release across 10+ APIs & CMS',
          beforeValue: 'Sequential manual posting',
          afterValue: '< 60 sec via publish_jobs queue',
          beforePercent: 92,
          afterPercent: 14,
          deltaBadge: '< 60 sec',
          direction: 'lower-is-better',
        },
        {
          label: 'Release & schema governance',
          beforeValue: 'Manual edits without autotests',
          afterValue: '60+ autotests & 50+ SQL migrations',
          beforePercent: 18,
          afterPercent: 96,
          deltaBadge: '59 test files',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'ingest',
          stage: '01',
          title: 'Sources & Hybrid RAG',
          detail:
            'PDF, RSS, and TGStat ingestion into pgvector with strict workspace isolation enforced by Supabase RLS and RBAC.',
          tag: 'pgvector · RLS',
        },
        {
          id: 'gate',
          stage: '02',
          title: 'AI Gate & Adaptation',
          detail:
            'Relevance scoring and multi-format content adaptation matching each target channel constraints and formatting rules.',
          tag: 'AI SDK · OpenRouter',
        },
        {
          id: 'hitl',
          stage: '03',
          title: 'Human-in-the-Loop',
          detail:
            'Multi-stage editorial sign-off (draft -> review -> publish) and fixed_schedule dispatch without uncontrolled auto-posting.',
          tag: 'Quality control',
        },
        {
          id: 'publish',
          stage: '04',
          title: 'publish_jobs Queue',
          detail:
            'Async delivery with retries, status tracking, and publish_job_events logs across 10+ APIs/CMS (Telegram MTProto, VK, Dzen CDP, OpenCart, etc.).',
          tag: '10+ API / CMS',
        },
      ],
    },
    problem:
      'Delivered under commercial technical specifications and addenda: the team needed a reliable AI platform for source ingestion, isolated corporate knowledge bases, editorial approval, and distribution to 10+ channels and CMS platforms with strict workspace isolation.',
    solution: [
      'Hybrid RAG & workspace isolation: Configured PDF/document ingestion into pgvector, strict workspace isolation via Supabase RLS and RBAC, and scoped API key management.',
      'AI Gate & 10+ external API/CMS integrations: Implemented relevance scoring, multi-format adaptation, and publishing to Telegram (MTProto via Pyrogram + Bot API fallback), VK, Yandex Dzen (isolated Playwright/CDP profiles for publishing and analytics), OpenCart CMS, Threads, Facebook, X, MAX, RSS, and TGStat.',
      'Async publish_jobs queue & Human-in-the-Loop: Built a retryable task queue with blocked/partial/cancelled statuses, diagnostic logs (publish_job_events), fixed schedules, and step-by-step approval.',
    ],
    results: [
      { label: 'Team time saved', value: 'Up to 90%' },
      { label: '10+ API / CMS release', value: '< 60 sec' },
      { label: 'Autotests / Migrations', value: '60+ / 50+' },
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Supabase (PostgreSQL, pgvector, RLS)',
      'AI SDK / OpenRouter',
      'Python',
      'Playwright',
      'Pyrogram MTProto',
      'Docker',
    ],
    architectureOptions: [
      'Commercial delivery under specs & addenda with controlled release discipline',
      'Hybrid RAG (pgvector) with workspace isolation via Supabase RLS / RBAC',
      'Async publish_jobs queue with retries, statuses, and publish_job_events diagnostics',
      'Python Bridge: Telegram MTProto (Pyrogram), isolated Playwright/CDP profiles for Dzen and OpenCart CMS',
      '50+ SQL migrations and 59 test files (60+ automated tests on Node test runner)',
    ],
  },
  {
    id: 'medbot',
    shortTitle: 'AI Receptionist',
    title: 'AI Receptionist for a Private Medical Center',
    description:
      'Telegram clinic assistant: 24/7 handling of text and voice inquiries, answers grounded in pricing and visit zones, appointment booking, and admin web dashboard.',
    category: 'Healthcare & Automation',
    roleSummary:
      'Designed a 75+ node n8n workflow, clinic knowledge-base dialogue logic, voice transcription, and administrator monitoring dashboard.',
    accentColor: 'from-cyan-400 to-sky-500',
    accentHex: '#22d3ee',
    heroMetric: {
      value: 'Up to 85%',
      label: 'primary inquiries handled by bot',
      beforeShort: 'Manual replies & overnight pause',
      afterShort: '24/7 booking (+40% night), 5x faster',
      beforeBar: 94,
      afterBar: 18,
      deltaBadge: '+40% night',
    },
    impactComparison: {
      headline: 'Instant 24/7 intake instead of morning chat backlogs',
      summary:
        'Patients often message at night or send voice notes. The n8n pipeline transcribes audio, checks the clinic price list and house-call map zones, and hands a structured card to admins.',
      metrics: [
        {
          label: 'Manual front-desk load',
          beforeValue: '100% primary chats manual',
          afterValue: 'Up to 85% closed by assistant',
          beforePercent: 100,
          afterPercent: 15,
          deltaBadge: '85% auto',
          direction: 'lower-is-better',
        },
        {
          label: 'Overnight patient bookings',
          beforeValue: 'Leads waited until morning',
          afterValue: '+40% overnight booking growth',
          beforePercent: 40,
          afterPercent: 86,
          deltaBadge: '+40% bookings',
          direction: 'higher-is-better',
        },
        {
          label: 'Single inquiry handling speed',
          beforeValue: 'Manual price & district lookup',
          afterValue: '5x faster with structured card',
          beforePercent: 90,
          afterPercent: 18,
          deltaBadge: '5x faster',
          direction: 'lower-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'intake',
          stage: '01',
          title: 'Text & Voice 24/7',
          detail:
            'Receives messages via Telegram Webhooks and transcribes patient voice notes using speech recognition.',
          tag: 'Telegram · Voice',
        },
        {
          id: 'n8n',
          stage: '02',
          title: 'Orchestration (75+ nodes)',
          detail:
            'Extracts symptoms and preferred dates, validates doctor visit zones on the map, and calculates pricing from clinic rules.',
          tag: 'n8n · 75+ nodes',
        },
        {
          id: 'db',
          stage: '03',
          title: 'PostgreSQL + Retry Logic',
          detail:
            'Persists patient intake cards (name, phone, address, case details) with network retry protection.',
          tag: 'PostgreSQL',
        },
        {
          id: 'handoff',
          stage: '04',
          title: 'Admin Web Dashboard',
          detail:
            'Live monitoring console allowing rapid human handoff for complex clinical or scheduling cases.',
          tag: 'Admin panel',
        },
      ],
    },
    problem:
      'Clinic administrators spent hours replying to repetitive Telegram questions on procedure prices, house-call zones, scheduling, and listening to voice notes. Peak hours caused slow replies and night inquiries waited until morning.',
    solution: [
      '75+ node workflow & voice recognition: Configured text and audio processing extracting symptoms and dates, validating visit zones via maps, and calculating service prices.',
      '24/7 booking dialogue: Assistant stays strictly aligned with clinic pricing and knowledge base while collecting patient contact details and case context.',
      'Monitoring dashboard & handoff: Implemented retry-safe PostgreSQL persistence and clean handoff cards to the administrator web console.',
    ],
    results: [
      { label: 'Primary inquiries', value: 'Up to 85%' },
      { label: 'Overnight bookings', value: '+40%' },
      { label: 'Processing speed', value: '5x faster' },
    ],
    technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
    architectureOptions: [
      '75+ node n8n orchestration with visit-zone checks and clinic pricing lookup',
      'Voice message transcription (Whisper) and structured dialogue entity extraction',
      'PostgreSQL persistence with retry logic and live admin handoff dashboard',
    ],
  },
  {
    id: 'sales-agent',
    shortTitle: 'Multi-Agent Pipeline',
    title: 'Multi-Agent AI Lead Generation Pipeline',
    description:
      'Evolving two-iteration freelance order discovery system: dynamic pgvector RAG case matching, AI-critic self-correction, and 1-click Telegram approval.',
    category: 'Multi-Agent Systems',
    roleSummary:
      'Designed the LangGraph StateGraph (Scout, Writer, Critic), dynamic pgvector RAG, Langfuse telemetry, and Telegram Human-in-the-Loop approval.',
    accentColor: 'from-violet-400 to-fuchsia-400',
    accentHex: '#a78bfa',
    heroMetric: {
      value: '~1.5 min',
      label: 'per tailored proposal instead of 15 min',
      beforeShort: '15-20 min & up to 6h/day manual',
      afterShort: '~1.5 min · 30% reply-to-dialogue rate',
      beforeBar: 94,
      afterBar: 10,
      deltaBadge: '10x faster',
    },
    impactComparison: {
      headline: '10x faster proposal cycle without generic copy-paste',
      summary:
        'Two sequential iterations of one lead-gen system: evolving from a baseline LangGraph workflow to dynamic pgvector RAG case retrieval, Pydantic AI schema validation, and Langfuse tracing.',
      metrics: [
        {
          label: 'Tailored proposal preparation',
          beforeValue: '15-20 min manual reading & writing',
          afterValue: '~1.5 min with RAG case selection',
          beforePercent: 95,
          afterPercent: 10,
          deltaBadge: '10x faster',
          direction: 'lower-is-better',
        },
        {
          label: 'Daily marketplace routine',
          beforeValue: 'Up to 6 hours monitoring & bidding',
          afterValue: 'Review & 1-click approval in Telegram',
          beforePercent: 90,
          afterPercent: 15,
          deltaBadge: '-6 h/day',
          direction: 'lower-is-better',
        },
        {
          label: 'Proposal-to-dialogue conversion',
          beforeValue: 'Generic template replies',
          afterValue: '30% conversion into live dialogue',
          beforePercent: 25,
          afterPercent: 86,
          deltaBadge: '30% dialogue rate',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'scout',
          stage: '01',
          title: 'Scout Agent',
          detail:
            'Monitors incoming listings via Playwright session control and filters orders by budget, stack fit, and stop-words.',
          tag: 'Playwright · Filter',
        },
        {
          id: 'writer',
          stage: '02',
          title: 'Writer Agent + RAG',
          detail:
            'Retrieves matching past case studies and winning bids from PostgreSQL + pgvector to compose a tailored draft.',
          tag: 'pgvector RAG',
        },
        {
          id: 'critic',
          stage: '03',
          title: 'Critic Agent (up to 3 loops)',
          detail:
            'Evaluates the draft against 15+ quality criteria and Pydantic AI schemas with self-correction loops and SQLite checkpointing.',
          tag: 'LangGraph · Critic',
        },
        {
          id: 'telegram',
          stage: '04',
          title: 'Telegram HITL + Langfuse',
          detail:
            'Sends final candidate proposals to Telegram (aiogram) for 1-click sign-off while tracing cost and quality in Langfuse.',
          tag: 'HITL · Langfuse',
        },
      ],
    },
    problem:
      'On competitive freelance marketplaces, response speed and relevance decide deal flow. Manually scanning listings, finding relevant past cases, and tailoring bids took 15-20 minutes per order and up to 6 hours per day.',
    solution: [
      'LangGraph StateGraph (Scout -> Writer -> Critic): Scout filters briefs by budget and rules, Writer queries RAG for proof cases and drafts responses, Critic checks 15+ rules with up to 3 self-correction passes.',
      'Dynamic RAG & resilience: Indexed successful bids in PostgreSQL + pgvector, added SQLite state checkpointers for crash recovery, and enforced strict schemas via Pydantic AI.',
      'Human-in-the-Loop & telemetry: Telegram bot (aiogram) delivers drafts for 1-click approval while Langfuse tracks token spend and trace quality.',
    ],
    results: [
      { label: 'Dialogue conversion', value: '30%' },
      { label: 'Time saved', value: 'Up to 6h/day' },
      { label: 'Response speed', value: '~1.5 min' },
    ],
    technologies: [
      'Python 3.13',
      'LangGraph',
      'Pydantic AI',
      'Playwright',
      'PostgreSQL + pgvector',
      'SQLite',
      'aiogram',
      'Langfuse',
    ],
    architectureOptions: [
      'Multi-agent StateGraph (Scout, Writer, Critic) with up to 3 self-correction iterations',
      'Dynamic RAG on PostgreSQL + pgvector with SQLite checkpointer for fault recovery',
      'Playwright browser session automation with Langfuse call telemetry',
    ],
  },
  {
    id: 'saas-hub',
    shortTitle: 'Central Automation Hub',
    title: 'Central Automation Hub: Multi-tenant SaaS Platform',
    description:
      'Multi-tenant SaaS core for operating independent web projects with AI consultants, tenant database isolation, domain routing, and CRM handoff.',
    category: 'SaaS Architecture & AI',
    roleSummary:
      'Designed multi-tenant PostgreSQL isolation, domain-based routing, scoped RAG assistants, and complex dialogue handoff to human CRM agents.',
    accentColor: 'from-emerald-400 to-teal-300',
    accentHex: '#34d399',
    heroMetric: {
      value: '10x',
      label: 'faster launch for new client sites',
      beforeShort: 'Weeks per separate repo & server',
      afterShort: 'Hours on unified multi-tenant core',
      beforeBar: 95,
      afterBar: 12,
      deltaBadge: 'Hours vs weeks',
    },
    impactComparison: {
      headline: 'One multi-tenant core replacing scattered site deployments',
      summary:
        'Instead of cloning repositories and maintaining separate servers per project, the platform resolves tenants by domain, isolates PostgreSQL instances, and binds project-specific RAG knowledge bases.',
      metrics: [
        {
          label: 'Spinning up a new AI-powered site',
          beforeValue: 'Weeks for custom build, DB & deploy',
          afterValue: 'Hours on unified core (10x faster)',
          beforePercent: 95,
          afterPercent: 12,
          deltaBadge: '10x faster',
          direction: 'lower-is-better',
        },
        {
          label: 'Database maintenance & migrations',
          beforeValue: 'Separate servers & manual patches',
          afterValue: 'Unified migration scripts & Data Isolation',
          beforePercent: 88,
          afterPercent: 18,
          deltaBadge: 'Multi-tenant',
          direction: 'lower-is-better',
        },
        {
          label: 'AI response governance',
          beforeValue: 'Ungrounded chat without escalation',
          afterValue: 'Strict tenant RAG + CRM Hand-off',
          beforePercent: 30,
          afterPercent: 94,
          deltaBadge: 'RAG + Hand-off',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'routing',
          stage: '01',
          title: 'Domain-based Routing',
          detail:
            'Reverse proxy and app router detect incoming hostnames and load tenant-specific UI themes and AI agent configs.',
          tag: 'Domain routing',
        },
        {
          id: 'isolation',
          stage: '02',
          title: 'PostgreSQL Data Isolation',
          detail:
            'Dynamic tenant database resolution with unified automated schema migration scripts.',
          tag: 'PostgreSQL · SaaS',
        },
        {
          id: 'rag',
          stage: '03',
          title: 'Project-Scoped RAG Agent',
          detail:
            'Assistant grounds replies strictly inside the active tenant knowledge base with zero cross-tenant leakage.',
          tag: 'Isolated RAG',
        },
        {
          id: 'crm',
          stage: '04',
          title: 'CRM Handoff',
          detail:
            'On complex edge cases or deal readiness, full conversation context transfers cleanly to a live operator.',
          tag: 'CRM routing',
        },
      ],
    },
    problem:
      'Scaling a network of client websites required maintaining separate repositories, servers, and databases for each launch — inflating maintenance overhead and fragmenting lead analytics.',
    solution: [
      'Multi-tenant Data Isolation: Single shared core running isolated per-project PostgreSQL instances with unified schema migration tooling.',
      'Domain-based Routing: Resolves the client project by hostname and injects dedicated branding and AI assistant configuration automatically.',
      'Grounded RAG & CRM Handoff: Agents answer strictly from tenant knowledge bases and escalate non-standard inquiries to human operators with full dialogue context.',
    ],
    results: [
      { label: 'New project launch', value: '10x faster' },
      { label: 'Data separation', value: 'Multi-tenant' },
      { label: 'Answer control', value: 'RAG + Hand-off' },
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Drizzle / Prisma', 'Docker', 'Reverse Proxy'],
    architectureOptions: [
      'Database-level Multi-tenant Data Isolation with unified migration scripts',
      'Domain-based Routing detecting project configuration and AI agent profile dynamically',
      'Knowledge-base grounded RAG responses with clean escalation (CRM Hand-off)',
    ],
  },
  {
    id: 'urfirma-ai',
    shortTitle: 'Legal AI Consultant',
    title: 'Law Firm Website with AI Consultant & CRM Loop',
    description:
      'Legal web platform featuring a memory-enabled RAG consultant, automatic entity extraction for contacts and case details, and CRM handoff in ~2 sec.',
    category: 'RAG & Lead Qualification',
    roleSummary:
      'Decomposed lead funnels, designed the memory-enabled RAG consultant, built conversational entity extraction, and unified incoming leads in an admin CRM console.',
    accentColor: 'from-amber-400 to-yellow-300',
    accentHex: '#fbbf24',
    heroMetric: {
      value: '~2 sec',
      label: 'qualified lead delivery to CRM',
      beforeShort: 'Leads lost between chats & forms',
      afterShort: '24/7 intake & CRM card in ~2 sec',
      beforeBar: 86,
      afterBar: 10,
      deltaBadge: '24/7 · ~2 sec',
    },
    impactComparison: {
      headline: 'From fragmented inquiries to structured CRM leads in ~2 seconds',
      summary:
        'Prospective clients get answers grounded in legal practice and firm cases inside dialogue without tedious web forms, while contacts and case parameters route cleanly to CRM.',
      metrics: [
        {
          label: 'Primary consultation availability',
          beforeValue: 'Limited to office working hours',
          afterValue: '24/7 automated intake & qualification',
          beforePercent: 35,
          afterPercent: 100,
          deltaBadge: '24/7 online',
          direction: 'higher-is-better',
        },
        {
          label: 'Lead card handoff to CRM',
          beforeValue: 'Manual copying from forms & chats',
          afterValue: 'Automated webhook delivery in ~2 sec',
          beforePercent: 85,
          afterPercent: 10,
          deltaBadge: '~2 sec',
          direction: 'lower-is-better',
        },
        {
          label: 'Client context collection',
          beforeValue: 'Long static forms & lost context',
          afterValue: 'Dialogue entity extraction + 1 console',
          beforePercent: 78,
          afterPercent: 18,
          deltaBadge: '1 admin panel',
          direction: 'lower-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'chat',
          stage: '01',
          title: 'Memory-Enabled Chat',
          detail:
            'Visitors ask legal questions in natural language 24/7 while the assistant retains session context without repeating prompts.',
          tag: 'Vercel AI SDK',
        },
        {
          id: 'legal-rag',
          stage: '02',
          title: 'Legal Knowledge RAG',
          detail:
            'Retrieves relevant statutes and real firm case precedents so answers stay accurate and practical.',
          tag: 'RAG · PostgreSQL',
        },
        {
          id: 'extract',
          stage: '03',
          title: 'Entity Extraction',
          detail:
            'Automatically structures phone numbers, budget cues, and legal issue summaries directly from free-form dialogue.',
          tag: 'Data extraction',
        },
        {
          id: 'webhook',
          stage: '04',
          title: 'CRM Webhook (~2 sec)',
          detail:
            'Qualified lead cards land instantly in the unified admin panel and external CRM pipeline.',
          tag: 'Webhooks · CRM',
        },
      ],
    },
    problem:
      'Prospective legal clients ask dozens of preliminary questions before sharing a phone number, while scattered site forms and chats caused slow callbacks and dropped leads.',
    solution: [
      'Memory-enabled RAG consultant: Answers legal questions using curated knowledge and firm cases while keeping conversational context across turns.',
      'Structured entity extraction: Parses contact details, request scope, and urgency straight from natural chat messages.',
      'Centralized console & CRM webhooks: Dispatches qualified lead cards into one admin panel and CRM within ~2 seconds.',
    ],
    results: [
      { label: 'Inquiry intake', value: '24/7' },
      { label: 'CRM handoff', value: '~2 sec' },
      { label: 'Control loop', value: '1 console' },
    ],
    technologies: ['Next.js', 'React', 'Vercel AI SDK', 'RAG', 'PostgreSQL', 'Supabase', 'Webhooks / CRM'],
    architectureOptions: [
      'Conversational memory paired with RAG search across legal knowledge and case precedents',
      'Structured entity extraction (contacts, legal topic, scope) from free-form text',
      'Centralized lead management console with instant webhook CRM routing',
    ],
  },
  {
    id: 'drevo',
    shortTitle: 'Genealogy Viz Platform',
    title: 'Family Archive & Interactive Relationship Graph Platform',
    description:
      'Interactive genealogy web platform featuring an infinite ReactFlow canvas for 1000+ nodes, archival person records, and BFS/DFS kinship pathfinding.',
    category: 'Platforms & Data Viz',
    comparisonType: 'architecture',
    roleSummary:
      'Architected a 3-layer modular design (Data Hooks / Computation / UI), infinite ReactFlow canvas layouting, and BFS/DFS kinship traversal algorithms.',
    accentColor: 'from-teal-400 to-emerald-500',
    accentHex: '#2dd4bf',
    heroMetric: {
      value: '1000+',
      label: 'graph nodes rendered without FPS drops',
      beforeShort: 'Tangled spreadsheets & overlapping trees',
      afterShort: 'Infinite canvas + BFS/DFS kinship engine',
      beforeBar: 24,
      afterBar: 96,
      deltaBadge: 'BFS / DFS',
    },
    impactComparison: {
      headline: 'From flat spreadsheets to an interactive 1000+ node graph',
      summary:
        'Decoupled persistence, graph mathematics, and UI rendering into three strict layers. The layout engine aligns generations without crossing edges and computes shortest kinship paths automatically.',
      metrics: [
        {
          label: 'Visual graph scalability',
          beforeValue: 'Tables break down at hundreds of links',
          afterValue: '1000+ nodes at smooth FPS (incl. mobile)',
          beforePercent: 22,
          afterPercent: 96,
          deltaBadge: '1000+ nodes',
          direction: 'higher-is-better',
        },
        {
          label: 'Kinship degree lookup',
          beforeValue: 'Manual tracing across branches',
          afterValue: 'Automatic shortest path (BFS / DFS)',
          beforePercent: 86,
          afterPercent: 12,
          deltaBadge: 'BFS / DFS',
          direction: 'lower-is-better',
        },
        {
          label: 'Architectural maintainability',
          beforeValue: 'Overloaded monolithic UI components',
          afterValue: '3 layers: Data Hooks / Computation / UI',
          beforePercent: 28,
          afterPercent: 94,
          deltaBadge: '3 modules',
          direction: 'higher-is-better',
        },
      ],
      pipelineSteps: [
        {
          id: 'data-hooks',
          stage: '01',
          title: 'Data Hooks (Supabase)',
          detail:
            'Loads and synchronizes archival person profiles, documents, and family edges from PostgreSQL / Supabase.',
          tag: 'Supabase · Data',
        },
        {
          id: 'bfs-dfs',
          stage: '02',
          title: 'Computation Layer (BFS / DFS)',
          detail:
            'Traverses the graph to calculate shortest kinship distance and generate human-readable relationship labels.',
          tag: 'BFS / DFS',
        },
        {
          id: 'layout',
          stage: '03',
          title: 'Custom Layouting Engine',
          detail:
            'Computes generational coordinates automatically to prevent crossing edges across multi-branch lineages.',
          tag: 'Layout Engine',
        },
        {
          id: 'canvas',
          stage: '04',
          title: 'ReactFlow Infinite Canvas',
          detail:
            'Smooth interactive rendering of 1000+ nodes and archival cards without viewport FPS drops.',
          tag: 'ReactFlow · 1000+',
        },
      ],
    },
    problem:
      'Flat tables and spreadsheets break down when family archives grow to hundreds of relatives, archival scans, photos, and multi-generational cross-links.',
    solution: [
      'Custom Layouting Engine: Built an infinite ReactFlow canvas using mathematical generational alignment without overlapping edge lines.',
      'BFS/DFS kinship pathfinding: Implemented shortest-path graph traversal between any two individuals with clear human-readable kinship descriptions.',
      'Three-layer architecture: Separated Data Hooks (state), Computation Layer (graph math), and Presentation Layer (UI) to sustain large graph scale.',
    ],
    results: [
      { label: 'Smooth nodes', value: '1000+' },
      { label: 'Kinship search', value: 'BFS / DFS' },
      { label: 'Architecture', value: '3 modules' },
    ],
    technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
    architectureOptions: [
      'Strict separation of Data Hooks, Computation Layer, and Presentation Layer instead of a monolith',
      'Custom Layouting Engine for collision-free multi-generation node alignment',
      'Graph search algorithms (BFS/DFS) for automatic shortest-path kinship detection',
    ],
  },
]

export const CASES_DATA_BY_LOCALE: Record<Locale, CaseStudy[]> = {
  ru: CASES_DATA,
  en: CASES_DATA_EN,
}
