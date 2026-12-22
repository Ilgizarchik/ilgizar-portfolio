import {
  buildPortfolioShareUrl,
  CONTACT_EMAIL,
  MAX_URL,
  ROLE_HH_URLS,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  type Locale,
  type RoleType,
} from '@/lib/site'

export type { RoleType } from '@/lib/site'

export interface ExperienceItem {
  year: string
  period: string
  duration: string
  role: string
  org: string
  summary: string
  highlights: readonly string[]
}

export interface ProcessStepItem {
  step: string
  title: string
  text: string
  iconKey: 'message' | 'code' | 'layers' | 'play' | 'handshake'
}

export interface RoleCopy {
  tabLabel: string
  title: string
  description: string
  aiToolkit?: {
    label: string
    items: readonly string[]
  }
  badge: string
  photoBadge: string
  accentHex: string
  accentPill: string
  hhResumeUrl: string
  hhButtonAria: string
  casesOrder: string[]
  briefSummary: string
  briefBullets: readonly string[]
  briefStack: string
}

export interface PortfolioCopy {
  documentTitle: string
  brandName: string
  header: {
    openToOffers: string
    resumePdfLabel: string
    resumePdfAria: string
    telegramLabel: string
    maxLabel: string
    localeSwitchAria: string
  }
  toc: {
    navAria: string
    title: string
    formatLabel: string
    formatLocation: string
    formatEmployment: string
    sections: readonly { id: string; code: string; label: string }[]
  }
  hero: {
    locationBadge: string
    name: string
    subtitle: string
    roleSwitchPrompt: string
    roleTablistAria: string
    photoAlt: string
    hhButton: string
    pdfButton: string
    copyBriefButton: string
    copyBriefCopied: string
    copyBriefFailed: string
    casesButton: string
    telemetry: readonly {
      value: string
      label: string
    }[]
  }
  roles: Record<RoleType, RoleCopy>
  casesSection: {
    eyebrow: string
    heading: string
    description: string
    showRoleFocus: string
    showAll: string
    demoDisclaimer: string
  }
  experienceSection: {
    eyebrow: string
    heading: string
    description: string
    educationLabel: string
    educationText: string
    englishLabel: string
    englishText: string
    items: readonly ExperienceItem[]
  }
  teamValueSection: {
    eyebrow: string
    heading: string
    description: string
  }
  processSection: {
    eyebrow: string
    heading: string
    description: string
    steps: readonly ProcessStepItem[]
  }
  techStackSection: {
    eyebrow: string
    heading: string
    description: string
  }
  ctaSection: {
    badge: string
    heading: string
    description: string
    telegramCta: string
    maxCta: string
  }
  footer: {
    brandLine: string
    policyButton: string
    cookieButton: string
    cookieSettingsButton: string
  }
}

