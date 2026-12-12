/**
 * Single source of truth for all site copy.
 * Every design variant renders THIS data — only the visual language differs.
 */

export type Lang = 'ru' | 'en';

export interface Project {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  year?: string;
  href?: string;
}

export interface SkillBar {
  name: string;
  level: string;
  pct: number;
}

const linkedInUrl = 'https://www.linkedin.com/in/igor-mamaev-19543341b/';

export interface Contact {
  id: string;
  label: string;
  value: string;
  href?: string;
  copyValue?: string;
}

export interface Content {
  brand: string;
  role: string;
  availability: string;
  nav: { label: string; href: string; id: string }[];
  hero: {
    kicker: string;
    titleLines: string[];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
  };
  metrics: { value: string; suffix: string; label: string }[];
  about: {
    sectionLabel: string;
    sectionTitle: string;
    bioLabel: string;
    bio: string;
    focusLabel: string;
    focus: string;
    location: string;
    status: string;
  };
  stack: {
    sectionLabel: string;
    sectionTitle: string;
    languagesLabel: string;
    toolsLabel: string;
    languages: SkillBar[];
    tools: string[];
  };
  projects: {
    sectionLabel: string;
    sectionTitle: string;
    items: Project[];
    viewLabel: string;
  };
  contact: {
    sectionLabel: string;
    sectionTitle: string;
    lead: string;
    items: Contact[];
    copyHint: string;
    copied: string;
    statement: string[];
  };
  footer: { rights: string; built: string };
  marquee: string[];
  /** Labels for icon-only controls — never rendered visually, only announced. */
  a11y: { menu: string; close: string };
}

const TOOLS = ['Kali Linux', 'Docker', 'Git & CI/CD', 'TailwindCSS', 'Ethers.js / Web3.py', 'AI Agents API', 'FastAPI'];

export const languageUses = [
  { name: 'Python', ru: 'Telegram-боты, парсеры и API', en: 'Telegram bots, parsers and APIs' },
  { name: 'TypeScript / JS', ru: 'Веб-интерфейсы, Discord-боты и игры', en: 'Web interfaces, Discord bots and games' },
  { name: 'C/C++', ru: 'Системные утилиты для Windows', en: 'Windows system utilities' },
  { name: 'Rust', ru: 'Сетевые клиенты и приложения для Windows', en: 'Network clients and Windows apps' },
  { name: 'Java', ru: 'Моды для Minecraft и Discord-боты', en: 'Minecraft mods and Discord bots' },
  { name: 'SQL', ru: 'Хранение данных, миграции и отчёты', en: 'Data storage, migrations and reporting' },
];

export const toolGroups = [
  { ru: 'Интерфейсы', en: 'Interfaces', tools: ['React', 'TailwindCSS', 'Vite', 'Tauri', 'Slint', 'Win32'] },
  { ru: 'Серверы и боты', en: 'Servers and bots', tools: ['Node.js', 'FastAPI', 'aiogram', 'discord.js', 'JDA', 'PostgreSQL', 'SQLite'] },
  { ru: 'Инфраструктура', en: 'Infrastructure', tools: ['Linux', 'Ubuntu', 'Kali Linux', 'Docker', 'Git & CI/CD', 'GitHub'] },
  { ru: 'Сети', en: 'Networking', tools: ['SSH', 'WireGuard', 'DNS', 'Mihomo', 'sing-box'] },
  { ru: 'Интеграции', en: 'Integrations', tools: ['Telegram', 'REST API', 'MCP', 'AI Agents API', 'Ethers.js / Web3.py', 'NeoForge'] },
];


