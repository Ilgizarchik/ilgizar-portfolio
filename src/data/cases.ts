import type { Locale } from '@/lib/site';

export type CaseStudy = {
    id: string;
    title: string;
    shortTitle: string;
    description: string;
    category: string;
    isFlagship?: boolean;
    roleSummary: string;
    resultSummary: string;
    cardTheme?: 'default' | 'premium-control' | 'content-ops';
    accentColor: string;
    gridSpan?: string;
    bgImage?: string;
    altText?: string;

    // Бизнес-часть
    problem: string;
    solution: string[];
    results: { label: string; value: string }[];
    cardHighlights: { label: string; value: string }[];

    // Техническая часть
    technologies: string[];
    architectureOptions: string[];
};

export const CASES_SECTION_COPY: Record<
    Locale,
    {
        titleLead: string;
        titleAccent: string;
        description: string;
    }
> = {
    ru: {
        titleLead: 'Кейсы',
        titleAccent: 'и результаты',
        description:
            'Показываю, как AI-платформы, мультиагентные пайплайны и интеграции сокращают ручную работу, ускоряют процессы и дают измеримый бизнес-эффект.',
    },
    en: {
        titleLead: 'Cases',
        titleAccent: 'and results',
        description:
            'A selection of systems where AI platforms, agents, and integrations reduced manual work, accelerated operations, and produced measurable business impact.',
    },
};

