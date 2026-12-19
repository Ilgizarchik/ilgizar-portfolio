import type { Locale } from '@/lib/site'

export type ProcessComparison = {
  title: string
  beforeTitle: string
  beforeText: string
  afterTitle: string
  afterText: string
  result: string
  resultText: string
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
    deltaBadge: string
  }

  // Интерактивный блок «До / После внедрения» и схема контура внутри Drawer
  impactComparison: {
    headline: string
    summary: string
    comparison: ProcessComparison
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
    title: 'AI News Control Center — парсинг новостей, рерайт и создание статей с ИИ',
    description: 'Редакционная платформа собирает новости с сайтов и из RSS, готовит статьи и посты для 10+ площадок и показывает, что читали и по каким ссылкам переходили.',
    category: 'Автоматизация редакции',
    isFlagship: true,
    roleSummary: 'Разработал для редакции платформу, которая по расписанию собирает новости с сайтов и из RSS. ИИ отбирает материалы по теме и по выбору редактора переписывает найденную новость или готовит обзорную статью по нескольким источникам. Для сайта система создаёт заголовок, иллюстрацию и SEO-описание, для соцсетей — посты с учётом формата каждой площадки.\n\nВ той же панели редактор проверяет тексты, планирует выпуск и сравнивает просмотры и переходы на сайт.\nПлощадки — Telegram, VK, Дзен, Одноклассники, MAX, Facebook, Threads, X, Tilda и OpenCart.',
    accentColor: 'from-amber-400 to-orange-500',
    accentHex: '#f59e0b',
    heroMetric: {
      value: 'До 90%',
      label: 'экономии времени на ручной работе',
      beforeShort: 'Вручную искать новости, писать и оформлять посты',
      afterShort: 'Выбрать тему, проверить версии и назначить выпуск',
      deltaBadge: 'Отправка < 1 мин',
    },
    impactComparison: {
      headline: 'От новостной ленты до статистики по каждой публикации',
      summary: 'В одной панели редактор выбирает исходные материалы, правит статью и сравнивает отклик на неё в разных каналах.',
      comparison: {
        title: 'Как редакция готовит материал',
        beforeTitle: 'ручная подготовка',
        beforeText: 'Просмотреть сайты, собрать факты, написать статью, сократить её для соцсетей и оформить каждую версию отдельно.',
        afterTitle: 'единая панель',
        afterText: 'Выбрать новость или задать тему обзора. Проверить черновик, иллюстрацию и анонсы. После согласования отправка на 10+ площадок занимает меньше минуты.',
        result: 'До 90% меньше времени',
        resultText: 'уходит на ручную работу.',
      },
      pipelineSteps: [
        {
          id: 'ingest',
          stage: '01',
          title: 'Парсинг сайтов и RSS',
          detail: 'По расписанию парсеры обходят источники, проверяют ссылки на повторы и загружают текст новых материалов.',
          tag: 'HTML · RSS',
        },
        {
          id: 'gate',
          stage: '02',
          title: 'Отбор новостей',
          detail: 'ИИ оценивает каждую новость по критериям редакции. Нерелевантные материалы отсеивает, подходящие предлагает редактору.',
          tag: 'AI Gate',
        },
        {
          id: 'draft',
          stage: '03',
          title: 'Рерайт или новая статья',
          detail: 'Для рерайта система берёт текст исходной новости. Для обзора редактор задаёт тему, добавляет факты и ссылки, при необходимости включает веб-поиск.',
          tag: 'LLM · RAG',
        },
        {
          id: 'adapt',
          stage: '04',
          title: 'Версии для площадок',
          detail: 'Из статьи система готовит анонсы для соцсетей, генерирует иллюстрацию и заполняет SEO-поля для сайта. У каждой площадки свои правила оформления.',
          tag: 'AI SDK',
        },
        {
          id: 'publish',
          stage: '05',
          title: 'Проверка и выпуск',
          detail: 'Редактор правит тексты и выбирает время выхода. Очередь отслеживает каждую отправку отдельно, поэтому сбой одного канала не требует повторной рассылки.',
          tag: 'Очередь задач',
        },
        {
          id: 'analytics',
          stage: '06',
          title: 'Аналитика',
          detail: 'В отчёте редактор сравнивает просмотры и переходы на сайт по доступным данным площадок и видит самые читаемые публикации.',
          tag: 'Метрики',
        },
      ],
    },
    problem: 'Редакции приходилось следить за разными источниками и готовить несколько текстов по одной теме. Для сайта нужна развёрнутая статья с заголовком и описанием для поиска, для соцсетей — короткие посты со ссылкой. Заказчик хотел сократить ручную работу и сохранить за редактором выбор темы и финальное согласование.',
    solution: [
      'Написал ТЗ и собрал рабочее место редактора. Объединил мониторинг сайтов и RSS, ленту отобранных новостей, редактор статей, расписание публикаций и отчёты.',
      'Реализовал два сценария подготовки текста. Редактор может переписать исходную новость с помощью ИИ или подготовить обзор по теме на основе фактов, ссылок и результатов веб-поиска.',
      'Подключил поиск по внутренним документам редакции. При подготовке черновика система находит подходящие фрагменты по ключевым словам и по смыслу.',
      'Настроил генерацию иллюстраций и отдельные правила оформления. Например, для Telegram можно подготовить короткий анонс с эмодзи, а для OpenCart — статью с заголовком и описанием страницы для поисковиков.',
      'Добавил публикацию по расписанию, журнал ошибок и отчёты по просмотрам и переходам. Передал платформу заказчику для работы в закрытом контуре.',
    ],
    results: [
      { label: 'Экономия времени на ручной работе', value: 'До 90%' },
      { label: 'Отправка после согласования на 10+ площадок', value: '< 60 с' },
      { label: 'Автотесты', value: '60+' },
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
      'Для сбора новостей используются RSS, универсальный HTML-парсер и парсеры под разметку отдельных сайтов. Перед загрузкой статьи система проверяет её канонический URL.',
      'Hybrid RAG объединяет полнотекстовый поиск PostgreSQL и векторный поиск pgvector. Политики RLS разграничивают доступ редакций к документам.',
      'Для Telegram предусмотрены MTProto и Bot API, для Дзена — Playwright, для OpenCart — интеграция с CMS. Правила генерации текста можно менять отдельно для каждой площадки.',
      'Очередь publish_jobs хранит отдельную задачу для каждой площадки. Попытки отправки записываются в publish_job_events.',
      'Для изменений базы подготовил более 50 миграций. Ключевые сценарии проверяют более 60 автотестов.',
    ],
  },
  {
    id: 'medbot',
    shortTitle: 'Бот для клиники',
    title: 'Запись в клинику через Telegram',
    description: 'Пациент может узнать стоимость процедуры или вызвать врача на дом, даже если администратор уже закончил смену.',
    category: 'Медицина',
    roleSummary: 'Пациенты часто присылали голосовые сообщения. Я добавил боту распознавание речи, подключил прайс клиники и список районов выезда врача. Заявки администратор видит в отдельной панели.',
    accentColor: 'from-cyan-400 to-sky-500',
    accentHex: '#22d3ee',
    heroMetric: {
      value: 'До 85%',
      label: 'вопросов бот решал сам',
      beforeShort: 'Ночью ждали ответа до утра',
      afterShort: 'Запись в любое время суток',
      deltaBadge: '+40% ночных записей',
    },
    impactComparison: {
      headline: 'Как бот разбирает голосовое сообщение',
      summary: 'Бот переводит речь в текст. Если пациент спрашивает о выезде на дом, бот сверяет адрес со списком районов клиники.',
      comparison: {
        title: 'Как пациент записывается ночью',
        beforeTitle: 'ответ утром',
        beforeText: 'Пациент отправлял сообщение вечером и ждал, пока администратор начнёт смену.',
        afterTitle: 'запись в любое время',
        afterText: 'Бот расшифровывает голосовое сообщение, сверяет цену с прайсом и передаёт заявку администратору.',
        result: 'На 40% выросло',
        resultText: 'число ночных записей.',
      },
      pipelineSteps: [
        {
          id: 'intake',
          stage: '01',
          title: 'Сообщение пациента',
          detail: 'Бот принимает текст и расшифровывает голосовые сообщения.',
          tag: 'Telegram · Голос',
        },
        {
          id: 'n8n',
          stage: '02',
          title: 'Сверка с базой клиники',
          detail: 'Сценарий уточняет услугу, проверяет цену и район выезда.',
          tag: 'n8n · 75+ узлов',
        },
        {
          id: 'db',
          stage: '03',
          title: 'Запись в базу',
          detail: 'Бот сохраняет заявку в PostgreSQL.',
          tag: 'PostgreSQL',
        },
        {
          id: 'handoff',
          stage: '04',
          title: 'Панель администратора',
          detail: 'Администратор видит данные пациента и суть обращения.',
          tag: 'Веб-панель',
        },
      ],
    },
    problem: 'Администраторы тратили время на повторяющиеся вопросы о ценах и выездах врача. В часы пик пациенты ждали ответа, а ночные обращения оставались до утра.',
    solution: [
      'Собрал в n8n сценарий для текстовых и голосовых сообщений.',
      'Подключил данные клиники, чтобы бот сверял цены и адреса перед ответом.',
      'Сделал панель, где администратор видит собранные заявки.',
    ],
    results: [
      { label: 'Вопросы без участия администратора', value: 'До 85%' },
      { label: 'Рост ночной записи', value: '+40%' },
      { label: 'Приём заявок', value: '24/7' },
    ],
    technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
    architectureOptions: [
      'Telegram передаёт сообщения через вебхук. Аудио проходит распознавание перед основным сценарием.',
      'В n8n больше 75 узлов. Отдельные ветки отвечают за прайс, районы выезда и запись.',
      'Заявки хранятся в PostgreSQL. При временной ошибке сценарий повторяет операцию.',
    ],
  },
  {
    id: 'sales-agent',
    shortTitle: 'Помощник для фриланса',
    title: 'Поиск заказов и подготовка откликов',
    description: 'Помощник находит заказы на бирже, сверяет их с моим опытом и готовит ответ для каждого заказчика.',
    category: 'Фриланс',
    roleSummary: 'Я сделал помощника, который читает задание и подбирает похожие работы из моего портфолио. Черновик отклика приходит мне в Telegram. Я проверяю текст и решаю, отправлять ли его.',
    accentColor: 'from-violet-400 to-fuchsia-400',
    accentHex: '#a78bfa',
    heroMetric: {
      value: '≈ 1,5 мин',
      label: 'на подготовку отклика',
      beforeShort: '15 минут на отклик вручную',
      afterShort: '1,5 минуты с проверкой',
      deltaBadge: 'До 6 ч экономии',
    },
    impactComparison: {
      headline: 'Как я проверяю отклик',
      summary: 'Перед отправкой в Telegram система сверяет текст с заданием. Если черновик не учитывает требования заказа, помощник возвращает его на доработку.',
      comparison: {
        title: 'Как я готовлю отклик',
        beforeTitle: 'ручной подбор примеров',
        beforeText: 'Я читал задание, искал похожие работы в портфолио и писал ответ. На один отклик уходило около 15 минут.',
        afterTitle: 'черновик в Telegram',
        afterText: 'Помощник подбирает примеры и сверяет текст с заданием. Я читаю отклик и решаю, отправлять ли его.',
        result: 'Около полутора минут',
        resultText: 'занимает подготовка отклика.',
      },
      pipelineSteps: [
        {
          id: 'scout',
          stage: '01',
          title: 'Поиск заказа',
          detail: 'Помощник отбирает подходящие задания на бирже.',
          tag: 'Playwright · Фильтр',
        },
        {
          id: 'writer',
          stage: '02',
          title: 'Черновик',
          detail: 'По описанию заказа ищет похожие работы и готовит ответ.',
          tag: 'pgvector RAG',
        },
        {
          id: 'critic',
          stage: '03',
          title: 'Проверка текста',
          detail: 'Отдельный модуль проверяет черновик по заданным критериям и при необходимости возвращает его на доработку.',
          tag: 'LangGraph',
        },
        {
          id: 'telegram',
          stage: '04',
          title: 'Согласование',
          detail: 'В Telegram я читаю готовый текст и подтверждаю отправку.',
          tag: 'Telegram · Langfuse',
        },
      ],
    },
    problem: 'На поиск заказов и подготовку откликов уходило до шести часов в день. Хотелось отвечать быстрее и при этом проверять каждый текст перед отправкой.',
    solution: [
      'В первой версии разделил поиск заказов, написание текста и проверку.',
      'Во второй добавил поиск по удачным откликам и примерам работ.',
      'Настроил согласование в Telegram. Там можно прочитать текст и решить, стоит ли его отправлять.',
    ],
    results: [
      { label: 'Доля откликов, после которых начался диалог', value: '30%' },
      { label: 'Экономия в день', value: 'До 6 ч' },
      { label: 'Подготовка отклика', value: '≈ 1,5 мин' },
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
      'В LangGraph проверка может вернуть черновик на доработку. Число повторов ограничено тремя.',
      'Для поиска похожих примеров использовал pgvector. Структуру данных проверяю через Pydantic AI.',
      'В Langfuse можно посмотреть ход обработки заказа и стоимость запросов к модели.',
    ],
  },
  {
    id: 'saas-hub',
    shortTitle: 'Central Automation Hub',
    title: 'Одна платформа для нескольких сайтов',
    description: 'На общей платформе работают сайты разных клиентов. У каждого свой консультант, свои документы и своя история обращений.',
    category: 'SaaS',
    roleSummary: 'Собрал платформу, к которой можно подключить новый сайт по домену. У каждого сайта свой консультант, свои документы и заявки.',
    accentColor: 'from-emerald-400 to-teal-300',
    accentHex: '#34d399',
    heroMetric: {
      value: 'В 10 раз',
      label: 'быстрее запускали новые сайты',
      beforeShort: 'Отдельный сервер для каждого сайта',
      afterShort: 'Одна платформа для всех сайтов',
      deltaBadge: 'Общий код',
    },
    impactComparison: {
      headline: 'Как сайты разделяют данные',
      summary: 'Платформа определяет сайт по домену. От него зависит, какие документы доступны консультанту и куда он передаст диалог.',
      comparison: {
        title: 'Как подключается новый сайт',
        beforeTitle: 'отдельная установка',
        beforeText: 'Для каждого сайта приходилось копировать код, готовить сервер и настраивать базу данных.',
        afterTitle: 'общая платформа',
        afterText: 'Новый сайт подключается по домену. Код общий, но у каждой команды свои документы и заявки.',
        result: 'В 10 раз быстрее',
        resultText: 'стали запускать новые сайты.',
      },
      pipelineSteps: [
        {
          id: 'routing',
          stage: '01',
          title: 'Выбор сайта',
          detail: 'По домену приложение находит настройки проекта.',
          tag: 'Домены',
        },
        {
          id: 'isolation',
          stage: '02',
          title: 'Доступ к данным',
          detail: 'Платформа ограничивает запросы данными текущего клиента.',
          tag: 'PostgreSQL · SaaS',
        },
        {
          id: 'rag',
          stage: '03',
          title: 'Поиск ответа',
          detail: 'Консультант ищет информацию в документах этого сайта.',
          tag: 'Поиск по базе',
        },
        {
          id: 'crm',
          stage: '04',
          title: 'Помощь сотрудника',
          detail: 'Если нужен человек, в CRM уходит вся переписка.',
          tag: 'Передача в CRM',
        },
      ],
    },
    problem: 'Для нового сайта приходилось копировать код, поднимать сервер и настраивать базу. Одни и те же изменения затем нужно было вносить в нескольких местах.',
    solution: [
      'Вынес общие функции в Central Automation Hub.',
      'Настроил выбор проекта по домену и ограничил доступ к данным клиентов.',
      'Добавил передачу сложных вопросов сотруднику вместе с перепиской.',
    ],
    results: [
      { label: 'Запуск сайта', value: 'В 10 раз быстрее' },
      { label: 'Кодовая база', value: 'Общая' },
      { label: 'Доступ к данным', value: 'По клиентам' },
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Drizzle / Prisma', 'Docker', 'Reverse Proxy'],
    architectureOptions: [
      'Обратный прокси направляет запрос в приложение, которое определяет проект по домену.',
      'В PostgreSQL данные разделены по клиентам. Изменения структуры базы применяются через миграции Drizzle.',
      'Поиск ограничен базой знаний выбранного сайта. При передаче диалога в CRM сохраняется его история.',
    ],
  },
  {
    id: 'urfirma-ai',
    shortTitle: 'Чат юридической компании',
    title: 'Заявки с сайта юридической компании',
    description: 'Посетитель задаёт вопрос своими словами. Чтобы оставить заявку, ему не нужно повторять всё в отдельной форме.',
    category: 'Юридические услуги',
    roleSummary: 'Связал чат на сайте с CRM. Пока посетитель описывает ситуацию, ассистент уточняет детали и собирает контакты. Юрист получает краткое описание проблемы и номер для связи.',
    accentColor: 'from-amber-400 to-yellow-300',
    accentHex: '#fbbf24',
    heroMetric: {
      value: '≈ 2 с',
      label: 'на передачу заявки в CRM',
      beforeShort: 'Контакты копировали из чата',
      afterShort: 'CRM получает готовую заявку',
      deltaBadge: 'Чат 24/7',
    },
    impactComparison: {
      headline: 'Что попадает в CRM',
      summary: 'После разговора юрист видит контакты и суть обращения. Около двух секунд занимает передача уже собранных данных.',
      comparison: {
        title: 'Как заявка доходит до юриста',
        beforeTitle: 'поиск в переписке',
        beforeText: 'Юристу приходилось перечитывать чат, искать номер телефона и переносить данные в CRM.',
        afterTitle: 'готовая карточка',
        afterText: 'Ассистент уточняет детали в чате и передаёт юристу контакты вместе с кратким описанием проблемы.',
        result: 'Около двух секунд',
        resultText: 'занимает передача готовой заявки в CRM.',
      },
      pipelineSteps: [
        {
          id: 'chat',
          stage: '01',
          title: 'Вопрос посетителя',
          detail: 'Чат учитывает предыдущие сообщения.',
          tag: 'Vercel AI SDK',
        },
        {
          id: 'legal-rag',
          stage: '02',
          title: 'Поиск по документам',
          detail: 'Ассистент находит материалы по теме вопроса.',
          tag: 'RAG · PostgreSQL',
        },
        {
          id: 'extract',
          stage: '03',
          title: 'Сбор данных',
          detail: 'Из переписки сервис выделяет контакты и суть обращения.',
          tag: 'Извлечение данных',
        },
        {
          id: 'webhook',
          stage: '04',
          title: 'Передача в CRM',
          detail: 'Готовая карточка появляется в CRM и в панели заявок.',
          tag: 'Webhooks · CRM',
        },
      ],
    },
    problem: 'Часть обращений терялась между сайтом, мессенджерами и CRM. Юристу приходилось искать в переписке, с чем пришёл клиент и как ему перезвонить.',
    solution: [
      'Подключил к чату документы компании и настроил поиск по ним.',
      'Добавил сбор контактов и краткого описания вопроса из переписки.',
      'Собрал заявки в одной панели и настроил отправку в CRM.',
    ],
    results: [
      { label: 'Приём обращений', value: '24/7' },
      { label: 'Передача в CRM', value: '≈ 2 с' },
      { label: 'Панель заявок', value: 'Одна' },
    ],
    technologies: ['Next.js', 'React', 'Vercel AI SDK', 'RAG', 'PostgreSQL', 'Supabase', 'Webhooks / CRM'],
    architectureOptions: [
      'В чате на Vercel AI SDK сохраняется история разговора.',
      'Перед ответом сервис ищет подходящие материалы в базе знаний компании.',
      'Контакты и описание вопроса передаются в CRM через вебхук.',
    ],
  },
  {
    id: 'drevo',
    shortTitle: 'Семейное древо',
    title: 'Интерактивное семейное древо',
    description: 'В архиве можно рассмотреть отдельную ветвь семьи или проследить связь между людьми из разных поколений.',
    category: 'Визуализация данных',
    comparisonType: 'architecture',
    roleSummary: 'В семейном архиве можно выбрать двух человек и увидеть, кем они приходятся друг другу. Я добавил карточки родственников и поиск кратчайшей связи между ними.',
    accentColor: 'from-teal-400 to-emerald-500',
    accentHex: '#2dd4bf',
    heroMetric: {
      value: '1 000+',
      label: 'человек на одной схеме',
      beforeShort: 'Поиск по таблицам вручную',
      afterShort: 'Связь видна на схеме',
      deltaBadge: 'Поиск родства',
    },
    impactComparison: {
      headline: 'Как найти общих родственников',
      summary: 'Сервис ищет кратчайший путь между двумя людьми, показывает его на схеме и описывает родство словами.',
      comparison: {
        title: 'Как найти связь между людьми',
        beforeTitle: 'поиск по таблицам',
        beforeText: 'Чтобы понять, кем два человека приходятся друг другу, нужно было вручную проследить несколько поколений.',
        afterTitle: 'поиск на схеме',
        afterText: 'Выбираешь двух человек, и сервис показывает цепочку между ними и описывает родство словами.',
        result: 'Больше 1 000 человек',
        resultText: 'помещается на одной схеме.',
      },
      pipelineSteps: [
        {
          id: 'data-hooks',
          stage: '01',
          title: 'Загрузка архива',
          detail: 'Сервис получает записи о людях и их родственниках.',
          tag: 'Supabase · Данные',
        },
        {
          id: 'bfs-dfs',
          stage: '02',
          title: 'Поиск связи',
          detail: 'Алгоритм находит кратчайший путь между двумя людьми.',
          tag: 'BFS / DFS',
        },
        {
          id: 'layout',
          stage: '03',
          title: 'Расположение ветвей',
          detail: 'Сервис распределяет родственников по поколениям.',
          tag: 'Движок раскладки',
        },
        {
          id: 'canvas',
          stage: '04',
          title: 'Семейное древо',
          detail: 'На схеме можно открыть карточку человека и проследить связи.',
          tag: 'ReactFlow · 1000+',
        },
      ],
    },
    problem: 'В таблице удобно искать человека по имени, но трудно проследить связь между дальними родственниками. С ростом архива на это уходило всё больше времени.',
    solution: [
      'Разместил поколения на общей схеме и добавил карточки родственников.',
      'Реализовал поиск связи между двумя людьми и текстовое описание родства.',
    ],
    results: [
      { label: 'Человек на схеме', value: '1 000+' },
      { label: 'Поиск родства', value: 'По графу' },
      { label: 'Карточки', value: 'Для каждого' },
    ],
    technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
    architectureOptions: [
      'Данные о людях и связях загружаются из Supabase.',
      'Обход графа отделён от интерфейса. Для поиска кратчайшего пути использован BFS.',
      'За отображение отвечает React Flow. Положение ветвей рассчитывается перед отрисовкой.',
    ],
  },
]

