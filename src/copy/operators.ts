import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Operators and MCP',
  visual: {
    label: 'An operator’s settings: its ceiling, scope, limits and key',
    kind: 'external operator',
    ceiling: 'Ceiling',
    levels: ['read', 'propose', 'act'],
    unavailable: 'no capability yet',
    scope: 'Scope',
    selector: 'Machines',
    playbooks: 'Playbooks',
    all: 'all',
    limits: 'Limits',
    limitRows: [
      ['calls / minute', '60'],
      ['machines per request', '20'],
      ['open requests', '5'],
      ['checks / day', '50'],
    ],
    key: 'Key',
    lastUsed: 'used 2 min ago',
    pause: 'Pause',
    revoke: 'Revoke',
  },
  bounds: {
    title: 'An AI client with bounds you set',
    lead: 'An operator is a workspace principal for software, not a person. It gets its own keys and five kinds of bounds, all read live on every call.',
    points: [
      {
        icon: 'key' as const,
        title: 'Keys',
        body: 'ssok_… keys, shown once and stored as a hash. Up to five per operator, so a key can be rotated without downtime.',
      },
      {
        icon: 'signature' as const,
        title: 'A ceiling',
        body: 'read lets it look; propose lets it open change requests and start drift checks. The model has an act level, but no capability uses it.',
      },
      {
        icon: 'server' as const,
        title: 'A scope',
        body: 'A machine selector and a list of playbooks narrow what it can see; an allowlist can narrow its capabilities further.',
      },
      {
        icon: 'history' as const,
        title: 'Limits',
        body: 'Calls per minute, machines per request, open requests and drift checks per day.',
      },
      {
        icon: 'pause' as const,
        title: 'A stop',
        body: 'Pause it, revoke it, or freeze every operator of the workspace. The next call is refused; a freeze also cancels their waiting rollouts and queued jobs.',
      },
      {
        icon: 'eye' as const,
        title: 'A record',
        body: 'Every authenticated call, refusals included, is an event: capability, outcome, duration. Inputs and outputs are never stored. Kept 365 days.',
      },
    ],
  },
  tools: {
    title: 'Its capabilities are its MCP tools',
    lead: 'An MCP client sees exactly the capabilities its operator may call, as tools — and nothing it may not.',
    head: ['Ceiling', 'Tools'],
    rows: [
      [
        'read',
        '<code>list_machines</code> <code>get_machine</code> <code>list_playbooks</code> <code>get_playbook</code> <code>list_versions</code> <code>get_version</code> <code>get_playbook_stats</code> <code>list_playbook_machines</code> <code>list_jobs</code> <code>get_job</code> <code>list_vulnerabilities</code> <code>get_analysis</code> <code>list_modules</code> <code>explain_version</code> <code>list_change_requests</code> <code>get_change_request</code>',
      ],
      [
        'propose',
        'everything above, and <code>validate_steps</code> <code>generate_steps</code> <code>open_change_request</code> <code>propose_playbook</code> <code>propose_rollback</code> <code>withdraw_change_request</code> <code>request_drift_check</code>',
      ],
    ],
    note: 'generate_steps and explain_version use only the workspace’s own model and AI budget; an external operator never reaches the platform’s model.',
  },
  connect: {
    title: 'Connect in one line',
    lead: 'The MCP server speaks streamable HTTP. Give your client the URL and the operator key as a bearer token.',
    claudeCode: 'Claude Code',
    claudeDesktop: 'Claude Desktop · claude_desktop_config.json',
    guide: 'The full MCP guide',
  },
  assistant: {
    title: 'The assistant is an operator too',
    body: 'Every workspace has a built-in assistant operator. It has no keys to hand out and acts only inside a person’s chat, capped at what that person may do — but it calls the same capabilities, under the same rules, as Claude Code does.',
    link: 'About the assistant',
  },
  limits: [
    'No operator can approve, publish or apply directly; the strongest thing it can do is open a change request.',
    'A key is shown once. Lose it and you make a new one.',
    'AI capabilities need a model assigned in the workspace; without one they answer ai_unassigned.',
    'Each key is also rate-limited at the MCP server (1,200 requests a minute).',
  ],
}

