import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'The assistant',
  visual: {
    label: 'A chat with the assistant that ends in a change request waiting for approval',
    user: 'Add a daily backup of /srv/db on the database servers',
    reply:
      'Both database servers run Ubuntu 24.04. I added a cron step to the db-base playbook and checked it with the gate. Here is the change request — a person has to approve it before anything runs.',
    card: {
      kind: 'Change request',
      title: 'Daily backup of /srv/db',
      state: 'pending',
      meta: 'db-base · +1 step · role=db · 2 machines',
      open: 'Open request',
    },
    sources: 'list_machines · get_playbook · validate_steps · open_change_request',
    followUps: ['Explain the new version', 'Check db-01 for drift'],
    composer: 'Ask the assistant to do something',
  },
  does: {
    title: 'What it does',
    lead: 'Ask in your own words — typed or dictated. It answers with what it found and, when something should change, with a change request.',
    points: [
      {
        icon: 'eye' as const,
        title: 'Looks things up',
        body: 'Machines and their facts, playbooks and versions, jobs and their per-step results, vulnerabilities, run statistics.',
      },
      {
        icon: 'layers' as const,
        title: 'Builds and edits playbooks',
        body: 'Generates typed steps, inserts a step where you said, runs the gate and proposes the change — new playbooks included.',
      },
      {
        icon: 'signature' as const,
        title: 'Checks',
        body: 'Explains a version in plain words, reads its risk review and starts drift checks, which change nothing.',
      },
      {
        icon: 'sparkles' as const,
        title: 'Shows you',
        body: 'Answers come with live cards, charts and tables that name their sources, a few suggested follow-ups, and a jump to the right page with the section highlighted.',
      },
    ],
  },
  how: {
    title: 'How it is built',
    lead: 'The assistant is an operator, and its tools are capabilities. It reaches the platform the way Claude Code does — over MCP, through the same gate — and imports nothing from it.',
    nodes: [
      { label: 'Your chat', detail: 'text or voice' },
      { label: 'Supervisor', detail: 'routes the turn' },
      { label: 'Specialists', detail: 'navigator · playbooks · fleet · insights' },
      { label: 'MCP', detail: 'capabilities only' },
      { label: 'The gate', detail: 'same rules as anyone' },
    ],
    head: ['Specialist', 'What it may call'],
    rows: [
      [
        'navigator',
        'Lists and opens playbooks, versions, machines and change requests; navigates the app',
      ],
      [
        'playbooks',
        'Modules, playbooks and versions; generate, validate and explain steps; propose playbooks, changes and rollbacks; withdraw a request',
      ],
      ['fleet', 'Machines, jobs and their results; drift checks; charts and tables'],
      [
        'insights',
        'Playbook statistics, risk reviews, vulnerabilities and explanations; charts and tables',
      ],
    ],
  },
  cannot: {
    title: 'What it can never do',
    items: [
      {
        title: 'Approve',
        body: 'Its changes are ordinary change requests. An admin approves them, or rejects them, like any other.',
      },
      {
        title: 'Exceed you',
        body: 'It works inside your chat with at most your rights: read for a viewer, propose for everyone else, and never above the ceiling an admin set for it.',
      },
      {
        title: 'Hold a credential',
        body: 'It has no keys and no person’s session. Every call goes through the capability gate and lands in the operator log.',
      },
      {
        title: 'Run away',
        body: 'Each turn is bounded — at most 4 hops and 40 calls — and each chat has a spending and token cap.',
      },
    ],
  },
  models: {
    title: 'Models, costs and your data',
    points: [
      {
        icon: 'zap' as const,
        title: 'A free daily allowance',
        body: 'On the platform’s model, every person gets $0.50 a day (UTC). When it is spent, or cannot be checked, the assistant stops rather than overspends.',
      },
      {
        icon: 'key' as const,
        title: 'Or your own provider',
        body: 'Connect OpenRouter, OpenAI, Anthropic or any OpenAI-compatible endpoint and choose a model per purpose. Keys are sealed with AES-GCM and never shown again; budgets are per workspace.',
      },
      {
        icon: 'lock' as const,
        title: 'Your chats',
        body: 'Kept for 90 days. Admins cannot read members’ chats. Dictated audio is transcribed and never stored.',
      },
    ],
  },
  limits: [
    'It can be wrong. That is why it proposes and never acts: the gate checks its steps and a person approves them.',
    'It cannot approve anything, and there are no standing approvals for it to use.',
    'Voice is for asking. Approval is always a click by a person after the change was shown.',
    'Dictation needs a transcription model, from the platform or the workspace.',
  ],
}