export const UI_COPY: Record<Locale, PortfolioCopy> = {
  ru: {
    documentTitle:
      'Илгизар Мухамадиев | AI-интегратор и разработчик',
    brandName: 'Илгизар Мухамадиев',
    header: {
      openToOffers: 'Открыт к предложениям',
      resumePdfLabel: 'Резюме PDF',
      resumePdfAria: 'Скачать резюме PDF',
      telegramLabel: 'Telegram',
      maxLabel: 'MAX',
      localeSwitchAria: 'Переключение языка интерфейса',
    },
    toc: {
      navAria: 'Содержание страницы',
      title: 'Навигация',
      formatLabel: 'Формат',
      formatLocation: 'Удалённо (МСК) · Наб. Челны',
      formatEmployment: 'Полная занятость · ГПХ',
      sections: [
        { id: 'hero-intro', code: '01', label: 'Обо мне' },
        { id: 'strengths', code: '02', label: 'Навыки' },
        { id: 'cases', code: '03', label: 'Проекты' },
        { id: 'experience', code: '04', label: 'Опыт работы' },
        { id: 'comparison', code: '05', label: 'Работа в команде' },
        { id: 'process', code: '06', label: 'Как я работаю' },
        { id: 'tech-stack', code: '07', label: 'Технологии' },
      ],
    },
    hero: {
      locationBadge: 'Набережные Челны · Удалённо (МСК) · Штат или ГПХ',
      name: 'Илгизар Мухамадиев',
      subtitle: 'Автоматизация и разработка веб-сервисов с ИИ',
      roleSwitchPrompt: 'Выберите направление, чтобы увидеть подходящие проекты и резюме.',
      roleTablistAria: 'Целевые роли кандидата',
      photoAlt:
        'Илгизар Мухамадиев',
      hhButton: 'Резюме на HH.ru',
      pdfButton: 'Скачать PDF',
      copyBriefButton: 'Скопировать для HR',
      copyBriefCopied: 'Скопировано',
      copyBriefFailed: 'Ошибка копирования',
      casesButton: 'Смотреть проекты',
      telemetry: [
        { value: '< 1 мин', label: 'на отправку согласованного материала на 10+ площадок' },
        { value: 'до 85%', label: 'вопросов пациентов бот решал сам' },
        { value: '≈ 2 с', label: 'на передачу заявки из чата в CRM' },
      ],
    },
    roles: {
      'ai-automation': {
        tabLabel: 'AI-интегратор',
        title: 'Внедрение ИИ и автоматизация бизнес-процессов',
        description:
          'Вместе с сотрудниками разбираю, где уходит время и что можно автоматизировать. Создаю внутренние сервисы и AI-ассистентов, связываю CRM с сайтами и мессенджерами. Веду задачу от первого интервью до запуска и проверки результата.',
        badge: 'Интеграции',
        photoBadge: 'CRM и автоматизация',
        accentHex: '#f59e0b',
        accentPill: 'bg-amber-400/15 border-amber-400/40 text-amber-300',
        hhResumeUrl: ROLE_HH_URLS['ai-automation'],
        hhButtonAria: 'Открыть резюме AI-интегратора на hh.ru',
        casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
        briefSummary:
          'Изучаю процессы, собираю и проверяю прототипы. Связываю CRM, мессенджеры и внутренние сервисы через API.',
        briefBullets: [
          'Для редакции автоматизировал сбор новостей с сайтов и из RSS. ИИ отбирает материалы, делает рерайт или готовит статью по нескольким источникам и адаптирует её для 10+ площадок.',
          'Бот для клиники обрабатывал до 85% первичных обращений без участия администратора.',
          'На сайте юридической компании связал чат с CRM. Передача готовой заявки занимала около двух секунд.',
        ],
        briefStack:
          'REST API, n8n, Telegram Bot API, PostgreSQL, pgvector, LangGraph',
      },
      'ai-builder': {
        tabLabel: 'AI-разработчик',
        title: 'Веб-сервисы и приложения с ИИ',
        description:
          'Создаю панели управления и SaaS-платформы. Встраиваю поиск по документам и ИИ-агентов. Сам проектирую базу данных и API, а код пишу с помощью ИИ. Перед запуском проверяю изменения и добавляю автотесты.',
        aiToolkit: {
          label: 'Инструменты',
          items: ['Antigravity', 'Codex', 'OpenAI Dots'],
        },
        badge: 'Веб-разработка',
        photoBadge: 'Веб-разработка',
        accentHex: '#22d3ee',
        accentPill: 'bg-cyan-400/15 border-cyan-400/40 text-cyan-300',
        hhResumeUrl: ROLE_HH_URLS['ai-builder'],
        hhButtonAria: 'Открыть резюме AI-разработчика на hh.ru',
        casesOrder: ['ainews', 'saas-hub', 'sales-agent', 'medbot', 'drevo'],
        briefSummary:
          'Разрабатываю веб-сервисы с помощью ИИ. Сам отвечаю за архитектуру, проверку кода и запуск.',
        briefBullets: [
          'Разработал AI News Control Center. Связал парсеры сайтов и RSS, поиск по документам редакции и генерацию статей с очередью публикаций и аналитикой. Ключевые сценарии проверяют 60+ автотестов.',
          'Собрал общую платформу для нескольких сайтов с отдельной базой знаний у каждого.',
          'В семейном архиве реализовал поиск родственных связей на схеме из тысячи человек.',
          'До этого руководил запуском трёх продуктов с общей аудиторией свыше 100 тысяч пользователей.',
        ],
        briefStack:
          'Next.js, TypeScript, Python, PostgreSQL, Supabase, Docker',
      },
    },
    casesSection: {
      eyebrow: '03 · Проекты',
      heading: 'Что я разработал',
      description:
        'Откройте проект, чтобы посмотреть схему работы, технические решения и результаты.',
      showRoleFocus: 'По направлению (5)',
      showAll: 'Все проекты (6)',
      demoDisclaimer:
        'На встрече могу разобрать код и показать, как устроена база данных. Если хотите увидеть демо, напишите заранее, какой проект вам интересен.',
    },
    experienceSection: {
      eyebrow: '04 · Карьера',
      heading: 'Опыт работы',
      description:
        'Начинал с продаж корпоративного ПО. Потом руководил командой разработки и автоматизировал работу своего отдела. С октября 2025 года занимаюсь ИИ и интеграциями.',
      educationLabel: 'Образование:',
      educationText:
        'среднее профессиональное, КГАМТ, 2013. Специальность «Программное обеспечение вычислительной техники и автоматизированных систем».',
      englishLabel: 'Английский:',
      englishText: 'A1. Читаю техническую документацию с помощью ИИ.',
      items: [
        {
          year: '2025',
          period: 'С октября 2025',
          duration: 'Сейчас',
          role: 'AI-интегратор и разработчик',
          org: 'Коммерческие AI-проекты и автоматизация (ГПХ / NDA)',
          summary:
            'Разработал и передал заказчику AI News Control Center для работы в закрытом контуре. Составил ТЗ, настроил парсинг сайтов и RSS, отбор новостей и поиск по базе знаний. В одной панели редактор делает рерайт, готовит обзор по нескольким источникам, проверяет иллюстрации и версии для соцсетей, планирует выпуск и сравнивает просмотры и переходы.',
          highlights: ['10+ площадок', '50+ миграций БД', '60+ автотестов'],
        },
        {
          year: '2022',
          period: 'Янв 2022 - Окт 2025',
          duration: '3 года 10 мес.',
          role: 'Руководитель группы и проектный аналитик',
          org: 'Digital и аналитические веб-проекты',
          summary:
            'В моей команде было до шести человек. Чтобы не сводить отчёты вручную, настроил сбор показателей в таблицах. Для заявок и уведомлений использовал ботов в Telegram и VK.',
          highlights: ['Учёт заявок', 'Отчётность', 'Telegram и VK'],
        },
        {
          year: '2019',
          period: 'Авг 2019 - Янв 2022',
          duration: '2 года 6 мес.',
          role: 'Руководитель IT-проекта',
          org: 'WWMobile Agency (B2C digital-продукты)',
          summary:
            'Вместе с командой запустил три продукта. Ставил задачи разработчикам и дизайнерам, принимал релизы и следил за тем, как менялись аудитория и число оплат.',
          highlights: ['3 продукта', '100 000+ пользователей', '10 000+ платящих'],
        },
        {
          year: '2017',
          period: 'Янв 2017 - Янв 2019',
          duration: '2 года 1 мес.',
          role: 'Менеджер по продажам IT-сервисов для бизнеса',
          org: 'СКБ Контур',
          summary:
            'Продавал сервисы для бухгалтерии, электронного документооборота и защиты информации. Проводил демонстрации для бухгалтеров, юристов и руководителей компаний.',
          highlights: ['B2B-продажи', 'Переговоры', 'Демонстрации ПО'],
        },
      ],
    },
    teamValueSection: {
      eyebrow: '05 · Работа в команде',
      heading: 'Какие задачи могу взять на себя',
      description:
        'Могу подключиться на этапе идеи или доработать существующий сервис. С командой договариваемся, за какую часть работы я отвечаю.',
    },
    processSection: {
      eyebrow: '06 · Как я работаю',
      heading: 'От первого разговора до запуска',
      description:
        'Покажу на примере чата для юридической компании. Посетитель описывает проблему, а юрист получает заявку в CRM.',
      steps: [
        {
          step: '01',
          title: 'Разбираюсь в задаче',
          text: 'Выясняю, что юристу нужно знать до первого звонка. Договариваемся, какие вопросы можно поручить ассистенту и когда к разговору должен подключиться человек.',
          iconKey: 'message',
        },
        {
          step: '02',
          title: 'Собираю прототип',
          text: 'Начинаю с одного диалога. Посетитель оставляет контакты и описывает ситуацию. Проверяю, что ассистент помнит предыдущие сообщения и не спрашивает одно и то же дважды.',
          iconKey: 'code',
        },
        {
          step: '03',
          title: 'Подключаю CRM',
          text: 'Сопоставляю данные из чата с полями карточки. Если телефон уже есть в переписке, посетителю не приходится вводить его в отдельной форме.',
          iconKey: 'layers',
        },
        {
          step: '04',
          title: 'Проверяю сложные случаи',
          text: 'Например, посетитель сначала оставил один номер, а потом исправил его. Проверяю, какой из них попадёт в CRM, и добавляю этот случай в тесты.',
          iconKey: 'play',
        },
        {
          step: '05',
          title: 'Запускаю сервис',
          text: 'Разворачиваю приложение на сервере и настраиваю журнал ошибок. По нему можно выяснить, на каком этапе остановилась передача заявки.',
          iconKey: 'handshake',
        },
      ],
    },
    techStackSection: {
      eyebrow: '07 · Технологии',
      heading: 'С чем я работаю',
      description:
        'Выберите инструмент, чтобы посмотреть, в каких проектах я его использовал.',
    },
    ctaSection: {
      badge: 'Открыт к предложениям',
      heading: 'Обсудим вакансию или проект?',
      description:
        'Пришлите ссылку на вакансию или коротко опишите задачу. К встрече подберу похожий проект и при необходимости подготовлю демо.',
      telegramCta: 'Написать в Telegram',
      maxCta: 'Написать в MAX',
    },
    footer: {
      brandLine: 'Мухамадиев Илгизар Булатович · ilgizar.ru',
      policyButton: 'Конфиденциальность (152-ФЗ)',
      cookieButton: 'Cookie',
      cookieSettingsButton: 'Настройки cookie',
    },
  },
  en: {
    documentTitle: 'Ilgizar Mukhamadiev | AI integrator and web developer',
    brandName: 'Ilgizar Mukhamadiev',
    header: {
      openToOffers: 'Open to offers',
      resumePdfLabel: 'Resume PDF',
      resumePdfAria: 'Download resume as PDF',
      telegramLabel: 'Telegram',
      maxLabel: 'MAX',
      localeSwitchAria: 'Switch interface language',
    },
    toc: {
      navAria: 'Page navigation',
      title: 'Navigation',
      formatLabel: 'Work Mode',
      formatLocation: 'Remote (UTC+3) · Nab. Chelny',
      formatEmployment: 'Full-time · Contract (B2B)',
      sections: [
        { id: 'hero-intro', code: '01', label: 'About me' },
        { id: 'strengths', code: '02', label: 'Skills' },
        { id: 'cases', code: '03', label: 'Projects' },
        { id: 'experience', code: '04', label: 'Experience' },
        { id: 'comparison', code: '05', label: 'Teamwork' },
        { id: 'process', code: '06', label: 'How I work' },
        { id: 'tech-stack', code: '07', label: 'Tech Stack' },
      ],
    },
    hero: {
      locationBadge: 'Remote (UTC+3 / Moscow) · Naberezhnye Chelny · Full-time / Contract',
      name: 'Ilgizar Mukhamadiev',
      subtitle: 'AI integration, automation and web development',
      roleSwitchPrompt: 'Choose a role to see the relevant projects and resume.',
      roleTablistAria: 'Target candidate roles',
      photoAlt:
        'Ilgizar Mukhamadiev',
      hhButton: 'HH.ru Resume',
      pdfButton: 'Download PDF',
      copyBriefButton: 'Copy HR Brief',
      copyBriefCopied: 'Copied',
      copyBriefFailed: 'Copy Failed',
      casesButton: 'View projects',
      telemetry: [
        { value: '< 1 min', label: 'to distribute an approved story to 10+ channels' },
        { value: 'Up to 85%', label: 'of patient questions answered by the bot' },
        { value: '≈ 2 sec', label: 'to send a lead from chat to the CRM' },
      ],
    },
    roles: {
      'ai-automation': {
        tabLabel: 'AI integrator',
        title: 'AI integration and workflow automation',
        description:
          'I work with staff to identify time-consuming tasks and decide what to automate. I build internal tools and AI assistants, connect CRMs to websites and messaging apps, and check results after launch.',
        badge: 'AI Integration & Automation',
        photoBadge: 'AI Integrations · B2B',
        accentHex: '#f59e0b',
        accentPill: 'bg-amber-400/15 border-amber-400/40 text-amber-300',
        hhResumeUrl: ROLE_HH_URLS['ai-automation'],
        hhButtonAria: 'View my AI integration resume on hh.ru',
        casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
        briefSummary:
          'I map workflows, build and test prototypes, and connect CRMs, messaging apps and internal tools via APIs.',
        briefBullets: [
          'I automated website and RSS monitoring for a newsroom. AI selects stories, rewrites news or drafts features from multiple sources and adapts them for 10+ channels.',
          'A clinic bot handled up to 85% of initial inquiries without staff help.',
          'Connected a law firm’s chat to its CRM. Transferring a completed inquiry took about two seconds.',
        ],
        briefStack:
          'REST API, n8n, Telegram Bot API, PostgreSQL, pgvector, LangGraph',
      },
      'ai-builder': {
        tabLabel: 'AI developer',
        title: 'Web apps and AI tools',
        description:
          'I build dashboards and SaaS platforms with document search and AI agents. I design the database and APIs myself and use AI to help write code. Before launch, I review changes and add automated tests.',
        aiToolkit: {
          label: 'Tools',
          items: ['Antigravity', 'Codex', 'OpenAI Dots'],
        },
        badge: 'Web development',
        photoBadge: 'Web development',
        accentHex: '#22d3ee',
        accentPill: 'bg-cyan-400/15 border-cyan-400/40 text-cyan-300',
        hhResumeUrl: ROLE_HH_URLS['ai-builder'],
        hhButtonAria: 'View my developer resume on hh.ru',
        casesOrder: ['ainews', 'saas-hub', 'sales-agent', 'medbot', 'drevo'],
        briefSummary:
          'I use AI to help write code. I design the data model, review changes and deploy the service.',
        briefBullets: [
          'I built AI News Control Center, connecting web and RSS parsers, document retrieval and article generation to a publishing queue and analytics. Over 60 automated tests cover key workflows.',
          'Built a shared platform for websites with separate knowledge bases.',
          'Implemented relationship search in a family tree with over 1,000 people.',
          'Previously led the launch of three products with over 100,000 users in total.',
        ],
        briefStack:
          'Next.js, TypeScript, Python, PostgreSQL, Supabase, Docker',
      },
    },
    casesSection: {
      eyebrow: '03 · Projects',
      heading: 'Selected work',
      description:
        'Open a project to see how it works, what I built and what changed.',
      showRoleFocus: 'Selected projects (5)',
      showAll: 'All projects (6)',
      demoDisclaimer:
        'I can walk you through the code and database design on a call. Let me know in advance if you would like a demo.',
    },
    experienceSection: {
      eyebrow: '04 · Career',
      heading: 'Work experience',
      description:
        'I started in software sales, then led a development team and automated reporting for my group. I moved into AI integration in October 2025.',
      educationLabel: 'Education:',
      educationText:
        'Vocational diploma in computer software and automated systems, KGAMT, 2013.',
      englishLabel: 'English:',
      englishText: 'A1. I use AI to read technical documentation.',
      items: [
        {
          year: '2025',
          period: 'Oct 2025 - Present',
          duration: 'Current',
          role: 'AI integrator and developer',
          org: 'Commercial AI projects and automation (contract work)',
          summary:
            'I wrote the specification and delivered AI News Control Center for use on the client’s private infrastructure. I connected website and RSS monitoring, story selection and knowledge retrieval. Editors can rewrite stories, draft features from multiple sources, review images and social posts, schedule releases and compare views and clicks.',
          highlights: ['10+ destinations', '50+ migrations', '60+ automated tests'],
        },
        {
          year: '2022',
          period: 'Jan 2022 - Oct 2025',
          duration: '3 yrs 10 mos',
          role: 'Operations Lead / Project Analyst',
          org: 'Digital & Analytical Web Projects',
          summary:
            'I led a group of up to six people. I automated reporting in spreadsheets and used Telegram and VK bots to handle requests and notifications.',
          highlights: ['Team up to 6', 'SOPs & KPI tracking', 'Reporting automation'],
        },
        {
          year: '2019',
          period: 'Aug 2019 - Jan 2022',
          duration: '2 yrs 6 mos',
          role: 'IT Project Manager',
          org: 'WWMobile Agency (B2C Digital Products)',
          summary:
            'My team launched three products. I wrote specifications for developers and designers, reviewed releases and tracked product usage.',
          highlights: ['3 products', '100,000+ users', '10,000+ paying users'],
        },
        {
          year: '2017',
          period: 'Jan 2017 - Jan 2019',
          duration: '2 yrs 1 mo',
          role: 'B2B IT Services Account Executive',
          org: 'SKB Kontur',
          summary:
            'I sold accounting, electronic document management and security software. I ran demos for accountants, lawyers and company directors.',
          highlights: ['B2B discovery & demos', 'Enterprise SaaS & EDI', '+30-40% quota attainment'],
        },
      ],
    },
    teamValueSection: {
      eyebrow: '05 · Teamwork',
      heading: 'Where I can help',
      description:
        'I can start with an idea or work on an existing service. Here are a few examples.',
    },
    processSection: {
      eyebrow: '06 · How I work',
      heading: 'From a conversation to a working service',
      description:
        'Take a law firm’s chat as an example. A visitor explains the issue and a lawyer receives the inquiry in the CRM.',
      steps: [
        {
          step: '01',
          title: 'Understand the request',
          text: 'I ask what the lawyer needs before calling back and when the assistant should bring a person into the conversation.',
          iconKey: 'message',
        },
        {
          step: '02',
          title: 'Build a prototype',
          text: 'I start with one conversation and check that the assistant remembers what the visitor has already said.',
          iconKey: 'code',
        },
        {
          step: '03',
          title: 'Connect the CRM',
          text: 'I map details from the chat to the fields in the CRM so visitors only have to share their contact information once.',
          iconKey: 'layers',
        },
        {
          step: '04',
          title: 'Test edge cases',
          text: 'I check what happens if a visitor corrects a phone number or asks about something missing from the knowledge base.',
          iconKey: 'play',
        },
        {
          step: '05',
          title: 'Launch the service',
          text: 'I deploy the app and set up error logs to trace any inquiry that fails to reach the CRM.',
          iconKey: 'handshake',
        },
      ],
    },
    techStackSection: {
      eyebrow: '07 · Technology',
      heading: 'Tools I use',
      description:
        'Select a tool to see where I used it.',
    },
    ctaSection: {
      badge: 'Available for a call',
      heading: 'Have a vacancy or project in mind?',
      description:
        'Send me a job description or a short outline. I can prepare a demo before we talk.',
      telegramCta: 'Message on Telegram',
      maxCta: 'Message on MAX',
    },
    footer: {
      brandLine: 'Ilgizar Mukhamadiev · ilgizar.ru',
      policyButton: 'Privacy Policy (152-FZ)',
      cookieButton: 'Cookie Policy',
      cookieSettingsButton: 'Cookie Settings',
    },
  },
}

