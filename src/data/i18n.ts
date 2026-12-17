import type { Locale } from '@/lib/site'

export type RoleType = 'ai-automation' | 'business-analyst' | 'ai-pm'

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
  badge: string
  accentHex: string
  accentPill: string
  casesOrder: string[]
}

export interface PortfolioCopy {
  documentTitle: string
  brandName: string
  header: {
    openToOffers: string
    resumePdfLabel: string
    resumePdfAria: string
    telegramLabel: string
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
    photoBadge: string
    photoAlt: string
    hhButton: string
    pdfButton: string
    casesButton: string
    telemetry: readonly {
      value: string
      label: string
      hint: string
      accent: string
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
      'Мухамадиев Илгизар Булатович (Илгизар Мухамадиев) | Инженер AI-автоматизации, Системный аналитик, AI PM',
    brandName: 'Илгизар Мухамадиев',
    header: {
      openToOffers: 'Открыт к предложениям',
      resumePdfLabel: 'Резюме PDF',
      resumePdfAria: 'Скачать резюме PDF',
      telegramLabel: 'Telegram',
      localeSwitchAria: 'Переключение языка интерфейса',
    },
    toc: {
      navAria: 'Содержание страницы',
      title: 'Навигация',
      formatLabel: 'Формат',
      formatLocation: 'Удаленно (МСК) · Наб. Челны',
      formatEmployment: 'Полная занятость · ГПХ',
      sections: [
        { id: 'hero-intro', code: '01', label: 'Позиционирование' },
        { id: 'strengths', code: '02', label: 'Сильные стороны' },
        { id: 'cases', code: '03', label: 'Кейсы и эффект ИИ' },
        { id: 'experience', code: '04', label: 'Опыт и управление' },
        { id: 'comparison', code: '05', label: 'Ценность для команды' },
        { id: 'process', code: '06', label: 'Как я работаю' },
        { id: 'tech-stack', code: '07', label: 'Стек технологий' },
      ],
    },
    hero: {
      locationBadge: 'Удаленно (РФ, МСК) · Набережные Челны · Штат / ГПХ',
      name: 'Илгизар Мухамадиев',
      subtitle: 'AI-АВТОМАТИЗАЦИЯ И ИНТЕГРАЦИИ · СИСТЕМНЫЙ АНАЛИЗ · AI PM',
      roleSwitchPrompt: 'Выберите роль, чтобы перестроить акценты и кейсы:',
      roleTablistAria: 'Целевые роли кандидата',
      photoBadge: 'AI-интеграции · B2B',
      photoAlt:
        'Мухамадиев Илгизар Булатович (Илгизар Мухамадиев) — инженер AI-автоматизации и системный аналитик',
      hhButton: 'Посмотреть резюме на HH.ru',
      pdfButton: 'Скачать резюме (.pdf)',
      casesButton: 'Смотреть кейсы',
      telemetry: [
        {
          value: 'До 90%',
          label: 'экономия ручного времени',
          hint: 'коммерческая AI-платформа',
          accent: 'from-amber-400 to-orange-400',
        },
        {
          value: '6+ лет',
          label: 'управление командами',
          hint: 'до 10+ чел. в IT и операциях',
          accent: 'from-cyan-400 to-sky-400',
        },
        {
          value: '10+',
          label: 'API и CMS в контуре',
          hint: 'MTProto, VK, Дзен, OpenCart',
          accent: 'from-emerald-400 to-teal-300',
        },
        {
          value: '60+',
          label: 'автотестов и 50+ миграций',
          hint: 'контролируемые релизы',
          accent: 'from-violet-400 to-fuchsia-400',
        },
      ],
    },
    roles: {
      'ai-automation': {
        tabLabel: 'AI-автоматизация',
        title: 'Инженер AI-автоматизации и интеграций',
        description:
          'Проектирую и внедряю AI-платформы, мультиагентные сценарии, RAG-контуры, CRM-автоматизации и API-интеграции. Работаю в формате инженерной сборки с ИИ (AI-assisted): разбираю процесс, пишу ТЗ и схему БД, собираю сервис, покрываю критичные сценарии автотестами и довожу проект до стабильной работы.',
        badge: 'AI-интеграция и Автоматизация',
        accentHex: '#f59e0b',
        accentPill: 'bg-amber-400/15 border-amber-400/40 text-amber-300',
        casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
      },
      'business-analyst': {
        tabLabel: 'Системный аналитик',
        title: 'Системный / Бизнес-аналитик (AI и автоматизация)',
        description:
          'Перевожу запросы бизнеса в проверяемые спецификации, схемы процессов и контракты данных. Декомпозирую AI-сценарии, проектирую REST API и модели БД, продумываю обработку сбоев, передачу на оператора и провожу UAT-приемку.',
        badge: 'Системный и Бизнес-анализ',
        accentHex: '#22d3ee',
        accentPill: 'bg-cyan-400/15 border-cyan-400/40 text-cyan-300',
        casesOrder: ['ainews', 'saas-hub', 'urfirma-ai', 'medbot', 'drevo'],
      },
      'ai-pm': {
        tabLabel: 'AI PM / Внедрение',
        title: 'AI Project / Product Manager (внедрение ИИ)',
        description:
          'Веду внедрение AI-инструментов и автоматизаций от оценки эффекта (OPEX/ROI) и ТЗ до приемки в работу. За плечами 6+ лет управления IT- и операционными командами до 10+ человек, B2B-переговоры в СКБ Контур и сборка рабочих AI-пилотов.',
        badge: 'AI PM и Внедрение',
        accentHex: '#34d399',
        accentPill: 'bg-emerald-400/15 border-emerald-400/40 text-emerald-300',
        casesOrder: ['ainews', 'saas-hub', 'medbot', 'sales-agent', 'urfirma-ai'],
      },
    },
    casesSection: {
      eyebrow: '03 · Кейсы и эффект ИИ',
      heading: 'Проекты в фокусе',
      description:
        'Откройте любую карточку: внутри есть интерактивное сравнение «До и После внедрения ИИ», схема контура и ключевые инженерные решения.',
      showRoleFocus: 'Показать фокус под роль (5)',
      showAll: 'Показать все кейсы (6)',
      demoDisclaimer:
        'Исходный код, архитектурные схемы и дашборды сохранены. На собеседовании разберу структуру БД, очереди и код или подниму релевантный прототип на демо-стенде к созвону.',
    },
    experienceSection: {
      eyebrow: '04 · Карьера',
      heading: 'Опыт работы и управление командами',
      description:
        '6+ лет управления IT- и операционными командами, 2 года B2B-продаж и внедрений в СКБ Контур и коммерческая поставка AI-систем под ключ.',
      educationLabel: 'Образование:',
      educationText:
        'среднее специальное (СПО КГАМТ, 2013), специальность «Программное обеспечение вычислительной техники и автоматизированных систем».',
      englishLabel: 'Английский:',
      englishText: 'A1 (чтение техдокументации и работа с промптами через ИИ-инструменты).',
      items: [
        {
          year: '2025',
          period: 'Окт 2025 - н.в.',
          duration: 'Текущий фокус',
          role: 'AI-интегратор / Инженер AI-автоматизации',
          org: 'Коммерческие AI-проекты и автоматизация (ГПХ / NDA)',
          summary:
            'Разбираю бизнес-процессы, пишу ТЗ, проектирую архитектуру БД, RAG и мультиагентные сценарии. Собрал и поставил по ТЗ коммерческую AI-платформу (AI News Control Center) в формате инженерной сборки с ИИ (AI-assisted): Docker/VPS, 50+ SQL-миграций и 60+ автотестов.',
          highlights: ['Коммерческая поставка по ТЗ', 'Hybrid RAG + RLS/RBAC', '10+ интеграций API/CMS'],
        },
        {
          year: '2022',
          period: 'Янв 2022 - Окт 2025',
          duration: '3 года 10 мес.',
          role: 'Операционный руководитель / Проектный аналитик',
          org: 'Digital и аналитические веб-проекты',
          summary:
            'Управлял мини-офисом до 6 человек: выстроил регламенты, учет показателей, проверку гипотез и риск-менеджмент. Автоматизировал отчетность, обработку заявок и уведомления через таблицы, Telegram-ботов и Senler/VK.',
          highlights: ['Команда до 6 чел.', 'Регламенты и KPI', 'Автоматизация отчетности'],
        },
        {
          year: '2019',
          period: 'Авг 2019 - Янв 2022',
          duration: '2 года 6 мес.',
          role: 'Руководитель IT-проекта (Project Manager)',
          org: 'WWMobile Agency (B2C digital-продукты)',
          summary:
            'Координировал команды до 10+ человек (разработка, дизайн, SEO, контент, закупка трафика), писал ТЗ, принимал релизы и вел продуктовую аналитику. Запустил 3 digital-продукта и автоматизировал часть командной рутины.',
          highlights: ['Команда до 10+ чел.', '100 000+ пользователей', '+40% к эффективности команды'],
        },
        {
          year: '2017',
          period: 'Янв 2017 - Янв 2019',
          duration: '2 года 1 мес.',
          role: 'Менеджер по продажам B2B IT-сервисов',
          org: 'СКБ Контур',
          summary:
            'Продавал корпоративное ПО (бухгалтерия, ЭДО, информационная безопасность), проводил интервью и живые демо, защищал решения перед бухгалтерами, юристами, службами ИБ и руководителями.',
          highlights: ['B2B-переговоры и демо', 'Корпоративное ПО и ЭДО', '+30-40% к плану продаж'],
        },
      ],
    },
    teamValueSection: {
      eyebrow: '05 · Формат взаимодействия',
      heading: 'Ценность инженерной сборки с ИИ для команды',
      description:
        'Не противопоставляю себя классической разработке, а закрываю разрыв между бизнесом, аналитикой и AI-интеграциями. Беру на себя прототипы, связки API и проверку гипотез, оставляя команде чистую схему БД, миграции и тесты.',
    },
    processSection: {
      eyebrow: '06 · Методология',
      heading: 'Как я веду задачу от идеи до запуска',
      description:
        'Последовательный инженерный цикл: от формализации ТЗ и контрактов данных до автотестов и контролируемого релиза.',
      steps: [
        {
          step: '01',
          title: 'Разбор процесса и постановка ТЗ',
          text: 'Раскладываю задачу до конкретных сценариев и acceptance criteria. Фиксирую схемы процессов, контракты API, структуру БД и правила передачи на оператора.',
          iconKey: 'message',
        },
        {
          step: '02',
          title: 'Архитектура и сборка с ИИ',
          text: 'Собираю рабочую кодовую базу (Python, Next.js, TypeScript, SQL-миграции) в связке с ИИ-инструментами. Лично контролирую архитектуру, изоляцию данных (RLS/RBAC) и логику.',
          iconKey: 'code',
        },
        {
          step: '03',
          title: 'Интеграции API, вебхуки и очереди',
          text: 'Связываю интерфейсы, CRM, PostgreSQL/Supabase, Telegram и внешние сервисы через REST API, вебхуки, очереди задач с ретраями и сценарии n8n.',
          iconKey: 'layers',
        },
        {
          step: '04',
          title: 'Валидация LLM, автотесты и приемка',
          text: 'Проверяю галлюцинации и пограничные кейсы, настраиваю двухэтапную проверку (ИИ-критик), автотесты и UAT-приемку на реальных данных до запуска.',
          iconKey: 'play',
        },
        {
          step: '05',
          title: 'Поставка в контур и наблюдаемость',
          text: 'Упаковываю сервисы в Docker на VPS, подключаю журналы задач, логирование ошибок и телеметрию стоимости и качества ответов (Langfuse).',
          iconKey: 'handshake',
        },
      ],
    },
    techStackSection: {
      eyebrow: '07 · Технологии',
      heading: 'Рабочий стек технологий',
      description:
        'Честная матрица: базовые инженерные и аналитические компетенции плюс технологии для сборки сервисов с ИИ.',
    },
    ctaSection: {
      badge: 'Готов к созвону и разбору задач',
      heading: 'Обсудим ваши процессы и роль в команде',
      description:
        'Напишите в Telegram или на почту. Разберем архитектуру коммерческих кейсов, обсудим ваши сценарии, а при необходимости я подниму рабочее демо на стенде к созвону.',
      telegramCta: 'Написать в Telegram:',
    },
    footer: {
      brandLine: 'Мухамадиев Илгизар Булатович · ilgizar.ru',
      policyButton: 'Конфиденциальность (152-ФЗ)',
      cookieButton: 'Cookie',
      cookieSettingsButton: 'Настройки cookie',
    },
  },
  en: {
    documentTitle: 'Ilgizar Mukhamadiev | AI Automation, Systems Analysis & AI PM',
    brandName: 'Ilgizar Mukhamadiev',
    header: {
      openToOffers: 'Open to offers',
      resumePdfLabel: 'Resume PDF',
      resumePdfAria: 'Download resume as PDF',
      telegramLabel: 'Telegram',
      localeSwitchAria: 'Switch interface language',
    },
    toc: {
      navAria: 'Page navigation',
      title: 'Navigation',
      formatLabel: 'Work Mode',
      formatLocation: 'Remote (UTC+3) · Nab. Chelny',
      formatEmployment: 'Full-time · Contract (B2B)',
      sections: [
        { id: 'hero-intro', code: '01', label: 'Positioning' },
        { id: 'strengths', code: '02', label: 'Core Strengths' },
        { id: 'cases', code: '03', label: 'Cases & AI Impact' },
        { id: 'experience', code: '04', label: 'Experience & Lead' },
        { id: 'comparison', code: '05', label: 'Team Value' },
        { id: 'process', code: '06', label: 'How I Deliver' },
        { id: 'tech-stack', code: '07', label: 'Tech Stack' },
      ],
    },
    hero: {
      locationBadge: 'Remote (UTC+3 / Moscow) · Naberezhnye Chelny · Full-time / Contract',
      name: 'Ilgizar Mukhamadiev',
      subtitle: 'AI AUTOMATION & INTEGRATION · SYSTEMS ANALYSIS · AI PM',
      roleSwitchPrompt: 'Select a target role to tailor priorities and case ordering:',
      roleTablistAria: 'Target candidate roles',
      photoBadge: 'AI Integrations · B2B',
      photoAlt:
        'Ilgizar Mukhamadiev (Mukhamadiev Ilgizar Bulatovich) — AI Automation Engineer & Systems Analyst',
      hhButton: 'View Resume on HH.ru',
      pdfButton: 'Download Resume (.pdf)',
      casesButton: 'Explore Cases',
      telemetry: [
        {
          value: 'Up to 90%',
          label: 'manual team time saved',
          hint: 'commercial AI platform',
          accent: 'from-amber-400 to-orange-400',
        },
        {
          value: '6+ yrs',
          label: 'team leadership',
          hint: 'up to 10+ people in IT & ops',
          accent: 'from-cyan-400 to-sky-400',
        },
        {
          value: '10+',
          label: 'APIs & CMS integrated',
          hint: 'MTProto, VK, Dzen, OpenCart',
          accent: 'from-emerald-400 to-teal-300',
        },
        {
          value: '60+',
          label: 'autotests & 50+ migrations',
          hint: 'controlled release discipline',
          accent: 'from-violet-400 to-fuchsia-400',
        },
      ],
    },
    roles: {
      'ai-automation': {
        tabLabel: 'AI Automation',
        title: 'AI Automation & Integration Engineer',
        description:
          'I design and ship AI platforms, multi-agent pipelines, RAG systems, CRM workflows, and API integrations. Working in an AI-assisted engineering format, I break down processes, write specs and DB schemas, build services covered by automated tests, and bring systems to reliable operation.',
        badge: 'AI Integration & Automation',
        accentHex: '#f59e0b',
        accentPill: 'bg-amber-400/15 border-amber-400/40 text-amber-300',
        casesOrder: ['ainews', 'medbot', 'sales-agent', 'saas-hub', 'urfirma-ai'],
      },
      'business-analyst': {
        tabLabel: 'Systems Analyst',
        title: 'Systems / Business Analyst (AI & Automation)',
        description:
          'I translate business needs into testable specifications, BPMN workflows, and data contracts. I decompose AI edge cases, design REST APIs and relational schemas, plan error fallback and human handoff, and run UAT acceptance.',
        badge: 'Systems & Business Analysis',
        accentHex: '#22d3ee',
        accentPill: 'bg-cyan-400/15 border-cyan-400/40 text-cyan-300',
        casesOrder: ['ainews', 'saas-hub', 'urfirma-ai', 'medbot', 'drevo'],
      },
      'ai-pm': {
        tabLabel: 'AI PM / Delivery',
        title: 'AI Project / Product Manager (AI Delivery)',
        description:
          'I lead AI implementation end to end from ROI/OPEX scoping and technical specs to production handoff. Backed by 6+ years managing IT and operations teams of up to 10+ people, enterprise B2B sales at SKB Kontur, and hands-on AI pilot delivery.',
        badge: 'AI PM & Delivery',
        accentHex: '#34d399',
        accentPill: 'bg-emerald-400/15 border-emerald-400/40 text-emerald-300',
        casesOrder: ['ainews', 'saas-hub', 'medbot', 'sales-agent', 'urfirma-ai'],
      },
    },
    casesSection: {
      eyebrow: '03 · Cases & AI Impact',
      heading: 'Featured Projects',
      description:
        'Open any card to inspect interactive Before vs. After comparisons, pipeline stages, database architecture, and key engineering decisions.',
      showRoleFocus: 'Show role focus (5)',
      showAll: 'Show all cases (6)',
      demoDisclaimer:
        'Source code, architecture schemas, and admin dashboards are preserved. During an interview I can walk through DB models, queues, and tests or spin up a live demo environment.',
    },
    experienceSection: {
      eyebrow: '04 · Career Track',
      heading: 'Experience & Team Leadership',
      description:
        '6+ years leading IT and operations teams, 2 years of enterprise B2B software sales at SKB Kontur, and end-to-end commercial delivery of AI systems.',
      educationLabel: 'Education:',
      educationText:
        'Vocational Technical Degree (KGAMT College, 2013) in Computer Software and Automated Systems.',
      englishLabel: 'English:',
      englishText: 'A1 (reading technical documentation and working with prompts via AI tools).',
      items: [
        {
          year: '2025',
          period: 'Oct 2025 - Present',
          duration: 'Current focus',
          role: 'AI Integrator / AI Automation Engineer',
          org: 'Commercial AI Projects & Automation (Contract / NDA)',
          summary:
            'Decompose business workflows, write technical specs, and design PostgreSQL schemas, Hybrid RAG, and multi-agent pipelines. Built and delivered a commercial AI platform (AI News Control Center) via AI-assisted engineering: Docker/VPS, 50+ SQL migrations, and 60+ automated tests.',
          highlights: ['Commercial delivery to spec', 'Hybrid RAG + RLS/RBAC', '10+ API/CMS integrations'],
        },
        {
          year: '2022',
          period: 'Jan 2022 - Oct 2025',
          duration: '3 yrs 10 mos',
          role: 'Operations Lead / Project Analyst',
          org: 'Digital & Analytical Web Projects',
          summary:
            'Managed a 6-person operations unit: built SOPs, KPI tracking, hypothesis validation, and risk management. Automated daily reporting, request routing, and alerts using spreadsheets, Telegram bots, and Senler/VK.',
          highlights: ['Team up to 6', 'SOPs & KPI tracking', 'Reporting automation'],
        },
        {
          year: '2019',
          period: 'Aug 2019 - Jan 2022',
          duration: '2 yrs 6 mos',
          role: 'IT Project Manager',
          org: 'WWMobile Agency (B2C Digital Products)',
          summary:
            'Coordinated cross-functional teams of 10+ (engineering, design, SEO, content, traffic), wrote specs, ran release acceptance, and tracked product analytics. Launched 3 digital products and automated routine reporting.',
          highlights: ['Team up to 10+', '100,000+ users', '+40% team efficiency'],
        },
        {
          year: '2017',
          period: 'Jan 2017 - Jan 2019',
          duration: '2 yrs 1 mo',
          role: 'B2B IT Services Account Executive',
          org: 'SKB Kontur',
          summary:
            'Sold enterprise SaaS (accounting, EDI, cybersecurity), ran discovery interviews and live product demos, and defended technical solutions before accountants, legal counsel, InfoSec teams, and executives.',
          highlights: ['B2B discovery & demos', 'Enterprise SaaS & EDI', '+30-40% quota attainment'],
        },
      ],
    },
    teamValueSection: {
      eyebrow: '05 · Collaboration Model',
      heading: 'How AI-Assisted Engineering Helps Your Team',
      description:
        'I complement core software engineering rather than competing with it — bridging business needs, systems analysis, and AI integrations. I handle prototypes, API wiring, and validation while leaving clean DB schemas, migrations, and tests.',
    },
    processSection: {
      eyebrow: '06 · Delivery Process',
      heading: 'How I Take a Task From Idea to Production',
      description:
        'A structured engineering loop: from technical specifications and data contracts to automated tests and controlled releases.',
      steps: [
        {
          step: '01',
          title: 'Process Discovery & Technical Specs',
          text: 'Break business goals down into concrete user scenarios and acceptance criteria. Document workflow diagrams, API contracts, database tables, and human-handoff rules.',
          iconKey: 'message',
        },
        {
          step: '02',
          title: 'Architecture & AI-Assisted Build',
          text: 'Assemble the working codebase (Python, Next.js, TypeScript, SQL migrations) using AI-assisted workflows while personally controlling architecture, RLS/RBAC isolation, and state logic.',
          iconKey: 'code',
        },
        {
          step: '03',
          title: 'APIs, Webhooks & Async Queues',
          text: 'Connect web UIs, CRMs, PostgreSQL/Supabase, Telegram, and external platforms via REST APIs, webhooks, retryable job queues, and n8n workflows.',
          iconKey: 'layers',
        },
        {
          step: '04',
          title: 'LLM Evaluation, Autotests & UAT',
          text: 'Test edge cases and hallucinations, configure two-stage AI-critic verification, write automated test suites, and verify workflows with stakeholders before rollout.',
          iconKey: 'play',
        },
        {
          step: '05',
          title: 'Container Delivery & Observability',
          text: 'Package services in Docker on VPS, expose diagnostic job logs and error tracking, and monitor token costs and answer quality via Langfuse.',
          iconKey: 'handshake',
        },
      ],
    },
    techStackSection: {
      eyebrow: '07 · Technology',
      heading: 'Working Tech Stack',
      description:
        'An honest skill matrix: core systems analysis and delivery strengths paired with the stack used to build AI-assisted services.',
    },
    ctaSection: {
      badge: 'Available for intro calls & technical walkthroughs',
      heading: 'Let’s Discuss Your Workflows and Team Role',
      description:
        'Reach out via Telegram or email. We can walk through commercial system architectures, explore your automation bottlenecks, or spin up a tailored demo sandbox for our call.',
      telegramCta: 'Message on Telegram:',
    },
    footer: {
      brandLine: 'Ilgizar Mukhamadiev · ilgizar.ru',
      policyButton: 'Privacy Policy (152-FZ)',
      cookieButton: 'Cookie Policy',
      cookieSettingsButton: 'Cookie Settings',
    },
  },
}