const ru: typeof en = {
  eyebrow: 'Ассистент',
  visual: {
    label: 'Чат с ассистентом, который заканчивается запросом на изменение в ожидании одобрения',
    user: 'Добавь ежедневный бэкап /srv/db на серверах с базой',
    reply:
      'На обоих серверах с базой Ubuntu 24.04. Я добавил шаг cron в плейбук db-base и прогнал проверки. Вот запрос на изменение — прежде чем что-то выполнится, его должен одобрить человек.',
    card: {
      kind: 'Запрос на изменение',
      title: 'Ежедневный бэкап /srv/db',
      state: 'ожидает',
      meta: 'db-base · +1 шаг · role=db · 2 машины',
      open: 'Открыть запрос',
    },
    sources: 'list_machines · get_playbook · validate_steps · open_change_request',
    followUps: ['Объясни новую версию', 'Проверь db-01 на дрейф'],
    composer: 'Попросите ассистента что-нибудь сделать',
  },
  does: {
    title: 'Что он делает',
    lead: 'Попросите своими словами — текстом или голосом. Он ответит тем, что нашёл, а если что-то нужно изменить — запросом на изменение.',
    points: [
      {
        icon: 'eye' as const,
        title: 'Находит нужное',
        body: 'Машины и их факты, плейбуки и версии, задания и их результаты по шагам, уязвимости, статистику запусков.',
      },
      {
        icon: 'layers' as const,
        title: 'Собирает и правит плейбуки',
        body: 'Генерирует типизированные шаги, вставляет шаг туда, куда вы сказали, прогоняет проверки и предлагает изменение — в том числе новые плейбуки.',
      },
      {
        icon: 'signature' as const,
        title: 'Проверяет',
        body: 'Объясняет версию простыми словами, читает её разбор рисков и запускает проверки дрейфа, которые ничего не меняют.',
      },
      {
        icon: 'sparkles' as const,
        title: 'Показывает',
        body: 'В ответах — живые карточки, графики и таблицы с указанием источников, несколько подсказок, что спросить дальше, и переход на нужную страницу с подсвеченным разделом.',
      },
    ],
  },
  how: {
    title: 'Как он устроен',
    lead: 'Ассистент — это оператор, а его инструменты — возможности. Он обращается к платформе так же, как Claude Code, — через MCP и те же проверки — и ничего не берёт из неё напрямую.',
    nodes: [
      { label: 'Ваш чат', detail: 'текст или голос' },
      { label: 'Супервизор', detail: 'распределяет ход' },
      { label: 'Специалисты', detail: 'навигатор · плейбуки · парк · аналитика' },
      { label: 'MCP', detail: 'только возможности' },
      { label: 'Проверки', detail: 'те же правила, что для всех' },
    ],
    head: ['Специалист', 'Что ему можно вызывать'],
    rows: [
      [
        'navigator',
        'Находит и открывает плейбуки, версии, машины и запросы; переходит по приложению',
      ],
      [
        'playbooks',
        'Модули, плейбуки и версии; генерация, проверка и объяснение шагов; предложения плейбуков, изменений и откатов; отзыв запроса',
      ],
      ['fleet', 'Машины, задания и их результаты; проверки дрейфа; графики и таблицы'],
      [
        'insights',
        'Статистика плейбуков, разборы рисков, уязвимости и объяснения; графики и таблицы',
      ],
    ],
  },
  cannot: {
    title: 'Чего он не может никогда',
    items: [
      {
        title: 'Одобрить',
        body: 'Его изменения — обычные запросы на изменение. Их одобряет или отклоняет администратор, как любые другие.',
      },
      {
        title: 'Превысить ваши права',
        body: 'Он работает внутри вашего чата и не выше ваших прав: чтение для наблюдателя, предложение для остальных — и никогда выше потолка, который ему задал администратор.',
      },
      {
        title: 'Держать ключи',
        body: 'У него нет ключей и нет чьей-либо сессии. Каждый вызов проходит через шлюз возможностей и попадает в журнал оператора.',
      },
      {
        title: 'Пойти вразнос',
        body: 'Каждый ход ограничен — не больше 4 переходов и 40 вызовов, — а у каждого чата есть предел трат и токенов.',
      },
    ],
  },
  models: {
    title: 'Модели, расходы и ваши данные',
    points: [
      {
        icon: 'zap' as const,
        title: 'Бесплатный дневной лимит',
        body: 'На модели платформы каждому человеку — $0,50 в день (по UTC). Когда он исчерпан или его нельзя проверить, ассистент останавливается, а не тратит сверх.',
      },
      {
        icon: 'key' as const,
        title: 'Или свой провайдер',
        body: 'Подключите OpenRouter, OpenAI, Anthropic или любой OpenAI-совместимый endpoint и выберите модель под каждую задачу. Ключи запечатаны AES-GCM и больше не показываются; бюджеты — на пространство.',
      },
      {
        icon: 'lock' as const,
        title: 'Ваши чаты',
        body: 'Хранятся 90 дней. Администраторы не могут читать чаты участников. Голос расшифровывается и не сохраняется.',
      },
    ],
  },
  limits: [
    'Он может ошибаться. Поэтому он предлагает и никогда не действует сам: шаги проверяет платформа, одобряет человек.',
    'Он ничего не может одобрить, и постоянных одобрений, которыми он мог бы воспользоваться, нет.',
    'Голос — чтобы попросить. Одобрение — всегда клик человека после того, как изменение показано.',
    'Для голосового ввода нужна модель расшифровки — платформы или пространства.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