export function buildHrBrief(locale: Locale, role: RoleType): string {
  const roleCopy = UI_COPY[locale].roles[role]
  const shareUrl = buildPortfolioShareUrl(locale, role)

  if (locale === 'en') {
    return [
      'Ilgizar Mukhamadiev',
      `Role: ${roleCopy.tabLabel}`,
      'Format: Remote (UTC+3 / Moscow) or Naberezhnye Chelny, Full-time / B2B Contract',
      '',
      roleCopy.briefSummary,
      '',
      'Key highlights:',
      ...roleCopy.briefBullets.map((item) => `- ${item}`),
      '',
      `Stack: ${roleCopy.briefStack}`,
      'I can prepare a demo in advance.',
      '',
      `Portfolio: ${shareUrl}`,
      `HH.ru Resume: ${roleCopy.hhResumeUrl}`,
      `Contacts: Telegram ${TELEGRAM_HANDLE} (${TELEGRAM_URL}) | MAX (${MAX_URL}) | ${CONTACT_EMAIL}`,
    ].join('\n')
  }

  return [
    'Мухамадиев Илгизар Булатович',
    `Роль: ${roleCopy.tabLabel}`,
    'Формат: удалённо (РФ, МСК) или Набережные Челны, полная занятость / ГПХ',
    '',
    roleCopy.briefSummary,
    '',
    ...roleCopy.briefBullets.map((item) => `- ${item}`),
    '',
    `Стек: ${roleCopy.briefStack}`,
    'Могу подготовить демо к встрече.',
    '',
    `Портфолио: ${shareUrl}`,
    `Резюме на HH.ru: ${roleCopy.hhResumeUrl}`,
    `Контакты: Telegram ${TELEGRAM_HANDLE} (${TELEGRAM_URL}) | MAX (${MAX_URL}) | ${CONTACT_EMAIL}`,
  ].join('\n')
}