export const CASES_DATA_EN: CaseStudy[] = [
  {
    id: 'ainews',
    shortTitle: 'AI News Control Center',
    title: 'AI News Control Center — news scraping, rewriting and article generation',
    description: 'A newsroom platform that monitors websites and RSS feeds, drafts articles and posts for 10+ destinations, and tracks views and clicks.',
    category: 'Newsroom automation',
    isFlagship: true,
    roleSummary: 'I built a newsroom platform that scans websites and RSS feeds on a schedule. AI screens incoming stories for relevance. At the editor’s request, AI rewrites a story or drafts a feature from multiple sources. It generates a headline, illustration and SEO description for the website and tailors social posts to each channel.\n\nEditors review the drafts, schedule publication and track views and clicks to the website.\nSupported platforms include Telegram, VK, Dzen, Odnoklassniki, MAX, Facebook, Threads, X, Tilda and OpenCart.',
    accentColor: 'from-amber-400 to-orange-500',
    accentHex: '#f59e0b',
    heroMetric: {
      value: 'Up to 90%',
      label: 'less time on manual tasks',
      beforeShort: 'Find stories, write copy and format posts by hand',
      afterShort: 'Select a topic, review drafts and schedule publication',
      deltaBadge: 'Dispatch < 1 min',
    },
    impactComparison: {
      headline: 'From the news feed to individual post performance',
      summary: 'Editors select sources, revise an article and compare audience response across channels in one dashboard.',
      comparison: {
        title: 'How a story takes shape',
        beforeTitle: 'manual preparation',
        beforeText: 'Check websites, gather facts, write an article, then shorten and format a separate post for each channel.',
        afterTitle: 'one workspace',
        afterText: 'Pick a story or suggest a topic. Review the draft, illustration and social posts. Once approved, distribution to 10+ destinations takes under a minute.',
        result: 'Up to 90% less time',
        resultText: 'spent on manual tasks.',
      },
      pipelineSteps: [
        {
          id: 'ingest',
          stage: '01',
          title: 'Website and RSS monitoring',
          detail: 'Scheduled parsers scan sources, check for duplicate links and retrieve the full text of new stories.',
          tag: 'HTML · RSS',
        },
        {
          id: 'gate',
          stage: '02',
          title: 'Story selection',
          detail: 'AI scores stories against editorial criteria and filters out irrelevant items before review.',
          tag: 'AI Gate',
        },
        {
          id: 'draft',
          stage: '03',
          title: 'Rewrite or new article',
          detail: 'Editors can rewrite an existing story or supply a topic, facts and links for a feature, with optional web search.',
          tag: 'LLM · RAG',
        },
        {
          id: 'adapt',
          stage: '04',
          title: 'Channel-specific content',
          detail: 'The platform generates an illustration, social teasers and SEO fields for the website using separate formatting rules for each channel.',
          tag: 'AI SDK',
        },
        {
          id: 'publish',
          stage: '05',
          title: 'Review and scheduling',
          detail: 'Editors revise drafts and schedule publication. The queue tracks each channel separately so only failed deliveries need a retry.',
          tag: 'Job queue',
        },
        {
          id: 'analytics',
          stage: '06',
          title: 'Performance reports',
          detail: 'Editors compare available view and click data across channels and identify the most read posts.',
          tag: 'Metrics',
        },
      ],
    },
    problem: 'The newsroom monitored multiple sources and produced several versions of each story. The website needed a full article with search metadata, while social channels needed short posts with links. The client wanted to reduce manual work while keeping editors in charge of selection and approval.',
    solution: [
      'I wrote the specification and brought website and RSS monitoring, a curated feed, an article editor, scheduling and reports into one workspace.',
      'I built two workflows. Editors can use AI to rewrite a news item or draft a feature based on a topic, facts, links and optional web research.',
      'I connected the newsroom’s internal documents so the drafting service can look up relevant passages by keyword and meaning.',
      'I added image generation and channel-specific rules. For example, Telegram gets a short teaser with emoji, while OpenCart gets an article with a page title and meta description.',
      'I added scheduled publishing, error logs and reports on views and clicks. I delivered the platform for use on the client’s private infrastructure.',
    ],
    results: [
      { label: 'Time saved on manual work', value: 'Up to 90%' },
      { label: 'Publishing time', value: '< 60 sec' },
      { label: 'Automated tests', value: '60+' },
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
      'RSS feeds, a general HTML parser and site-specific parsers supply the news feed. The service checks canonical URLs before retrieving articles.',
      'Hybrid RAG combines PostgreSQL full-text search with pgvector similarity search. Row-level security separates each newsroom’s documents.',
      'The platform supports MTProto and the Bot API for Telegram, Playwright for Dzen and a CMS integration for OpenCart. Editors can change generation rules per channel.',
      'The publish_jobs queue tracks each destination separately. The publish_job_events table records delivery attempts.',
      'I wrote over 50 database migrations and over 60 automated tests.',
    ],
  },
  {
    id: 'medbot',
    shortTitle: 'Clinic bot',
    title: 'Clinic appointments in Telegram',
    description: 'Patients can ask about prices or request a home visit after the front desk closes.',
    category: 'Healthcare',
    roleSummary: 'Patients often sent voice notes. I added speech recognition and connected the bot to the clinic’s price list and home visit coverage map. Staff can review requests in a dashboard.',
    accentColor: 'from-cyan-400 to-sky-500',
    accentHex: '#22d3ee',
    heroMetric: {
      value: 'Up to 85%',
      label: 'of initial questions handled by the bot',
      beforeShort: 'Patients waited overnight',
      afterShort: 'Booking around the clock',
      deltaBadge: 'Night bookings +40%',
    },
    impactComparison: {
      headline: 'How voice notes work',
      summary: 'The bot transcribes a message and checks whether the address is within the clinic’s service area.',
      comparison: {
        title: 'Booking an appointment at night',
        beforeTitle: 'waiting until morning',
        beforeText: 'Patients who wrote at night had to wait until the front desk opened.',
        afterTitle: 'round-the-clock booking',
        afterText: 'The bot transcribes voice notes, checks prices and sends the request to clinic staff.',
        result: 'Night bookings rose',
        resultText: 'by 40%.',
      },
      pipelineSteps: [
        {
          id: 'intake',
          stage: '01',
          title: 'Message',
          detail: 'Patients send text or voice notes.',
          tag: 'Telegram · Voice',
        },
        {
          id: 'n8n',
          stage: '02',
          title: 'Clinic records',
          detail: 'The bot checks prices and coverage.',
          tag: 'n8n · 75+ nodes',
        },
        {
          id: 'db',
          stage: '03',
          title: 'Storage',
          detail: 'The request goes into PostgreSQL.',
          tag: 'PostgreSQL',
        },
        {
          id: 'handoff',
          stage: '04',
          title: 'Staff dashboard',
          detail: 'Staff can review patient details and the request.',
          tag: 'Admin panel',
        },
      ],
    },
    problem: 'Staff spent hours answering the same questions about prices and home visits. Messages piled up during busy hours.',
    solution: [
      'I built a workflow in n8n for text and voice messages.',
      'I connected the price list and service areas.',
      'I built a dashboard for staff to review requests.',
    ],
    results: [
      { label: 'Questions handled by the bot', value: 'Up to 85%' },
      { label: 'Night bookings', value: '+40%' },
      { label: 'Availability', value: '24/7' },
    ],
    technologies: ['n8n', 'Node.js', 'PostgreSQL', 'Telegram Bot API', 'LLM API', 'Whisper', 'Tailwind CSS'],
    architectureOptions: [
      'Telegram sends messages via webhook. Audio is transcribed first.',
      'The n8n workflow has over 75 nodes with separate branches for prices, addresses and booking.',
      'PostgreSQL stores requests. The workflow retries temporary failures.',
    ],
  },
  {
    id: 'sales-agent',
    shortTitle: 'Proposal assistant',
    title: 'Finding projects and drafting proposals',
    description: 'The assistant matches project briefs to examples of my work and drafts a reply.',
    category: 'Freelance work',
    roleSummary: 'I used to spend up to six hours a day searching for work and writing proposals. My assistant finds relevant examples from my portfolio and sends me a draft in Telegram for approval.',
    accentColor: 'from-violet-400 to-fuchsia-400',
    accentHex: '#a78bfa',
    heroMetric: {
      value: '≈ 1.5 min',
      label: 'per proposal',
      beforeShort: '15 minutes per proposal',
      afterShort: '90 seconds including review',
      deltaBadge: 'Save up to 6 h/day',
    },
    impactComparison: {
      headline: 'Checking a proposal',
      summary: 'A separate check sends drafts back for revision if they miss a requirement.',
      comparison: {
        title: 'How I prepare a proposal',
        beforeTitle: 'manual search',
        beforeText: 'I read each brief, found relevant work and wrote a reply. This took about 15 minutes.',
        afterTitle: 'a draft in Telegram',
        afterText: 'The assistant selects examples and checks the draft against the brief. I decide whether to send it.',
        result: 'About 90 seconds',
        resultText: 'to prepare a proposal.',
      },
      pipelineSteps: [
        {
          id: 'scout',
          stage: '01',
          title: 'Search',
          detail: 'The assistant selects suitable listings.',
          tag: 'Playwright · Filter',
        },
        {
          id: 'writer',
          stage: '02',
          title: 'Draft',
          detail: 'It finds similar work and drafts a proposal.',
          tag: 'pgvector RAG',
        },
        {
          id: 'critic',
          stage: '03',
          title: 'Review',
          detail: 'A separate step checks the draft against the brief and requests revisions if needed.',
          tag: 'LangGraph',
        },
        {
          id: 'telegram',
          stage: '04',
          title: 'Approval',
          detail: 'I decide whether to send the proposal in Telegram.',
          tag: 'Telegram · Langfuse',
        },
      ],
    },
    problem: 'I wanted to spend less time reading listings and finding examples while keeping the final decision about each proposal.',
    solution: [
      'I split search, drafting and review into separate steps.',
      'In the next version I added search across successful proposals.',
      'I set up a Telegram bot so I could approve the final draft.',
    ],
    results: [
      { label: 'Proposals leading to a conversation', value: '30%' },
      { label: 'Daily time saved', value: 'Up to 6 h' },
      { label: 'Drafting', value: '≈ 1.5 min' },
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
      'LangGraph allows up to three rounds of revision.',
      'I use pgvector to find examples and Pydantic AI to validate structured data.',
      'Langfuse records each step and its cost.',
    ],
  },
  {
    id: 'saas-hub',
    shortTitle: 'Central Automation Hub',
    title: 'A shared platform for multiple websites',
    description: 'Each client has a separate assistant, set of documents and conversation history.',
    category: 'SaaS',
    roleSummary: 'I built a platform where each site has its own domain and knowledge base. Teams share the software but only see their own documents and inquiries.',
    accentColor: 'from-emerald-400 to-teal-300',
    accentHex: '#34d399',
    heroMetric: {
      value: '10×',
      label: 'faster site launches',
      beforeShort: 'One server per website',
      afterShort: 'One platform for all sites',
      deltaBadge: 'Shared code',
    },
    impactComparison: {
      headline: 'How sites stay separate',
      summary: 'The domain determines which documents the assistant can search and who receives the conversation.',
      comparison: {
        title: 'Launching a website',
        beforeTitle: 'separate installations',
        beforeText: 'Each site needed its own copy of the code, server and database.',
        afterTitle: 'one platform',
        afterText: 'A domain connects each site to shared code. Each team retains its own documents and inquiries.',
        result: 'Sites launched',
        resultText: '10 times faster.',
      },
      pipelineSteps: [
        {
          id: 'routing',
          stage: '01',
          title: 'Site selection',
          detail: 'The domain determines site settings.',
          tag: 'Domain routing',
        },
        {
          id: 'isolation',
          stage: '02',
          title: 'Access',
          detail: 'Queries are restricted to the current client.',
          tag: 'PostgreSQL · SaaS',
        },
        {
          id: 'rag',
          stage: '03',
          title: 'Search',
          detail: 'The assistant searches the site’s documents.',
          tag: 'Isolated RAG',
        },
        {
          id: 'crm',
          stage: '04',
          title: 'Staff support',
          detail: 'The conversation goes to the CRM.',
          tag: 'CRM routing',
        },
      ],
    },
    problem: 'Each new site used to require a copy of the code, a server and a database. Updates had to be repeated across sites.',
    solution: [
      'I moved shared features into Central Automation Hub.',
      'I mapped domains to projects and restricted access by client.',
      'I added a way to pass a conversation to a staff member.',
    ],
    results: [
      { label: 'Site launch', value: '10× faster' },
      { label: 'Codebase', value: 'Shared' },
      { label: 'Data access', value: 'Per client' },
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Drizzle / Prisma', 'Docker', 'Reverse Proxy'],
    architectureOptions: [
      'A reverse proxy routes requests to the app, which identifies the project by domain.',
      'PostgreSQL keeps client data separate. Drizzle migrations update the schema.',
      'Search is limited to the current site. The CRM receives the chat history.',
    ],
  },
  {
    id: 'urfirma-ai',
    shortTitle: 'Law firm chat',
    title: 'Client inquiries for a law firm',
    description: 'Visitors can describe their situation without repeating it on a separate form.',
    category: 'Legal services',
    roleSummary: 'I connected the website chat to the firm’s CRM. The assistant collects contact details as visitors describe their situation. The lawyer gets a summary and a number to call.',
    accentColor: 'from-amber-400 to-yellow-300',
    accentHex: '#fbbf24',
    heroMetric: {
      value: '≈ 2 sec',
      label: 'to transfer a completed inquiry',
      beforeShort: 'Staff copied chat details',
      afterShort: 'The CRM gets a complete record',
      deltaBadge: '24/7 chat',
    },
    impactComparison: {
      headline: 'What reaches the lawyer?',
      summary: 'The CRM receives contact details and a summary. Transferring the completed record takes about two seconds.',
      comparison: {
        title: 'How an inquiry reaches a lawyer',
        beforeTitle: 'manual entry',
        beforeText: 'Lawyers searched conversations for contact details and copied them into the CRM.',
        afterTitle: 'a complete record',
        afterText: 'The assistant clarifies the issue and sends a summary and contact details to the lawyer.',
        result: 'About two seconds',
        resultText: 'to send the completed inquiry to the CRM.',
      },
      pipelineSteps: [
        {
          id: 'chat',
          stage: '01',
          title: 'Question',
          detail: 'The chat remembers earlier messages.',
          tag: 'Vercel AI SDK',
        },
        {
          id: 'legal-rag',
          stage: '02',
          title: 'Document search',
          detail: 'The assistant looks up relevant material.',
          tag: 'RAG · PostgreSQL',
        },
        {
          id: 'extract',
          stage: '03',
          title: 'Contact details',
          detail: 'The app collects contact details and a summary.',
          tag: 'Data extraction',
        },
        {
          id: 'webhook',
          stage: '04',
          title: 'CRM transfer',
          detail: 'The record appears in the CRM and dashboard.',
          tag: 'Webhooks · CRM',
        },
      ],
    },
    problem: 'The firm lost track of inquiries across chat, forms and messaging apps. Lawyers had to search conversations for phone numbers.',
    solution: [
      'I connected the chat to the firm’s documents.',
      'I added a way to collect contact details and summarize the issue.',
      'I built a dashboard and connected it to the CRM.',
    ],
    results: [
      { label: 'Availability', value: '24/7' },
      { label: 'CRM transfer', value: '≈ 2 sec' },
      { label: 'Dashboard', value: 'Shared' },
    ],
    technologies: ['Next.js', 'React', 'Vercel AI SDK', 'RAG', 'PostgreSQL', 'Supabase', 'Webhooks / CRM'],
    architectureOptions: [
      'The Vercel AI SDK chat retains conversation history.',
      'The assistant searches the firm’s knowledge base before replying.',
      'A webhook sends the completed record to the CRM.',
    ],
  },
  {
    id: 'drevo',
    shortTitle: 'Family tree',
    title: 'An interactive family tree',
    description: 'You can explore one branch of the family or trace a connection across generations.',
    category: 'Data visualization',
    comparisonType: 'architecture',
    roleSummary: 'I built a family archive where you can select two people and trace the relatives connecting them. Each person has a profile.',
    accentColor: 'from-teal-400 to-emerald-500',
    accentHex: '#2dd4bf',
    heroMetric: {
      value: '1,000+',
      label: 'people on one diagram',
      beforeShort: 'Manual spreadsheet search',
      afterShort: 'Connections shown on the tree',
      deltaBadge: 'Kinship search',
    },
    impactComparison: {
      headline: 'Finding relatives',
      summary: 'The app finds the shortest path between two people and explains the relationship in words.',
      comparison: {
        title: 'Tracing a family connection',
        beforeTitle: 'spreadsheets',
        beforeText: 'Finding a link between two people meant tracing several generations by hand.',
        afterTitle: 'an interactive tree',
        afterText: 'Select two people to see the path between them and read how they are related.',
        result: 'Over 1,000 people',
        resultText: 'fit on a single diagram.',
      },
      pipelineSteps: [
        {
          id: 'data-hooks',
          stage: '01',
          title: 'Load records',
          detail: 'The app loads people and relationships.',
          tag: 'Supabase · Data',
        },
        {
          id: 'bfs-dfs',
          stage: '02',
          title: 'Find connections',
          detail: 'The algorithm finds the shortest path.',
          tag: 'BFS / DFS',
        },
        {
          id: 'layout',
          stage: '03',
          title: 'Arrange branches',
          detail: 'The app groups relatives by generation.',
          tag: 'Layout Engine',
        },
        {
          id: 'canvas',
          stage: '04',
          title: 'Explore',
          detail: 'Open a profile or trace a connection.',
          tag: 'ReactFlow · 1000+',
        },
      ],
    },
    problem: 'Finding a name in a spreadsheet was easy. Tracing a connection between distant relatives became harder as the archive grew.',
    solution: [
      'I arranged generations on a single canvas and added individual profiles.',
      'I added a search that explains how two people are related.',
    ],
    results: [
      { label: 'People on the tree', value: '1,000+' },
      { label: 'Kinship search', value: 'Graph' },
      { label: 'Profiles', value: 'Individual' },
    ],
    technologies: ['Next.js', 'TypeScript', 'ReactFlow', 'Supabase', 'PostgreSQL'],
    architectureOptions: [
      'Supabase stores people and relationships.',
      'I separated graph traversal from the interface and used BFS for shortest paths.',
      'React Flow displays the tree after the app calculates branch positions.',
    ],
  },
]

export const CASES_DATA_BY_LOCALE: Record<Locale, CaseStudy[]> = {
  ru: CASES_DATA,
  en: CASES_DATA_EN,
}

export function caseEvidence(c: CaseStudy, locale: Locale) {
  const ru = locale === 'ru'
  const status = c.id === 'ainews'
    ? (ru ? 'Передан заказчику в закрытый контур. Демо по договорённости.' : 'Delivered to a private client environment. Demo by arrangement.')
    : (ru ? 'Демо по договорённости. Текущая эксплуатация не подтверждена.' : 'Demo by arrangement. Current production use is unverified.')
  return {
    status, contribution: c.roleSummary, results: c.results,
    source: ru ? 'Показатели из описания автора. Период, база сравнения, условия и методика замеров не опубликованы. Используйте цифры как иллюстрацию, а не прогноз.'
      : 'Author-reported figures. Period, baseline, environment and measurement method are unpublished. Figures are illustrative, not forecasts.'
  }
}