const ru: typeof en = {
  eyebrow: 'Операторы и MCP',
  visual: {
    label: 'Настройки оператора: потолок, область, лимиты и ключ',
    kind: 'внешний оператор',
    ceiling: 'Потолок',
    levels: ['read', 'propose', 'act'],
    unavailable: 'возможностей пока нет',
    scope: 'Область',
    selector: 'Машины',
    playbooks: 'Плейбуки',
    all: 'все',
    limits: 'Лимиты',
    limitRows: [
      ['вызовов в минуту', '60'],
      ['машин на запрос', '20'],
      ['открытых запросов', '5'],
      ['проверок в день', '50'],
    ],
    key: 'Ключ',
    lastUsed: 'использован 2 мин назад',
    pause: 'Пауза',
    revoke: 'Отозвать',
  },
  bounds: {
    title: 'ИИ-клиент в границах, которые задаёте вы',
    lead: 'Оператор — это участник пространства для программ, а не для людей. У него свои ключи и пять видов границ, и все они читаются заново при каждом вызове.',
    points: [
      {
        icon: 'key' as const,
        title: 'Ключи',
        body: 'Ключи ssok_…, показываются один раз и хранятся как хеш. До пяти на оператора, чтобы ключ можно было сменить без простоя.',
      },
      {
        icon: 'signature' as const,
        title: 'Потолок',
        body: 'read позволяет смотреть; propose — открывать запросы на изменение и запускать проверки дрейфа. Уровень act в модели есть, но ни одна возможность его не использует.',
      },
      {
        icon: 'server' as const,
        title: 'Область',
        body: 'Селектор машин и список плейбуков сужают, что он видит; список разрешённых возможностей может сузить ещё сильнее.',
      },
      {
        icon: 'history' as const,
        title: 'Лимиты',
        body: 'Вызовы в минуту, машины на запрос, открытые запросы и проверки дрейфа в день.',
      },
      {
        icon: 'pause' as const,
        title: 'Стоп',
        body: 'Приостановите его, отзовите или заморозьте всех операторов пространства. Следующий вызов будет отклонён; заморозка ещё и отменяет их ожидающие раскатки и задания в очереди.',
      },
      {
        icon: 'eye' as const,
        title: 'Журнал',
        body: 'Каждый вызов с ключом, включая отказы, — событие: возможность, итог, длительность. Входные и выходные данные не хранятся. Хранится 365 дней.',
      },
    ],
  },
  tools: {
    title: 'Его возможности — это его MCP-инструменты',
    lead: 'MCP-клиент видит в виде инструментов ровно те возможности, которые можно его оператору, — и ничего сверх.',
    head: ['Потолок', 'Инструменты'],
    rows: [
      [
        'read',
        '<code>list_machines</code> <code>get_machine</code> <code>list_playbooks</code> <code>get_playbook</code> <code>list_versions</code> <code>get_version</code> <code>get_playbook_stats</code> <code>list_playbook_machines</code> <code>list_jobs</code> <code>get_job</code> <code>list_vulnerabilities</code> <code>get_analysis</code> <code>list_modules</code> <code>explain_version</code> <code>list_change_requests</code> <code>get_change_request</code>',
      ],
      [
        'propose',
        'всё перечисленное, а также <code>validate_steps</code> <code>generate_steps</code> <code>open_change_request</code> <code>propose_playbook</code> <code>propose_rollback</code> <code>withdraw_change_request</code> <code>request_drift_check</code>',
      ],
    ],
    note: 'generate_steps и explain_version используют только собственную модель и ИИ-бюджет пространства; внешний оператор никогда не обращается к модели платформы.',
  },
  connect: {
    title: 'Подключение одной строкой',
    lead: 'MCP-сервер работает по streamable HTTP. Передайте клиенту адрес и ключ оператора как bearer-токен.',
    claudeCode: 'Claude Code',
    claudeDesktop: 'Claude Desktop · claude_desktop_config.json',
    guide: 'Полное руководство по MCP',
  },
  assistant: {
    title: 'Ассистент — тоже оператор',
    body: 'В каждом пространстве есть встроенный оператор-ассистент. Ключей у него нет, действует он только внутри чата человека и не выше его прав — но вызывает те же возможности по тем же правилам, что и Claude Code.',
    link: 'Об ассистенте',
  },
  limits: [
    'Ни один оператор не может одобрить, опубликовать или применить напрямую; самое сильное, что он может, — открыть запрос на изменение.',
    'Ключ показывается один раз. Потеряли — создайте новый.',
    'ИИ-возможностям нужна модель, назначенная в пространстве; без неё они отвечают ai_unassigned.',
    'Кроме того, у каждого ключа есть лимит на MCP-сервере — 1 200 запросов в минуту.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
