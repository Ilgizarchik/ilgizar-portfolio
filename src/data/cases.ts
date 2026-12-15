import type { Locale } from '@/lib/site';

export type CaseStudy = {
    id: string;
    title: string;
    shortTitle: string; // Для маленьких карточек
    description: string;
    category: string;
    cardTheme?: 'default' | 'premium-control' | 'content-ops';
    accentColor: string; // Цвет акцента для градиентов/текста
    gridSpan?: string; // CSS-классы для размера в Bento Grid (напр. 'md:col-span-2 md:row-span-2')
    bgImage?: string; // ПУТЬ К ТЕМНОЙ КАРТИНКЕ ФОНА
    altText?: string; // SEO Alt-текст для изображения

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
            'Показываю, как AI, боты и интеграции сокращают ручную работу, ускоряют процессы и дают измеримый эффект для бизнеса.',
    },
    en: {
        titleLead: 'Cases',
        titleAccent: 'and results',
        description:
            'A selection of systems where AI, bots, and integrations reduced manual work, accelerated operations, and produced measurable business impact.',
    },
};

export const CASES_DATA_RU: CaseStudy[] = [
    {
        id: 'ainews',
        shortTitle: 'AI-Редакция',
        title: 'Мультиканальная AI-редакция для сети медиа',
        description: 'Мультиканальная AI-редакция: автоматизированный сбор инфоповодов, адаптация контента под площадки и публикация в Telegram, VK, Дзен и сайты в один клик.',
        category: 'Автоматизация контента',
        cardTheme: 'content-ops',
        accentColor: 'from-orange-500 to-amber-300',
        gridSpan: 'md:col-span-2 md:row-span-2',
        bgImage: '/images/cases/ainews-bg-opt.png',
        altText: 'Интерфейс AI-редакции для автоматизации публикации новостей в Telegram и соцсети',
        problem: 'Команде приходилось вручную собирать инфоповоды, адаптировать одну и ту же новость под разные форматы и поочередно публиковать ее в нескольких каналах. Это съедало часы редакторского времени и тормозило скорость выпуска.',
        solution: [
            'Сбор и фильтрация тем: Система отслеживает внешние источники и Telegram-каналы, убирает инфошум и поднимает приоритетные темы.',
            'AI-адаптация под каналы: Один исходный материал преобразуется в формат для Telegram, VK, X, Threads, Facebook, MAX, Дзена, сайта, Tilda и OpenCart с учетом длины, стиля и структуры.',
            'Контур модерации и публикации: Редактор работает из одной панели, согласует черновик и отправляет материал во все каналы за один проход.'
        ],
        results: [
            { label: 'Экономия времени', value: 'До 90%' },
            { label: 'Публикация в 10+ каналов', value: '< 60 сек' },
            { label: 'Рабочий контур', value: '24/7' }
        ],
        cardHighlights: [
            { label: 'Авто', value: 'Сбор и публикация контента' },
            { label: 'Эфф.', value: 'Один редактор вместо рутины команды' }
        ],
        technologies: ['Next.js 16', 'Python', 'Playwright', 'Supabase', 'OpenAI API', 'Claude API'],
        architectureOptions: [
            'Потоковый сбор инфоповодов из внешних источников',
            'AI-фильтрация релевантности и адаптация под площадки',
            'Единая очередь черновиков, модерации и дистрибуции'
        ]
    },
    {
        id: 'urfirma-ai',
        shortTitle: 'Юрфирма + AI',
        title: 'Сайт юридической компании с AI-ассистентом и централизованной админкой',
        description: 'Премиальный лендинг для юридической компании с интегрированным AI-консультантом, автоматической квалификацией лидов и единой панелью управления заявками.',
        category: 'Юридический маркетинг и CRM',
        cardTheme: 'premium-control',
        accentColor: 'from-amber-500 to-yellow-200',
        gridSpan: 'md:col-span-1 md:row-span-2',
        bgImage: '/images/cases/legal-bg-opt.png',
        altText: 'Сайт юридической компании с интегрированным ИИ-консультантом и захватом лидов',
        problem: 'Юридической компании нужен был не просто лендинг, а полноценная воронка доверия. Пользователи приходят с тревогой, задают десятки типовых вопросов, а заявки быстро теряются между сайтом, чатом, Telegram и CRM, если нет единого контура обработки.',
        solution: [
            'Премиальный лендинг: Сайт выстроен как юридическая витрина доверия с понятной структурой, сильной подачей и акцентом на конверсию в диалог.',
            'AI-ассистент с памятью: Бот ведет контекстный разговор, помнит детали обращения, отвечает на частые вопросы и мягко подводит человека к следующему шагу.',
            'Централизованная админка и CRM-контур: Заявки автоматически квалифицируются, отправляются в единую панель и дальше распределяются по рабочему процессу без ручной сборки.'
        ],
        results: [
            { label: 'Первичных вопросов закрывает AI', value: '100%' },
            { label: 'Передача лида в систему', value: '1.5 сек' },
            { label: 'Контур работы', value: '1 админка' }
        ],
        cardHighlights: [
            { label: 'Авто', value: 'Чат, квалификацию и CRM-поток' },
            { label: 'Эфф.', value: 'Лид сразу попадает в единую админку' }
        ],
        technologies: ['Next.js 16', 'Framer Motion', 'Supabase', 'Vercel AI SDK', 'RAG'],
        architectureOptions: [
            'Память диалога и RAG-поиск по юридической базе знаний',
            'Автоквалификация обращения и извлечение контактных данных',
            'Централизованная админка с маршрутизацией заявок и уведомлениями'
        ]
    },
    {
        id: 'drevo',
        shortTitle: 'Семейная Платформа',
        title: 'Платформа семейных архивов и визуализации родственных связей',
        description: 'Цифровая платформа для семейных архивов: интерактивное генеалогическое дерево, карточки персон, хранилище документов и автоматический расчет степени родства.',
        category: 'Платформы и данные',
        accentColor: 'from-emerald-600 to-teal-400',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/drevo-bg-opt.png',
        altText: 'Интерактивное генеалогическое древо и платформа для хранения семейных архивов',
        problem: 'Клиенту нужна была не просто схема родства, а полноценная цифровая платформа для хранения семейной истории. Обычные списки и таблицы плохо работают, когда в системе сотни персон, документы, фотографии и сложные связи между ветками семьи.',
        solution: [
            'Интерактивное семейное дерево: Пользователь работает с бесконечным холстом, масштабирует ветви и быстро переходит между поколениями.',
            'Архив и карточки персон: У каждой персоны есть собственная карточка с фото, документами, событиями и описанием жизненного пути.',
            'Поиск связей и логика родства: Система рассчитывает степень родства и помогает ориентироваться даже в больших семейных структурах.'
        ],
        results: [
            { label: 'Скорость интерфейса', value: 'В 7 раз быстрее' },
            { label: 'Персон без лагов', value: '1000+' },
            { label: 'Сбор первой ветки', value: 'В 3 раза быстрее' }
        ],
        cardHighlights: [
            { label: 'Авто', value: 'Навигацию по связям и архиву' },
            { label: 'Эфф.', value: 'Большие семейные деревья без хаоса' }
        ],
        technologies: ['ReactFlow', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
        architectureOptions: [
            'Модульная архитектура вместо перегруженного монолита',
            'Алгоритмы автоматического выравнивания ветвей и поколений',
            'Слой вычисления родственных связей и навигации по графу'
        ]
    },
    {
        id: 'medbot',
        shortTitle: 'AI-Регистратура',
        title: 'AI-ассистент для частного медицинского центра',
        description: 'Интеллектуальный AI-ассистент для медицинской клиники: автоматическая запись на прием, консультации по услугам 24/7 и мгновенная передача заявок в CRM.',
        category: 'Медицина и AI',
        accentColor: 'from-sky-500 to-cyan-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/medbot-bg-opt.png',
        altText: 'ИИ-ассистент для медицинской клиники: автоматизация записи и ответов в мессенджерах',
        problem: 'Администраторы тратили часы на типовые ответы в Telegram: стоимость услуг, состав процедур, районы выезда, запись и разбор голосовых сообщений. Из-за нагрузки часть обращений обрабатывалась слишком долго, а часть лидов терялась.',
        solution: [
            'Обработка чатов и аудио: Ассистент понимает текст и голосовые сообщения, быстро отвечает по базе услуг и условиям выезда.',
            'Сценарий записи 24/7: Бот уточняет имя, телефон, адрес и детали обращения, не оставляя диалог незавершенным.',
            'Передача готовой заявки: Администратор получает уже собранную карточку пациента и подключается только там, где нужен человек.'
        ],
        results: [
            { label: 'Переписок берет ИИ', value: '85%' },
            { label: 'Время ответа', value: '2 сек' },
            { label: 'Упущенных лидов', value: '0%' }
        ],
        cardHighlights: [
            { label: 'Авто', value: 'Ответы, запись и сбор данных' },
            { label: 'Эфф.', value: 'Ресепшен разгружен без потери лидов' }
        ],
        technologies: ['n8n', 'Node.js', 'OpenAI', 'Whisper', 'Supabase', 'Telegram API'],
        architectureOptions: [
            'Распознавание голосовых сообщений и перевод в рабочий текст',
            'Контекстный AI-диалог на базе прайс-листа и базы знаний',
            'Панель заявок и handoff на администратора'
        ]
    },
    {
        id: 'vkads',
        shortTitle: 'VK Ads Manager',
        title: 'Автоматизация рекламы в VK Ads',
        description: 'Система автоматизации рекламы в VK Ads: роботизированный контроль кампаний, ежечасный аудит ключевых метрик и интеллектуальное управление бюджетами.',
        category: 'Автоуправление трафиком',
        accentColor: 'from-blue-600 to-cyan-400',
        gridSpan: 'md:col-span-2 md:row-span-1',
        bgImage: '/images/cases/vkads-bg-opt.png',
        altText: 'Панель управления и автоматизации рекламных кампаний в VK Ads с использованием ИИ',
        problem: 'Запуск рекламных кабинетов на больших бюджетах требует ежечасного рутинного контроля, который обходится дорого.',
        solution: [
            'Робо-браузер: ИИ безопасно заходит в профили без получения банов.',
            'Ежечасный аудит: Бот видит отклон от нормы по цене лида и дает рекомендации.',
            'Плейбуки для ниш: Готовые шаблоны автоматизации для мгновенного запуска новых проектов.'
        ],
        results: [
            { label: 'Частота проверок', value: 'Каждый час' },
            { label: 'Затраты времени', value: '▼ 5 раз' },
            { label: 'Масштаб', value: 'Бесконечный' }
        ],
        cardHighlights: [
            { label: 'Авто', value: 'Аудит кампаний и контроль трафика' },
            { label: 'Эфф.', value: 'Меньше ручных проверок каждый день' }
        ],
        technologies: ['Python', 'Playwright', 'BeautifulSoup', 'LLMs'],
        architectureOptions: [
            'Custom Anti-Detect Browser Profiling',
            'Парсинг защищенных интерфейсов',
            'AI Engine для анализа CTR и CPC'
        ]
    },
    {
        id: 'sales-agent',
        shortTitle: 'AI-Агент Продаж',
        title: 'Автономный ИИ-агент для автоматизации продаж на фрилансе',
        description: 'Автономный ИИ-агент для поиска заказов, автоматической генерации предложений на основе RAG и контроля через Telegram.',
        category: 'ИИ-Агенты и Продажи',
        accentColor: 'from-violet-500 to-fuchsia-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Автономный ИИ-агент для автоматизации продаж и откликов',
        problem: 'На фриланс-биржах скорость отклика решает все. Написание качественного персонализированного предложения занимает 15-20 минут, когда заказ уже забирают конкуренты. Ручной мониторинг отнимает до 6 часов в день.',
        solution: [
            'Интеллектуальный скаутинг: ИИ непрерывно сканирует биржу, оценивает ТЗ и фильтрует заказы по истории заказчика и бюджету.',
            'Мультиагентный ИИ-конвейер: Команда агентов (Scout, Writer, Critic) генерирует отклики с механизмом самокоррекции (Self-Correction Loop).',
            'Human-in-the-Loop: Бот присылает готовый отклик в Telegram для апрува пользователем в один клик.'
        ],
        results: [
            { label: 'Конверсия в диалог', value: '30%' },
            { label: 'Экономия времени', value: 'До 6 часов/день' },
            { label: 'Скорость отклика', value: '~1.5 мин' }
        ],
        cardHighlights: [
            { label: 'ИИ-Агент', value: 'Автоматический поиск и отклик' },
            { label: 'Эфф.', value: '30% конверсия в реальный диалог' }
        ],
        technologies: ['Python 3.13', 'LangGraph', 'Pydantic AI', 'PostgreSQL', 'pgvector', 'Langfuse'],
        architectureOptions: [
            'Мультиагентный StateGraph с ИИ-критиком качества ответа',
            'Динамический RAG для поиска релевантных кейсов из PostgreSQL',
            'Низкоуровневая эмуляция браузерных сессий и TLS-отпечатков'
        ]
    },
    {
        id: 'saas-hub',
        shortTitle: 'SaaS-Экосистема',
        title: 'SaaS Multi-tenant платформа интеллектуального управления',
        description: 'Масштабируемая SaaS-платформа для управления сетью независимых сайтов с ИИ-продавцами, CRM-панелью и изоляцией данных клиентов.',
        category: 'Платформы и ИИ',
        accentColor: 'from-emerald-400 to-teal-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'SaaS-экосистема для управления сайтами и ИИ-агентами',
        problem: 'При масштабировании бизнеса запуск новых сайтов с ИИ-логикой требует отдельного кода, серверов и баз данных. Это раздувает бюджет, усложняет администрирование и размывает аналитику лидов.',
        solution: [
            'Multi-tenant Data Isolation: Одно приложение обслуживает множество клиентов, динамически переключаясь между изолированными БД.',
            'Domain Routing: Платформа автоматически определяет проект по домену и подгружает дизайн и нужную ИИ-персону.',
            'ИИ-агенты и CRM: Интегрированные боты квалифицируют клиентов, отвечают по RAG и передают лиды в единую админку.'
        ],
        results: [
            { label: 'Скорость развертывания', value: 'В 10 раз быстрее' },
            { label: 'Автономный сбор лидов', value: '100%' },
            { label: 'Точность ответов ИИ', value: '99.9%' }
        ],
        cardHighlights: [
            { label: 'SaaS', value: 'Мультиарендная архитектура' },
            { label: 'Эфф.', value: 'Запуск нового проекта за несколько часов' }
        ],
        technologies: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker', 'Server Actions'],
        architectureOptions: [
            'Изоляция клиентских данных на уровне СУБД (Multi-tenancy)',
            'Маршрутизация на основе входящих доменов и поддоменов',
            'Сценарий плавного переключения диалога на человека (Hand-off)'
        ]
    }
];

export const CASES_DATA_EN: CaseStudy[] = [
    {
        id: 'ainews',
        shortTitle: 'AI Editorial Hub',
        title: 'Multichannel AI newsroom for media networks',
        description: 'Multichannel AI newsroom: automated story discovery, content adaptation, and one-click publishing to Telegram, VK, websites, and social media platforms.',
        category: 'Content Automation',
        cardTheme: 'content-ops',
        accentColor: 'from-orange-500 to-amber-300',
        gridSpan: 'md:col-span-2 md:row-span-2',
        bgImage: '/images/cases/ainews-bg-opt.png',
        altText: 'AI Editorial Hub interface for automated news publishing to Telegram and social networks',
        problem:
            'The team had to collect topics manually, rewrite the same story for multiple formats, and publish it channel by channel. That burned editorial hours and slowed release speed.',
        solution: [
            'Topic intake and filtering: The system monitors external sources and Telegram channels, removes noise, and surfaces priority topics.',
            'AI adaptation by channel: One source story is transformed for Telegram, VK, X, Threads, Facebook, MAX, Dzen, websites, Tilda, and OpenCart with channel-specific structure and tone.',
            'Moderation and distribution loop: Editors work from one panel, approve the draft, and send it to all channels in a single pass.',
        ],
        results: [
            { label: 'Time saved', value: 'Up to 90%' },
            { label: 'Publishing to 10+ channels', value: '< 60 sec' },
            { label: 'Operating model', value: '24/7' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'Topic intake and distribution' },
            { label: 'Impact', value: 'One editor replaces repetitive ops' },
        ],
        technologies: ['Next.js 16', 'Python', 'Playwright', 'Supabase', 'OpenAI API', 'Claude API'],
        architectureOptions: [
            'Streamed intake from external sources',
            'AI relevance filtering and channel adaptation',
            'Single queue for drafts, moderation, and distribution',
        ],
    },
    {
        id: 'urfirma-ai',
        shortTitle: 'Legal + AI',
        title: 'Law firm website with AI assistant and centralized admin',
        description: 'Premium law firm landing page with integrated AI assistant, automated lead qualification, and a unified dashboard for request management and CRM flow.',
        category: 'Legal Marketing & CRM',
        cardTheme: 'premium-control',
        accentColor: 'from-amber-500 to-yellow-200',
        gridSpan: 'md:col-span-1 md:row-span-2',
        bgImage: '/images/cases/legal-bg-opt.png',
        altText: 'Law firm website with integrated AI consultant and lead capture system',
        problem:
            'The firm needed more than a landing page. People arrive stressed, ask many repetitive questions, and often do not leave a lead right away. Without one operating loop, requests get scattered between the website, chat, Telegram, and CRM.',
        solution: [
            'Premium landing page: The website is built as a legal trust layer with a clear structure, strong positioning, and a direct route to consultation.',
            'AI assistant with memory: The bot keeps dialogue context, answers recurring questions, and guides the visitor to the next step without sounding robotic.',
            'Centralized admin and CRM loop: Leads are qualified automatically, routed into one panel, and moved through the workflow without manual re-entry.',
        ],
        results: [
            { label: 'Primary questions handled by AI', value: '100%' },
            { label: 'Lead handoff into the system', value: '1.5 sec' },
            { label: 'Operating model', value: '1 admin panel' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'Chat, qualification, and CRM routing' },
            { label: 'Impact', value: 'Every lead lands in one control panel' },
        ],
        technologies: ['Next.js 16', 'Framer Motion', 'Supabase', 'Vercel AI SDK', 'RAG'],
        architectureOptions: [
            'Dialogue memory and RAG search over legal knowledge',
            'Automatic qualification and contact extraction',
            'Central admin panel with lead routing and notifications',
        ],
    },
    {
        id: 'drevo',
        shortTitle: 'Family Platform',
        title: 'Family archive and relationship visualization platform',
        description: 'Digital platform for family archives: interactive family tree, person cards, document storage, and automated kinship calculation and visualization.',
        category: 'Platforms & Data',
        accentColor: 'from-emerald-600 to-teal-400',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/drevo-bg-opt.png',
        altText: 'Interactive family tree and platform for storing family archives and history',
        problem:
            'The client needed more than a chart of relatives. They needed a full digital platform for family history, documents, photos, and complex relationships across generations.',
        solution: [
            'Interactive family tree: Users work on an infinite canvas, zoom across branches, and move between generations quickly.',
            'Archive and person cards: Every person gets a dedicated card with photos, documents, events, and life history.',
            'Relationship logic: The system calculates degrees of kinship and makes large family structures easy to navigate.',
        ],
        results: [
            { label: 'Interface speed', value: '7x faster' },
            { label: 'People without lag', value: '1000+' },
            { label: 'First branch setup', value: '3x faster' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'Navigation across relationships and archive' },
            { label: 'Impact', value: 'Large family trees without chaos' },
        ],
        technologies: ['ReactFlow', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
        architectureOptions: [
            'Modular architecture instead of a bloated monolith',
            'Automatic branch and generation layout algorithms',
            'Relationship computation layer and graph navigation',
        ],
    },
    {
        id: 'medbot',
        shortTitle: 'AI Reception',
        title: 'AI assistant for a private medical center',
        description: 'Intelligent AI assistant for medical centers: automated patient booking, 24/7 service consultancy, and instant lead handoff to clinic administrators.',
        category: 'Healthcare & AI',
        accentColor: 'from-sky-500 to-cyan-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        bgImage: '/images/cases/medbot-bg-opt.png',
        altText: 'AI assistant for medical clinics: automated booking and messaging automation',
        problem:
            'Administrators were spending hours on repetitive Telegram questions: pricing, treatment details, service areas, booking, and voice messages. Under load, responses slowed down and some leads were lost.',
        solution: [
            'Chat and voice handling: The assistant understands text and voice messages, answers quickly from the service base, and explains service areas.',
            '24/7 booking flow: The bot collects name, phone, address, and request details without leaving the conversation unfinished.',
            'Prepared handoff: Administrators receive a ready-made patient card and step in only where a human is needed.',
        ],
        results: [
            { label: 'Conversations handled by AI', value: '85%' },
            { label: 'Response time', value: '2 sec' },
            { label: 'Lost leads', value: '0%' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'Answers, booking, and data capture' },
            { label: 'Impact', value: 'Reception workload drops without lead loss' },
        ],
        technologies: ['n8n', 'Node.js', 'OpenAI', 'Whisper', 'Supabase', 'Telegram API'],
        architectureOptions: [
            'Voice-message recognition and conversion into working text',
            'Contextual AI dialogue over pricing and knowledge base',
            'Lead panel and handoff to an administrator',
        ],
    },
    {
        id: 'vkads',
        shortTitle: 'VK Ads Manager',
        title: 'Automation for VK Ads campaign control',
        description: 'VK Ads automation system: robotic campaign control, hourly audit of key performance metrics, and intelligent budget management for advertisers.',
        category: 'Traffic Operations',
        accentColor: 'from-blue-600 to-cyan-400',
        gridSpan: 'md:col-span-2 md:row-span-1',
        bgImage: '/images/cases/vkads-bg-opt.png',
        altText: 'Management dashboard for VK Ads campaign automation using AI and browser automation',
        problem:
            'Large advertising budgets require repetitive hourly checks, and manual control quickly becomes too expensive.',
        solution: [
            'Browser automation: The system enters operational profiles safely and performs repeated actions without constant manual work.',
            'Hourly campaign audit: The bot spots abnormal lead costs and surfaces recommendations.',
            'Reusable playbooks: Ready-made automation patterns speed up launch for new niches and projects.',
        ],
        results: [
            { label: 'Audit frequency', value: 'Hourly' },
            { label: 'Time spent', value: '▼ 5x' },
            { label: 'Scale', value: 'Unlimited' },
        ],
        cardHighlights: [
            { label: 'Flow', value: 'Campaign audit and traffic control' },
            { label: 'Impact', value: 'Fewer manual checks every day' },
        ],
        technologies: ['Python', 'Playwright', 'BeautifulSoup', 'LLMs'],
        architectureOptions: [
            'Custom anti-detect browser profiling',
            'Protected-interface parsing',
            'AI engine for CTR and CPC analysis',
        ],
    },
    {
        id: 'sales-agent',
        shortTitle: 'AI Sales Agent',
        title: 'Autonomous AI sales agent for freelance platforms',
        description: 'Autonomous AI agent for lead generation, automatic personalized proposal creation using RAG, and human-in-the-loop control via Telegram.',
        category: 'AI Agents & Sales',
        accentColor: 'from-violet-500 to-fuchsia-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'Autonomous AI sales agent for proposal automation',
        problem: 'On freelance platforms, speed is everything. Writing a quality personalized pitch takes 15-20 minutes, during which competitors secure the deal. Manual monitoring burns up to 6 hours a day.',
        solution: [
            'Smart scouting: AI monitors the platform, analyzes tasks, and filters leads by customer history and budget.',
            'Multi-agent pipeline: A team of agents (Scout, Writer, Critic) generates pitches with a self-correction loop.',
            'Human-in-the-loop: The bot forwards the generated proposal to Telegram for one-click approval.'
        ],
        results: [
            { label: 'Response to dialog rate', value: '30%' },
            { label: 'Time saved', value: 'Up to 6 hours/day' },
            { label: 'Response time', value: '~1.5 mins' }
        ],
        cardHighlights: [
            { label: 'Agent', value: 'Automated search and proposal' },
            { label: 'Impact', value: '30% conversion rate into dialogue' }
        ],
        technologies: ['Python 3.13', 'LangGraph', 'Pydantic AI', 'PostgreSQL', 'pgvector', 'Langfuse'],
        architectureOptions: [
            'Multi-agent StateGraph with AI quality critic',
            'Dynamic RAG for looking up relevant developer cases',
            'Low-level browser session and TLS-fingerprint emulation'
        ]
    },
    {
        id: 'saas-hub',
        shortTitle: 'SaaS Ecosystem',
        title: 'Multi-tenant SaaS platform for intelligent operations',
        description: 'Scalable multi-tenant SaaS platform managing independent websites with integrated AI agents, CRM flow, and tenant database isolation.',
        category: 'Platforms & AI',
        accentColor: 'from-emerald-400 to-teal-300',
        gridSpan: 'md:col-span-1 md:row-span-1',
        altText: 'SaaS ecosystem for website and AI agent management',
        problem: 'As business scales, launching new sites with custom AI needs separate code bases, servers, and DBs. This inflates budgets and fractures lead analytics.',
        solution: [
            'Multi-tenant isolation: One core application handles multiple clients by switching active databases on the fly.',
            'Domain routing: The engine recognizes incoming domains and mounts the correct layout and AI agent profile.',
            'AI sales & CRM: Embedded agents qualify users, answer from RAG, and stream leads directly to a unified dashboard.'
        ],
        results: [
            { label: 'Deployment speed', value: '10x faster' },
            { label: 'Autonomous lead collection', value: '100%' },
            { label: 'AI accuracy rate', value: '99.9%' }
        ],
        cardHighlights: [
            { label: 'SaaS', value: 'Multi-tenant database engine' },
            { label: 'Speed', value: 'Launch a new division within hours' }
        ],
        technologies: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker', 'Server Actions'],
        architectureOptions: [
            'Database level multi-tenant data isolation',
            'Domain-based layout and agent profile mounting',
            'Graceful hand-off script from AI to human agents'
        ]
    }
];

export const CASES_DATA_BY_LOCALE: Record<Locale, CaseStudy[]> = {
    ru: CASES_DATA_RU,
    en: CASES_DATA_EN,
};

export const CASES_DATA = CASES_DATA_RU;
