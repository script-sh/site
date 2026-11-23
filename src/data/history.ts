type Text = { en: string; ru: string }
export type HistoryEntry = { date: string; repos: string[]; title: Text; body: Text }

export const history: HistoryEntry[] = [
  {
    date: '2026-11-23',
    repos: ['monolith', 'cli', 'frontend'],
    title: { en: 'One-line agent installer', ru: 'Установщик агента одной строкой' },
    body: {
      en: 'An onboarding machine token, GET /install.sh that refuses any binary whose SHA-256 differs from the pinned one, a release workflow for the CLI with build attestations, and the monochrome brand mark.',
      ru: 'Токен подключения, GET /install.sh, который отказывается от бинарника с чужим SHA-256, релизный workflow для CLI с аттестациями сборки и монохромный знак бренда.',
    },
  },
  {
    date: '2026-11-22',
    repos: ['monolith', 'cli'],
    title: { en: 'Signing v2', ru: 'Подпись v2' },
    body: {
      en: 'A version is signed once, when it becomes servable; jobs are signed at dispatch and bound to one machine; the agent posts run reports itself.',
      ru: 'Версия подписывается один раз, когда её можно выдавать; задания подписываются при отправке и привязаны к одной машине; отчёты о запусках агент отправляет сам.',
    },
  },
  {
    date: '2026-11-22',
    repos: ['monolith', 'frontend'],
    title: { en: 'Security audit fixes', ru: 'Исправления по итогам аудита безопасности' },
    body: {
      en: 'Strictly read-only drift checks, resilience under hostile load, account-takeover fixes, least-privilege database and Redis roles, and re-authentication before changing sign-in methods.',
      ru: 'Проверки дрейфа строго только на чтение, устойчивость к враждебной нагрузке, защита от захвата аккаунта, минимальные права ролей базы и Redis, повторный вход перед сменой способов входа.',
    },
  },
  {
    date: '2026-11-22',
    repos: ['frontend'],
    title: { en: 'Onboarding tour and checklist', ru: 'Тур и чек-лист для новичков' },
    body: {
      en: 'A short tour of the app, a Getting started checklist that ticks itself off, and a copy pass over every screen in English and Russian.',
      ru: 'Короткий тур по приложению, чек-лист «Первые шаги», который отмечается сам, и вычитка текстов всех экранов на английском и русском.',
    },
  },
  {
    date: '2026-11-21',
    repos: ['monolith', 'frontend'],
    title: { en: 'The assistant shows you where', ru: 'Ассистент показывает, где смотреть' },
    body: {
      en: 'The assistant opens the right page and highlights the section it is talking about; real cards in answers; a resizable floating chat.',
      ru: 'Ассистент открывает нужную страницу и подсвечивает раздел, о котором говорит; настоящие карточки в ответах; плавающее окно чата с изменяемым размером.',
    },
  },
  {
    date: '2026-11-21',
    repos: ['monolith', 'frontend'],
    title: { en: 'Voice dictation', ru: 'Голосовой ввод' },
    body: {
      en: 'Dictate into the chat. The audio is transcribed and never stored; voice may ask, never approve.',
      ru: 'Диктуйте в чат. Звук расшифровывается и не сохраняется; голосом можно попросить, но не одобрить.',
    },
  },
  {
    date: '2026-11-20',
    repos: ['monolith', 'frontend'],
    title: { en: 'Edit a playbook from the chat', ru: 'Правка плейбука из чата' },
    body: {
      en: 'Ask for a change to a playbook: the assistant inserts the step, runs the gate and opens a change request, shown as a card for a person to approve.',
      ru: 'Попросите изменить плейбук: ассистент вставит шаг, прогонит проверки и откроет запрос на изменение — карточкой, которую одобряет человек.',
    },
  },
  {
    date: '2026-11-20',
    repos: ['monolith', 'frontend'],
    title: { en: 'Chat-first app', ru: 'Приложение, где главное — чат' },
    body: {
      en: 'The app opens on the assistant: a list of chats, suggested follow-ups, charts and tables with their sources, and a floating window on every page.',
      ru: 'Приложение открывается на ассистенте: список чатов, подсказки следующих вопросов, графики и таблицы с источниками и плавающее окно на любой странице.',
    },
  },
  {
    date: '2026-11-17',
    repos: ['monolith'],
    title: { en: 'The assistant process', ru: 'Процесс ассистента' },
    body: {
      en: 'A supervisor and four specialists — navigator, playbooks, fleet, insights — that reach the platform only as an MCP client, with the rights of the workspace’s assistant operator.',
      ru: 'Супервизор и четыре специалиста — навигатор, плейбуки, парк, аналитика, — которые обращаются к платформе только как MCP-клиент, с правами оператора-ассистента пространства.',
    },
  },
  {
    date: '2026-11-16',
    repos: ['monolith'],
    title: { en: 'Chats and the free allowance', ru: 'Чаты и бесплатный лимит' },
    body: {
      en: 'An assistant operator in every workspace, chats over REST and SSE, a model gateway and a free daily allowance of $0.50 per person.',
      ru: 'Оператор-ассистент в каждом пространстве, чаты через REST и SSE, шлюз моделей и бесплатный дневной лимит $0,50 на человека.',
    },
  },
  {
    date: '2026-11-09',
    repos: ['monolith', 'frontend'],
    title: { en: 'Bring your own AI provider', ru: 'Свой ИИ-провайдер' },
    body: {
      en: 'Workspaces connect OpenRouter, OpenAI, Anthropic or any OpenAI-compatible endpoint, pick a model per purpose and set budgets; keys are sealed and never shown again.',
      ru: 'Пространства подключают OpenRouter, OpenAI, Anthropic или любой OpenAI-совместимый endpoint, выбирают модель под каждую задачу и задают бюджеты; ключи запечатаны и больше не показываются.',
    },
  },
  {
    date: '2026-11-08',
    repos: ['monolith', 'frontend'],
    title: { en: 'Operators propose new playbooks', ru: 'Операторы предлагают новые плейбуки' },
    body: {
      en: 'More capabilities over MCP: generate and validate steps, propose a new playbook or a rollback, request drift checks.',
      ru: 'Больше возможностей через MCP: сгенерировать и проверить шаги, предложить новый плейбук или откат, запросить проверку дрейфа.',
    },
  },
  {
    date: '2026-11-07',
    repos: ['monolith', 'frontend'],
    title: { en: 'Change requests', ru: 'Запросы на изменение' },
    body: {
      en: 'An operator proposes steps and target machines; an admin approves in the inbox; the worker rolls it out with signed jobs.',
      ru: 'Оператор предлагает шаги и целевые машины; администратор одобряет во входящих; воркер раскатывает изменение подписанными заданиями.',
    },
  },
  {
    date: '2026-11-03',
    repos: ['monolith', 'cli', 'frontend'],
    title: { en: 'Jobs, operators and MCP', ru: 'Задания, операторы и MCP' },
    body: {
      en: 'The command channel (apply and check jobs over a long poll, per-step results), operators with their own keys, and the MCP server.',
      ru: 'Канал команд (задания применения и проверки через long poll, результаты по шагам), операторы со своими ключами и MCP-сервер.',
    },
  },
  {
    date: '2026-11-02',
    repos: ['monolith'],
    title: { en: 'Platform foundation', ru: 'Фундамент платформы' },
    body: {
      en: 'A durable task queue, a content-addressed blob store, a cache in front of /pull, PgBouncer and OpenTelemetry.',
      ru: 'Надёжная очередь задач, хранилище блобов с адресацией по содержимому, кэш перед /pull, PgBouncer и OpenTelemetry.',
    },
  },
  {
    date: '2026-11-01',
    repos: ['monolith', 'cli', 'frontend'],
    title: { en: 'Fleet and the agent', ru: 'Парк и агент' },
    body: {
      en: 'Machines enrol with their own credential and report facts; scriptsh agent follows playbooks; universal playbooks for apt and apk; forward rollback.',
      ru: 'Машины подключаются со своим ключом доступа и сообщают факты; scriptsh agent следит за плейбуками; универсальные плейбуки для apt и apk; откат вперёд.',
    },
  },
  {
    date: '2026-10-31',
    repos: ['cli'],
    title: { en: 'scriptsh 1', ru: 'scriptsh 1' },
    body: {
      en: 'Sign in, publish from a file, and run a playbook on many servers over SSH in parallel — verifying the signature first.',
      ru: 'Вход, публикация из файла и запуск плейбука на многих серверах по SSH параллельно — с проверкой подписи до запуска.',
    },
  },
  {
    date: '2026-10-31',
    repos: ['monolith', 'frontend'],
    title: { en: 'Trust and organisations', ru: 'Доверие и организации' },
    body: {
      en: 'Machine tokens, policies, four-eyes, notifications, signed scripts, two-factor sign-in, forks, the Ansible target, drift checks, vulnerability scanning and GitHub and Google sign-in.',
      ru: 'Машинные токены, политики, принцип четырёх глаз, уведомления, подписанные скрипты, двухфакторный вход, форки, формат Ansible, проверка дрейфа, поиск уязвимостей и вход через GitHub и Google.',
    },
  },
  {
    date: '2026-10-30',
    repos: ['monolith'],
    title: { en: 'Fourteen modules and AI generation', ru: 'Четырнадцать модулей и генерация ИИ' },
    body: {
      en: 'The module library, run reports, AI generation and explanations, compile targets, version analysis and workspaces with roles.',
      ru: 'Библиотека модулей, отчёты о запусках, генерация и объяснения ИИ, форматы компиляции, разбор версий и пространства с ролями.',
    },
  },
  {
    date: '2026-10-24',
    repos: ['monolith'],
    title: { en: 'Compile, gate, pull', ru: 'Компиляция, проверки, выдача' },
    body: {
      en: 'Typed steps compile to isolated, idempotent Bash, pass a blocking gate and are served from /pull — tested on real Ubuntu, Debian and Alpine.',
      ru: 'Типизированные шаги компилируются в изолированный идемпотентный Bash, проходят блокирующие проверки и выдаются через /pull — проверено на настоящих Ubuntu, Debian и Alpine.',
    },
  },
  {
    date: '2026-09-12',
    repos: ['monolith'],
    title: { en: 'Content-addressed playbooks', ru: 'Плейбуки с адресацией по содержимому' },
    body: {
      en: 'Playbooks of typed steps, stored by SHA-256 and deduplicated, with immutable versions.',
      ru: 'Плейбуки из типизированных шагов, хранящиеся по SHA-256 без дублей, с неизменяемыми версиями.',
    },
  },
]
