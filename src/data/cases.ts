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