export const CONTENT: Record<Lang, Content> = {
  ru: {
    brand: 'WANNASLY',
    role: 'Инженер автоматизации / Web3-разработчик',
    availability: 'Открыт к проектам',
    nav: [
      { label: 'Главная', href: '#top', id: 'top' },
      { label: 'О себе', href: '#about', id: 'about' },
      { label: 'Стек', href: '#stack', id: 'stack' },
      { label: 'Проекты', href: '#projects', id: 'projects' },
      { label: 'Контакты', href: '#contact', id: 'contact' },
    ],
    hero: {
      kicker: 'Автоматизация · Web3 · Безопасность',
      titleLines: ['Сети,', 'автоматизация', 'и Web3'],
      lead: 'Пишу сетевые клиенты для Windows, настраиваю маршрутизацию в локальных сетях и собираю панели управления серверами. Автоматизирую работу сообществ в Discord и Telegram, подключаю Web3-сервисы через API. В своих проектах я веду разработку от схемы базы данных до интерфейса. После запуска настраиваю мониторинг и уведомления о сбоях.',
      ctaPrimary: 'Смотреть проекты',
      ctaSecondary: 'Связаться',
      scroll: 'Листай вниз',
    },
    metrics: [
      { value: '99.9', suffix: '%', label: 'Аптайм автоматизации' },
      { value: '30', suffix: '+', label: 'Скриптов и инструментов' },
      { value: '3', suffix: '', label: 'Года в разработке' },
    ],
    about: {
      sectionLabel: 'О себе',
      sectionTitle: 'Кто я',
      bioLabel: 'Биография',
      bio: 'Full-stack разработчик и инженер по автоматизации. Пишу парсеры, автоматизирую работу с данными и разрабатываю ботов для Telegram и Discord. Работаю с API и смарт-контрактами в Web3. Учусь на специалиста по кибербезопасности. Больше всего меня интересует, как устроены сети и как приложения обмениваются данными. Когда проектирую сервис, заранее продумываю, кому доступны его функции, где хранить ключи и как восстановить работу после сбоя.',
      focusLabel: 'Текущий фокус',
      focus: 'Разрабатываю автономных ИИ-агентов для автоматизации рабочих процессов. Настраиваю защищённые сети и создаю инструменты для управления инфраструктурой, чтобы отслеживать нагрузку на серверы и оптимизировать использование ресурсов.',
      location: 'Удалённо · Доступен',
      status: 'Онлайн',
    },
    stack: {
      sectionLabel: 'Технологии',
      sectionTitle: 'Стек',
      languagesLabel: 'Основные языки',
      toolsLabel: 'Инструменты и среда',
      languages: [
        { name: 'Python', level: 'Продвинутый', pct: 92 },
        { name: 'TypeScript / JS', level: 'Продвинутый', pct: 86 },
        { name: 'C++', level: 'Средний', pct: 64 },
      ],
      tools: TOOLS,
    },
    projects: {
      sectionLabel: 'Работы',
      sectionTitle: 'Проекты',
      viewLabel: 'Подробнее',
      items: [
        {
          id: 'umbra',
          index: '01',
          category: 'Windows / Сети',
          title: 'Umbra',
          description: 'Разработал клиент для Windows на Rust и Slint. В одном окне можно импортировать подписку, сравнить задержку серверов и выбрать, какие приложения подключаются напрямую, а какие идут через прокси. Добавил переключение между Mihomo и sing-box и поддержку режима TUN.',
          tags: ['Rust', 'Slint', 'Mihomo', 'sing-box'],
          href: 'https://github.com/wannasly/Umbra',
        },
        {
          id: 'discord',
          index: '02',
          category: 'Discord / Автоматизация',
          title: 'Боты для сообществ',
          description: 'Разрабатывал Discord-ботов для модерации сообществ и управления командой сервера. Настроил выдачу ролей, учёт активности и журнал действий. Через бота сотрудники получают задания и оформляют отпуск, а кураторы проверяют работу и обновляют состав команды.',
          tags: ['TypeScript', 'discord.js', 'Java', 'JDA', 'PostgreSQL'],
        },
        {
          id: 'minecraft',
          index: '03',
          category: 'Minecraft / Интеграции',
          title: 'Моды и MCP-серверы',
          description: 'Разработал моды для Minecraft и связал игру с ИИ-ассистентом через MCP. Автоматизировал сбор игровых данных, чтобы ассистент мог отвечать на вопросы с учётом экипировки игрока и текущего состояния сервера.',
          tags: ['Java', 'NeoForge', 'MCP'],
        },
        {
          id: 'games',
          index: '04',
          category: 'Веб / Игры',
          title: 'Браузерные игры',
          description: 'Создаю браузерные игры на JavaScript и Canvas. Для одной из них спроектировал 30 уровней, где исход зависит от порядка ходов. Написал движок, который после каждого действия пересчитывает доступные маршруты с учётом открытых проходов и сил героя.',
          tags: ['JavaScript', 'Canvas 2D', 'HTML', 'CSS'],
        },
        {
          id: 'vps',
          index: '05',
          category: 'Инфраструктура / DevOps',
          title: 'Управление серверной инфраструктурой',
          description: 'Разработал веб-панель и Telegram-бота для управления сервисами серверной инфраструктуры. В обоих интерфейсах доступны метрики и журналы сервисов. Настроил права доступа по ролям и проектам, подтверждение операций и историю действий.',
          tags: ['Linux', 'Telegram', 'VPS'],
        },
        {
          id: 'gateway',
          index: '06',
          category: 'Инфраструктура / Сети',
          title: 'Управление трафиком устройств',
          description: 'Разработал сетевой шлюз с единой веб-панелью. Для каждого устройства можно отдельно выбрать, как оно выходит в интернет — напрямую или через конкретный VPN-сервер. В той же панели можно задать правила маршрутизации и проверить соединение.',
          tags: ['Ubuntu', 'Mihomo', 'DNS', 'Tailscale'],
        },
      ],
    },
    contact: {
      sectionLabel: 'Контакты',
      sectionTitle: 'Связаться',
      lead: 'Обсудим приложение, автоматизацию или инфраструктуру для твоего проекта. Напиши, что уже работает и что хочешь изменить.',
      copyHint: 'Нажми, чтобы скопировать',
      copied: 'Скопировано',
      statement: ['Строю', 'Автоматизирую', 'Разворачиваю'],
      items: [
        { id: 'tg', label: 'Telegram', value: '@transpornography', href: 'https://t.me/transpornography' },
        { id: 'ds', label: 'Discord', value: '@wannsly', copyValue: '@wannsly' },
        { id: 'mail', label: 'Email', value: 'wannaslyy@gmail.com', href: 'mailto:wannaslyy@gmail.com' },
        { id: 'linkedin', label: 'LinkedIn', value: linkedInUrl, href: linkedInUrl },
      ],
    },
    footer: {
      rights: '© 2026 WANNASLY. Все права защищены.',
      built: 'React · TypeScript · Vite · Tailwind CSS · Framer Motion',
    },
    marquee: ['Автоматизация', 'Web3', 'Парсеры', 'ИИ-агенты', 'Безопасность', 'Смарт-контракты'],
    a11y: { menu: 'Открыть меню', close: 'Закрыть меню' },
  },

  en: {
    brand: 'WANNASLY',
    role: 'Automation Engineer / Web3 Developer',
    availability: 'Available for work',
    nav: [
      { label: 'Home', href: '#top', id: 'top' },
      { label: 'About', href: '#about', id: 'about' },
      { label: 'Stack', href: '#stack', id: 'stack' },
      { label: 'Projects', href: '#projects', id: 'projects' },
      { label: 'Contact', href: '#contact', id: 'contact' },
    ],
    hero: {
      kicker: 'Automation · Web3 · Security',
      titleLines: ['Networking,', 'automation', 'and Web3'],
      lead: 'I build Windows networking clients and server dashboards, configure routing on local networks, automate Discord and Telegram workflows, and integrate Web3 services through APIs. I work on every part of a project, from the database schema to the user interface. Once it’s live, I set up monitoring and alerts.',
      ctaPrimary: 'View projects',
      ctaSecondary: 'Get in touch',
      scroll: 'Scroll down',
    },
    metrics: [
      { value: '99.9', suffix: '%', label: 'Automation uptime' },
      { value: '30', suffix: '+', label: 'Scripts & tools' },
      { value: '3', suffix: '', label: 'Years building' },
    ],
    about: {
      sectionLabel: 'About',
      sectionTitle: 'Who I am',
      bioLabel: 'Biography',
      bio: 'I’m a full-stack developer and automation engineer. I write parsers, automate data processing and build bots for Telegram and Discord. I also work with Web3 APIs and smart contracts. I’m studying cybersecurity, with a particular interest in networks and how applications exchange data. When I design a service, I plan who can access each feature, where to store keys and how to recover from failures.',
      focusLabel: 'Current focus',
      focus: 'I build autonomous AI agents to automate workflows. I also configure secure networks and develop infrastructure management tools to track server load and optimize resource usage.',
      location: 'Remote · Available',
      status: 'Online',
    },
    stack: {
      sectionLabel: 'Technology',
      sectionTitle: 'Stack',
      languagesLabel: 'Core languages',
      toolsLabel: 'Tools & environment',
      languages: [
        { name: 'Python', level: 'Advanced', pct: 92 },
        { name: 'TypeScript / JS', level: 'Advanced', pct: 86 },
        { name: 'C++', level: 'Intermediate', pct: 64 },
      ],
      tools: TOOLS,
    },
    projects: {
      sectionLabel: 'Work',
      sectionTitle: 'Projects',
      viewLabel: 'Read more',
      items: [
        {
          id: 'umbra',
          index: '01',
          category: 'Windows / Networking',
          title: 'Umbra',
          description: 'I built a Windows client in Rust and Slint. Users can import subscriptions, compare server latency and choose which apps connect directly or through a proxy. I added TUN support and the option to switch between Mihomo and sing-box.',
          tags: ['Rust', 'Slint', 'Mihomo', 'sing-box'],
          href: 'https://github.com/wannasly/Umbra',
        },
        {
          id: 'discord',
          index: '02',
          category: 'Discord / Automation',
          title: 'Community bots',
          description: 'I built Discord bots for community moderation and staff management. I added role assignment, activity tracking and audit logs. Staff can pick up tasks and request time off, while team leads review submissions and manage the roster.',
          tags: ['TypeScript', 'discord.js', 'Java', 'JDA', 'PostgreSQL'],
        },
        {
          id: 'minecraft',
          index: '03',
          category: 'Minecraft / Integrations',
          title: 'Mods and MCP servers',
          description: 'I built Minecraft mods and connected the game to an AI assistant through MCP. I automated data collection so the assistant could answer questions based on the player’s equipment and the current server state.',
          tags: ['Java', 'NeoForge', 'MCP'],
        },
        {
          id: 'games',
          index: '04',
          category: 'Web / Games',
          title: 'Browser games',
          description: 'I build browser games with JavaScript and Canvas. For one of them, I designed 30 levels where the order of moves determines the outcome. I built the game engine to evaluate available routes and encounters after each move based on unlocked paths and the hero’s strength.',
          tags: ['JavaScript', 'Canvas 2D', 'HTML', 'CSS'],
        },
        {
          id: 'vps',
          index: '05',
          category: 'Infrastructure / DevOps',
          title: 'Server infrastructure management',
          description: 'I built a web dashboard and a Telegram bot for managing services across server infrastructure. Both interfaces provide service metrics and logs. I implemented project and role-based permissions, operation confirmations and an audit trail.',
          tags: ['Linux', 'Telegram', 'VPS'],
        },
        {
          id: 'gateway',
          index: '06',
          category: 'Infrastructure / Networking',
          title: 'Per-device traffic control',
          description: 'I built a network gateway with a central web dashboard. Each device can connect to the internet directly or through a specific VPN server. The same dashboard lets administrators configure routing rules and run connection diagnostics.',
          tags: ['Ubuntu', 'Mihomo', 'DNS', 'Tailscale'],
        },
      ],
    },
    contact: {
      sectionLabel: 'Contact',
      sectionTitle: 'Get in touch',
      lead: 'Tell me about your app, automation or infrastructure project. What works today, and what would you like to change?',
      copyHint: 'Click to copy',
      copied: 'Copied',
      statement: ['Build', 'Automate', 'Deploy'],
      items: [
        { id: 'tg', label: 'Telegram', value: '@transpornography', href: 'https://t.me/transpornography' },
        { id: 'ds', label: 'Discord', value: '@wannsly', copyValue: '@wannsly' },
        { id: 'mail', label: 'Email', value: 'wannaslyy@gmail.com', href: 'mailto:wannaslyy@gmail.com' },
        { id: 'linkedin', label: 'LinkedIn', value: linkedInUrl, href: linkedInUrl },
      ],
    },
    footer: {
      rights: '© 2026 WANNASLY. All rights reserved.',
      built: 'React · TypeScript · Vite · Tailwind CSS · Framer Motion',
    },
    marquee: ['Automation', 'Web3', 'Parsers', 'AI agents', 'Security', 'Smart contracts'],
    a11y: { menu: 'Open menu', close: 'Close menu' },
  },
};