export const CASES_DATA_RU: CaseStudy[] = [
    {
        id: 'ainews',
        shortTitle: 'AI News Control Center',
        title: 'AI News Control Center — коммерческая AI-платформа',
        description:
            'Коммерческая AI-платформа полного цикла по ТЗ и допсоглашениям: Hybrid RAG с изоляцией данных, очередь publish_jobs с ретраями и дистрибуция в 10+ внешних API и CMS.',
        category: 'Коммерческая AI-платформа · Flagship',
        isFlagship: true,
        roleSummary:
            'Проектирование архитектуры БД и Hybrid RAG, постановка ТЗ, интеграция 10+ внешних API/CMS, очередь publish_jobs с ретраями, RLS/RBAC и покрытие 60+ автотестами.',
        resultSummary:
            'Экономия до 90% времени команды · выпуск в 10+ API/CMS < 60 сек · 50+ миграций и 60+ автотестов',
        cardTheme: 'content-ops',
        accentColor: 'from-orange-500 to-amber-300',
        gridSpan: 'md:col-span-2 md:row-span-2',
        bgImage: '/images/cases/ainews-bg-opt.png',
        altText: 'Интерфейс коммерческой платформы AI News Control Center с Hybrid RAG и очередью публикаций',
        problem:
            'Коммерческий проект по ТЗ и допсоглашениям: команде требовалась единая надёжная AI-платформа для полного цикла работы с источниками, корпоративной базой знаний, редакционным согласованием и дистрибуцией материалов в 10+ каналов и CMS — со строгой изоляцией воркспейсов и контролируемыми релизами.',
        solution: [
            'Hybrid RAG и изоляция рабочих пространств: Загрузка PDF и документов в pgvector, строгая изоляция данных по воркспейсам через Supabase RLS и RBAC, раздельное управление API-ключами.',
            'AI Gate и интеграция 10+ внешних API/CMS: Скоринг релевантности входящих источников, мультиформатная адаптация и публикация в Telegram (MTProto через Pyrogram + Bot API как резервный транспорт), VK, Яндекс.Дзен (изолированные профили Playwright/CDP для публикации и аналитики), OpenCart CMS, Threads, Facebook, X, MAX, RSS и TGStat.',
            'Очередь publish_jobs и Human-in-the-Loop: Асинхронная очередь задач с ретраями (retry), статусами (blocked / partial / cancelled), журналом диагностики (publish_job_events), фиксированным расписанием и пошаговым согласованием (черновик -> проверка -> публикация).',
        ],
        results: [
            { label: 'Экономия времени команды', value: 'До 90%' },
            { label: 'Выпуск в 10+ API / CMS', value: '< 60 сек' },
            { label: 'Автотесты / SQL-миграции', value: '60+ / 50+' },
        ],
        cardHighlights: [
            { label: 'Коммерческая поставка', value: 'По ТЗ в закрытый контур заказчика' },
            { label: 'Надёжность', value: '59 тест-файлов, 50+ миграций, RLS/RBAC' },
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
            'Интеллектуальный AI-ассистент для клиники: приём текстовых и голосовых обращений 24/7, RAG по прайсу и зонам выезда, запись на приём и панель контроля для администраторов.',
        category: 'Медицина и автоматизация',
        roleSummary:
            'Проектирование сценария на 75+ узлах, диалоговой логики по базе клиники, распознавания голосовых сообщений и панели контроля для администраторов.',
        resultSummary:
            'Автоматизация до 85% первичных обращений · рост ночной записи на 40% · обработка в 5 раз быстрее',
        accentColor: 'from-sky-500 to-cyan-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/medbot-bg-opt.png',
        altText: 'ИИ-регистратура для медицинской клиники: автоматизация записи и ответов в Telegram',
        problem:
            'Администраторы тратили часы на типовые ответы в Telegram: стоимость услуг, состав процедур, районы выезда врача, запись и разбор голосовых сообщений. Из-за пиковой нагрузки ответы задерживались, а ночные обращения обрабатывались только утром.',
        solution: [
            'Сценарий на 75+ узлах и распознавание речи: Обработка текста и голосовых сообщений (Whisper) с извлечением медицинских сущностей (симптомы, желаемые даты), проверкой зоны выезда по картам и расчётом стоимости.',
            'Диалоговый сценарий записи 24/7: Ассистент отвечает строго по прайс-листу и базе знаний клиники, собирает имя, телефон, адрес и детали обращения.',
            'Панель мониторинга и Hand-off: Отказоустойчивое сохранение заявок в PostgreSQL (Retry Logic) и передача готовой карточки пациента администратору в веб-панель.',
        ],
        results: [
            { label: 'Первичных обращений', value: 'До 85%' },
            { label: 'Рост ночной записи', value: '+40%' },
            { label: 'Обработка заявок', value: 'В 5 раз быстрее' },
        ],
        cardHighlights: [
            { label: 'Сценарий', value: '75+ узлов, текст + голос 24/7' },
            { label: 'Эффект', value: 'Администратор получает готовую карточку' },
        ],
        technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
        architectureOptions: [
            'Оркестрация сценария на 75+ узлов в n8n с проверкой зоны выезда и расчётом прайса',
            'Распознавание голосовых сообщений (Whisper) и извлечение сущностей диалога',
            'Сохранение заявок в PostgreSQL с Retry Logic и живая веб-панель с передачей на администратора',
        ],
    },
    {
        id: 'sales-agent',
        shortTitle: 'Мультиагентный конвейер',
        title: 'Мультиагентный ИИ-конвейер лидогенерации',
        description:
            'Мультиагентная система поиска заказов, подбора релевантных кейсов через динамический RAG, самокоррекции предложений и Human-in-the-Loop подтверждения в Telegram.',
        category: 'Мультиагентные системы',
        roleSummary:
            'Проектирование мультиагентного графа LangGraph (Scout, Writer, Critic), динамического RAG на pgvector, телеметрии Langfuse и контроля через Telegram.',
        resultSummary:
            'Конверсия в диалог 30% · подготовка отклика за ~1.5 мин вместо 15 · экономия до 6 часов/день',
        accentColor: 'from-violet-500 to-fuchsia-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Мультиагентный ИИ-конвейер для поиска заказов и подготовки персонализированных откликов',
        problem:
            'На фриланс-биржах критична скорость и релевантность отклика. Ручной мониторинг и написание персонального предложения с подбором кейсов занимали 15–20 минут на заказ и до 6 часов в день.',
        solution: [
            'Граф состояний LangGraph (Scout -> Writer -> Critic): Агент Scout фильтрует заказы по бюджету и критериям, Writer подбирает кейсы через RAG и пишет черновик, Critic проверяет текст по 15+ параметрам с циклом самокоррекции до 3 итераций.',
            'Динамический RAG и надёжность: Автоматическое сохранение успешных кейсов в PostgreSQL + pgvector, персистентность графа через SQLite-чекпоинтер и валидация схем через Pydantic AI.',
            'Human-in-the-Loop и наблюдаемость: Бот в Telegram (aiogram) присылает готовый отклик на подтверждение в один клик, а стоимость и качество генераций отслеживаются в Langfuse.',
        ],
        results: [
            { label: 'Конверсия в диалог', value: '30%' },
            { label: 'Экономия времени', value: 'До 6 ч/день' },
            { label: 'Скорость отклика', value: '~1.5 мин' },
        ],
        cardHighlights: [
            { label: 'Архитектура', value: 'Scout -> Writer -> Critic (до 3 итераций)' },
            { label: 'Контроль', value: 'Human-in-the-Loop в Telegram + Langfuse' },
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
        title: 'Central Automation Hub — Multi-tenant SaaS-платформа',
        description:
            'Мультиарендная SaaS-архитектура для управления сетью независимых сайтов с ИИ-консультантами, изоляцией клиентских данных и единым CRM-контуром.',
        category: 'SaaS-архитектура и ИИ',
        roleSummary:
            'Проектирование мультиарендной БД (Data Isolation), маршрутизации по доменам, RAG-ассистентов и передачи сложных диалогов оператору (Hand-off).',
        resultSummary:
            'Запуск нового проекта в 10 раз быстрее (часы вместо недель) · изоляция БД и Hand-off в CRM',
        accentColor: 'from-emerald-400 to-teal-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Multi-tenant SaaS-платформа для управления сетью сайтов и ИИ-агентами',
        problem:
            'При масштабировании сети проектов запуск каждого нового сайта с ИИ-логикой требовал отдельного кода, серверов и баз данных. Это раздувало бюджет на поддержку и дробило аналитику заявок.',
        solution: [
            'Multi-tenant Data Isolation: Единое приложение обслуживает сеть независимых проектов с изоляцией данных на уровне СУБД и централизованными скриптами миграций.',
            'Domain-based Routing: Платформа определяет проект по входящему домену и автоматически подключает нужную конфигурацию дизайна и базы знаний.',
            'Контроль ответов и Hand-off в CRM: ИИ-агенты отвечают строго по базе знаний проекта (RAG), а нестандартные и сложные обращения передают оператору с сохранением полного контекста диалога.',
        ],
        results: [
            { label: 'Запуск нового проекта', value: 'В 10 раз быстрее' },
            { label: 'Изоляция данных', value: 'Multi-tenant' },
            { label: 'Контроль ответов', value: 'RAG + Hand-off' },
        ],
        cardHighlights: [
            { label: 'SaaS', value: 'Изоляция данных по клиентам и роутинг по доменам' },
            { label: 'Скорость', value: 'Развёртывание за часы вместо недель' },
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
            'Веб-платформа для юридической компании с RAG-ассистентом, памятью диалога, автоматическим извлечением данных лида и единой панелью управления заявками.',
        category: 'RAG и квалификация лидов',
        roleSummary:
            'Декомпозиция воронки, проектирование RAG-ассистента с памятью диалога, модуля извлечения сущностей и централизованной панели заявок.',
        resultSummary:
            'Приём и первичная квалификация обращений 24/7 · передача карточки лида в CRM за ~2 сек',
        cardTheme: 'premium-control',
        accentColor: 'from-amber-500 to-yellow-200',
        gridSpan: 'md:col-span-1 md:row-span-2',
        bgImage: '/images/cases/legal-bg-opt.png',
        altText: 'Сайт юридической компании с RAG-консультантом и автоматической квалификацией лидов',
        problem:
            'Посетители юридического сайта задают десятки типовых вопросов перед тем, как оставить заявку, а контакты терялись между сайтом, чатом, мессенджерами и CRM из-за отсутствия единого контура обработки.',
        solution: [
            'RAG-консультант с памятью диалога: Ассистент отвечает по базе законов и кейсов компании, удерживает контекст беседы и ведёт пользователя к целевому шагу.',
            'Автоматическое извлечение сущностей: Система структурирует из свободной речи контакты, суть проблемы и параметры обращения без громоздких анкет.',
            'Единая панель и CRM-интеграция: Квалифицированная карточка лида автоматически передаётся в централизованную админку и CRM по вебхукам.',
        ],
        results: [
            { label: 'Приём обращений', value: '24/7' },
            { label: 'Передача лида в CRM', value: '~2 сек' },
            { label: 'Контур управления', value: '1 админка' },
        ],
        cardHighlights: [
            { label: 'Автоматизация', value: 'RAG-консультация, квалификация и CRM-поток' },
            { label: 'Эффект', value: 'Лид попадает в единую панель за ~2 сек' },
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
            'Цифровая платформа для семейных архивов: интерактивный граф на бесконечном холсте, карточки персон, хранение документов и расчёт степени родства по алгоритмам BFS/DFS.',
        category: 'Платформы и визуализация данных',
        roleSummary:
            'Проектирование модульной архитектуры (Data Hooks / Computation / UI), бесконечного холста ReactFlow и графовых алгоритмов расчёта родства (BFS/DFS).',
        resultSummary:
            'Стабильный рендеринг графов 1000+ узлов без просадки FPS · расчёт связей BFS/DFS',
        accentColor: 'from-emerald-600 to-teal-400',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/drevo-bg-opt.png',
        altText: 'Интерактивное генеалогическое древо и платформа для хранения семейных архивов',
        problem:
            'Таблицы и простые списки перестают работать, когда в семейном архиве сотни персон, документы, фотографии и сложные пересекающиеся ветви поколений.',
        solution: [
            'Интерактивный холст (Custom Layouting Engine): Бесконечный холст на ReactFlow с математической моделью распределения узлов и поколений без пересечения линий.',
            'Графовые алгоритмы родства (BFS/DFS): Автоматический поиск кратчайшего пути между персонами и генерация понятного текстового описания степени родства.',
            'Модульная архитектура: Разделение логики на Data Hooks (состояние), Computation Layer (расчёт связей) и Presentation Layer (интерфейс) для стабильной работы на больших графах.',
        ],
        results: [
            { label: 'Узлов без лагов', value: '1000+' },
            { label: 'Поиск родства', value: 'BFS / DFS' },
            { label: 'Архитектура', value: '3 модуля' },
        ],
        cardHighlights: [
            { label: 'Алгоритмы', value: 'BFS/DFS и автовыравнивание ветвей' },
            { label: 'Масштаб', value: '1000+ персон без потери скорости' },
        ],
        technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
        architectureOptions: [
            'Разделение на Data Hooks, Computation Layer и Presentation Layer вместо перегруженного монолита',
            'Custom Layouting Engine для автоматического выравнивания ветвей и поколений без пересечений',
            'Алгоритмы поиска в графе (BFS/DFS) для вычисления кратчайшего пути родства',
        ],
    },
];

export const CASES_DATA_EN: CaseStudy[] = [
    {
        id: 'ainews',
        shortTitle: 'AI News Control Center',
        title: 'AI News Control Center — Commercial AI Platform',
        description:
            'Commercial full-cycle AI platform delivered to specification: Hybrid RAG with workspace isolation, async publish_jobs queue with retries, and 10+ external API/CMS integrations.',
        category: 'Commercial AI Platform · Flagship',
        isFlagship: true,
        roleSummary:
            'DB & Hybrid RAG architecture, technical specs, 10+ API/CMS integrations, async publish_jobs queue with retries, RLS/RBAC, and 60+ automated tests.',
        resultSummary:
            'Up to 90% time saved · 10+ API/CMS publishing < 60 sec · 50+ migrations & 60+ autotests',
        cardTheme: 'content-ops',
        accentColor: 'from-orange-500 to-amber-300',
        gridSpan: 'md:col-span-2 md:row-span-2',
        bgImage: '/images/cases/ainews-bg-opt.png',
        altText: 'AI News Control Center interface with Hybrid RAG and publishing queue',
        problem:
            'Delivered under commercial technical specifications and addenda: the team needed a reliable AI platform for source aggregation, isolated workspace knowledge bases, editorial approval, and distribution across 10+ external channels and CMS systems.',
        solution: [
            'Hybrid RAG & workspace isolation: PDF/document ingestion into pgvector, strict workspace isolation via Supabase RLS and RBAC, and scoped API key management.',
            'AI Gate & 10+ external API/CMS integrations: Relevance scoring, multi-format adaptation, and publishing to Telegram (Pyrogram MTProto + Bot API fallback), VK, Yandex Dzen (isolated Playwright/CDP profiles), OpenCart CMS, Threads, Facebook, X, MAX, RSS, and TGStat.',
            'Async publish_jobs queue & Human-in-the-Loop: Retryable job queue with blocked/partial/cancelled statuses, diagnostic event logs (publish_job_events), fixed schedules, and multi-stage approval.',
        ],
        results: [
            { label: 'Team time saved', value: 'Up to 90%' },
            { label: '10+ API / CMS release', value: '< 60 sec' },
            { label: 'Autotests / Migrations', value: '60+ / 50+' },
        ],
        cardHighlights: [
            { label: 'Delivery', value: 'Commercial delivery in client perimeter' },
            { label: 'Reliability', value: '59 test files, 50+ migrations, RLS/RBAC' },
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
            'Python Bridge: Telegram MTProto (Pyrogram), isolated Playwright/CDP profiles, OpenCart CMS',
            '50+ SQL migrations and 59 test files (60+ automated tests on Node test runner)',
        ],
    },
    {
        id: 'medbot',
        shortTitle: 'AI Receptionist',
        title: 'AI Receptionist for a Private Medical Center',
        description:
            'AI clinic assistant handling 24/7 text and voice inquiries, knowledge-base RAG, appointment booking, and administrator monitoring dashboard.',
        category: 'Healthcare & Automation',
        roleSummary:
            '75+ node workflow design, clinic knowledge-base dialogue logic, voice recognition, and admin monitoring dashboard.',
        resultSummary: 'Up to 85% primary inquiries automated · +40% night bookings · 5x faster processing',
        accentColor: 'from-sky-500 to-cyan-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/medbot-bg-opt.png',
        altText: 'AI receptionist for medical clinics with automated booking and voice handling',
        problem:
            'Clinic administrators spent hours answering repetitive Telegram inquiries about pricing, treatment details, visit zones, and voice messages, delaying responses and missing night bookings.',
        solution: [
            '75+ node orchestration & voice recognition: Text and voice handling (Whisper) with entity extraction, map-based visit zone checks, and pricing calculation.',
            '24/7 booking flow: Context-aware dialogue strictly grounded in the clinic price list and knowledge base.',
            'Admin panel & handoff: Retry-safe PostgreSQL storage and structured patient cards handed off to clinic staff.',
        ],
        results: [
            { label: 'Primary inquiries', value: 'Up to 85%' },
            { label: 'Night bookings', value: '+40%' },
            { label: 'Processing speed', value: '5x faster' },
        ],
        cardHighlights: [
            { label: 'Workflow', value: '75+ nodes, text + voice 24/7' },
            { label: 'Impact', value: 'Structured patient cards for staff' },
        ],
        technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
        architectureOptions: [
            '75+ node n8n orchestration with visit-zone and pricing checks',
            'Voice message transcription (Whisper) and entity extraction',
            'PostgreSQL persistence with retry logic and admin handoff panel',
        ],
    },
    {
        id: 'sales-agent',
        shortTitle: 'Multi-Agent Pipeline',
        title: 'Multi-Agent AI Lead Generation Pipeline',
        description:
            'Multi-agent LangGraph pipeline for order scouting, dynamic pgvector RAG proposal drafting, self-critique, and Telegram Human-in-the-Loop approval.',
        category: 'Multi-Agent Systems',
        roleSummary:
            'LangGraph StateGraph (Scout, Writer, Critic), dynamic pgvector RAG, Langfuse telemetry, and Telegram approval workflow.',
        resultSummary: '30% reply-to-dialogue rate · ~1.5 min response vs 15 min · up to 6h/day saved',
        accentColor: 'from-violet-500 to-fuchsia-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Multi-agent AI lead generation pipeline',
        problem:
            'Manual monitoring and writing tailored proposals on freelance platforms took 15–20 minutes per lead and up to 6 hours daily.',
        solution: [
            'LangGraph StateGraph (Scout -> Writer -> Critic): Automated order filtering, RAG-backed drafting, and critic checks across 15+ criteria with up to 3 self-correction loops.',
            'Dynamic RAG & persistence: PostgreSQL + pgvector case memory, SQLite state checkpointer, and Pydantic AI schema validation.',
            'Human-in-the-Loop & telemetry: One-click Telegram approval (aiogram) and cost/quality tracing in Langfuse.',
        ],
        results: [
            { label: 'Dialogue conversion', value: '30%' },
            { label: 'Time saved', value: 'Up to 6h/day' },
            { label: 'Response speed', value: '~1.5 min' },
        ],
        cardHighlights: [
            { label: 'Pipeline', value: 'Scout -> Writer -> Critic (up to 3 loops)' },
            { label: 'Control', value: 'Telegram HITL + Langfuse telemetry' },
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
            'Dynamic RAG on PostgreSQL + pgvector with SQLite failure checkpointer',
            'Playwright session automation and Langfuse telemetry',
        ],
    },
    {
        id: 'saas-hub',
        shortTitle: 'Central Automation Hub',
        title: 'Central Automation Hub — Multi-tenant SaaS Platform',
        description:
            'Multi-tenant SaaS architecture for managing independent sites with isolated databases, domain routing, RAG assistants, and CRM handoff.',
        category: 'SaaS Architecture & AI',
        roleSummary:
            'Multi-tenant DB isolation, domain-based routing, RAG assistants, and human handoff to CRM.',
        resultSummary: '10x faster site launch (hours vs weeks) · multi-tenant isolation & CRM handoff',
        accentColor: 'from-emerald-400 to-teal-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Multi-tenant SaaS platform for websites and AI agents',
        problem:
            'Launching separate codebases, servers, and databases for each new site with AI agents inflated operational costs and fragmented lead analytics.',
        solution: [
            'Multi-tenant Data Isolation: Single core serving isolated client databases with centralized migration scripts.',
            'Domain-based Routing: Automatic project resolution by incoming domain with tenant-specific configuration.',
            'Grounded RAG & CRM Handoff: Assistants answer strictly from tenant knowledge bases and escalate complex dialogues to human operators with full context.',
        ],
        results: [
            { label: 'Launch speed', value: '10x faster' },
            { label: 'Data isolation', value: 'Multi-tenant' },
            { label: 'Answer control', value: 'RAG + Hand-off' },
        ],
        cardHighlights: [
            { label: 'SaaS', value: 'Tenant DB isolation and domain routing' },
            { label: 'Speed', value: 'Deploy new projects in hours vs weeks' },
        ],
        technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Drizzle / Prisma', 'Docker', 'Reverse Proxy'],
        architectureOptions: [
            'Database-level multi-tenant data isolation with unified migration scripts',
            'Domain-based layout and AI agent profile routing',
            'Knowledge-base grounded answers (RAG) and graceful human handoff to CRM',
        ],
    },
    {
        id: 'urfirma-ai',
        shortTitle: 'Legal AI Consultant',
        title: 'Law Firm Website with AI Assistant and CRM Loop',
        description:
            'Legal web platform with a memory-enabled RAG consultant, automatic lead entity extraction, and centralized request management.',
        category: 'RAG & Lead Qualification',
        roleSummary:
            'Funnel decomposition, memory-enabled RAG assistant, entity extraction, and centralized CRM admin loop.',
        resultSummary: '24/7 primary intake & qualification · lead card handoff to CRM in ~2 sec',
        cardTheme: 'premium-control',
        accentColor: 'from-amber-500 to-yellow-200',
        gridSpan: 'md:col-span-1 md:row-span-2',
        bgImage: '/images/cases/legal-bg-opt.png',
        altText: 'Law firm website with RAG assistant and lead qualification',
        problem:
            'Visitors ask dozens of recurring legal questions before converting, and leads were scattered across site forms, chat, messengers, and CRM.',
        solution: [
            'Memory-enabled RAG assistant: Answers from legal knowledge and firm cases while keeping dialogue context.',
            'Entity extraction: Extracts contact info, case context, and parameters from free-form conversation.',
            'Centralized CRM loop: Routes qualified lead cards into one admin panel and CRM via webhooks.',
        ],
        results: [
            { label: 'Lead intake', value: '24/7' },
            { label: 'CRM handoff', value: '~2 sec' },
            { label: 'Control loop', value: '1 admin panel' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'RAG Q&A, qualification, and CRM routing' },
            { label: 'Impact', value: 'Lead card lands in ~2 sec' },
        ],
        technologies: ['Next.js', 'React', 'Vercel AI SDK', 'RAG', 'PostgreSQL', 'Supabase', 'Webhooks / CRM'],
        architectureOptions: [
            'Dialogue memory and RAG over legal knowledge base',
            'Structured contact and intent extraction from natural language',
            'Centralized admin panel with webhook CRM routing',
        ],
    },
    {
        id: 'drevo',
        shortTitle: 'Genealogy Viz Platform',
        title: 'Family Archive and Relationship Graph Platform',
        description:
            'Interactive genealogy platform with infinite ReactFlow canvas, person archive cards, and BFS/DFS kinship calculation.',
        category: 'Platforms & Data Viz',
        roleSummary:
            'Modular architecture (Data Hooks / Computation / UI), infinite ReactFlow canvas, and BFS/DFS graph traversal.',
        resultSummary: 'Smooth rendering of 1000+ graph nodes without FPS drops · BFS/DFS kinship engine',
        accentColor: 'from-emerald-600 to-teal-400',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/drevo-bg-opt.png',
        altText: 'Interactive family tree and genealogy visualization platform',
        problem:
            'Flat lists and spreadsheets break down when managing hundreds of people, archival documents, and complex cross-generational branches.',
        solution: [
            'Custom Layouting Engine: Infinite ReactFlow canvas distributing nodes cleanly without overlapping edges.',
            'BFS/DFS kinship algorithms: Shortest-path graph traversal generating human-readable relationship descriptions.',
            'Modular 3-layer design: Clean separation of Data Hooks, Computation Layer, and Presentation Layer.',
        ],
        results: [
            { label: 'Nodes without lag', value: '1000+' },
            { label: 'Kinship search', value: 'BFS / DFS' },
            { label: 'Architecture', value: '3 layers' },
        ],
        cardHighlights: [
            { label: 'Algorithms', value: 'BFS/DFS and collision-free layouting' },
            { label: 'Scale', value: '1000+ people at smooth FPS' },
        ],
        technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
        architectureOptions: [
            'Modular Data Hooks, Computation Layer, and Presentation Layer separation',
            'Custom Layouting Engine for collision-free generational graphs',
            'BFS/DFS graph search for automatic kinship path calculation',
        ],
    },
];

export const CASES_DATA_BY_LOCALE: Record<Locale, CaseStudy[]> = {
    ru: CASES_DATA_RU,
    en: CASES_DATA_EN,
};

export const CASES_DATA = CASES_DATA_RU;
