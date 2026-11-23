import type { Locale } from '../i18n/locales'

const en = {
  hub: {
    eyebrow: 'Docs',
    guides: 'Guides',
    more: 'Also useful',
    moreItems: ['download', 'security', 'signing', 'changelog'] as const,
  },
  start: {
    eyebrow: 'Docs · Getting started',
    steps: [
      {
        title: 'Create an account',
        body: 'Sign up at app.script.sh with an email and a password, an emailed code, or GitHub or Google. You get a personal workspace and a Getting started checklist that ticks itself off; the app goes straight on to connecting a server. To share machines and policies with a team, create an organisation later.',
      },
      {
        title: 'Connect a server',
        body: 'The app opens <b>Connect your first server</b> — no organisation needed. It mints an onboarding token that works for one hour and connects up to five servers, and shows the install line with it. Run the line as root on your server; the page waits, notices the machine within seconds and suggests a first thing to ask. If the platform does not offer the one-line installer, the same page shows the manual path: put the binary on the server, then <code>scriptsh agent install … --token-stdin</code>.',
      },
      {
        title: 'Create your first playbook',
        body: 'In Playbooks, choose New playbook: start from a template, describe it to the AI, or add steps yourself. Publishing runs the gate; a step that fails is shown with the reason. Each publish is a new, frozen version.',
      },
      {
        title: 'Apply it, then check for drift',
        body: 'From the version, apply it to machines — the agent verifies the signature and reports every step. Later, choose Check for drift: the same script runs in check mode and tells you what would change, without changing it.',
      },
      {
        title: 'Ask the assistant',
        body: 'The app opens on the assistant. Ask it which machines are in drift, what a version does, or to add a step to a playbook. When it proposes a change, it lands in Requests for an admin to approve.',
      },
    ],
    installLabel: 'step 2 · shown with your token on the Connect screen',
    pullTitle: 'No agent? Use the link',
    pullBody:
      'Every version also has a link you can pipe into bash on any Ubuntu, Debian or Alpine machine — the same signed bytes, without enrolling anything. Add SCRIPTSH_CHECK=1 for a drift check.',
    askTitle: 'Things to ask the assistant',
    asks: [
      'Which of my machines are in drift?',
      'Explain what version 4 of nginx-site does',
      'Add a daily backup of /srv/db to the db-base playbook',
      'Which vulnerabilities can be fixed on web-01?',
    ],
  },
  mcp: {
    eyebrow: 'Docs · MCP',
    steps: [
      {
        title: 'Create an operator',
        body: 'In your workspace, open the Operators tab and create one: a name, a ceiling (<code>read</code> to look, <code>propose</code> to open change requests), optionally a machine selector, a list of playbooks and limits. Admins and owners can do this.',
      },
      {
        title: 'Copy its key',
        body: 'Create a key for the operator. It starts with <code>ssok_</code> and is shown once — keep it in your client’s secret store, never in a repository.',
      },
      {
        title: 'Connect your client',
        body: 'Point any MCP client that speaks streamable HTTP at the server URL with the key as a bearer token. The commands for Claude Code and Claude Desktop are below.',
      },
      {
        title: 'Ask, then approve',
        body: 'The client sees its capabilities as tools. Whatever it proposes arrives in Requests; nothing is published or applied until a person approves it.',
      },
    ],
    urlLabel: 'Server URL',
    claudeCode: 'Claude Code',
    claudeDesktop: 'Claude Desktop · claude_desktop_config.json',
    toolsTitle: 'The tools it gets',
    tryTitle: 'Try it',
    tries: [
      ['List my machines and show which ones are in drift', 'list_machines, list_jobs'],
      ['What does the latest version of nginx-site do?', 'get_playbook, explain_version'],
      ['Check every role=web machine for drift', 'request_drift_check'],
      [
        'Propose adding fail2ban to the web servers',
        'generate_steps, validate_steps, open_change_request',
      ],
    ],
    triesHead: ['Prompt', 'Tools it will use'],
    errorsTitle: 'When it is refused',
    errors: [
      ['401', 'The key is wrong, revoked, or its operator is revoked. No detail is given.'],
      ['rate_limited', 'The operator’s calls per minute are spent; wait and retry.'],
      ['paused · frozen', 'An admin paused the operator or froze every operator of the workspace.'],
      [
        'ai_unassigned',
        'generate_steps and explain_version need a model assigned in the workspace.',
      ],
      [
        'policy_violation',
        'The proposed steps use a module, package or command your denylist forbids.',
      ],
    ],
    errorsHead: ['Answer', 'Meaning'],
    stopTitle: 'Stop it at any time',
    stopBody:
      'Pause the operator, revoke a key or the whole operator, or freeze every operator of the workspace from its Operators tab. The next call is refused; pending requests of a revoked operator are withdrawn.',
  },
  cli: {
    eyebrow: 'Docs · CLI',
    commandsTitle: 'Commands',
    head: ['Command', 'What it does'],
    commands: [
      [
        'scriptsh login',
        'Sign in with email and password, or --code for an emailed code; asks for a two-factor code when needed. Creates a pull token for this computer.',
      ],
      ['scriptsh logout', 'Revokes the pull token and ends the session.'],
      ['scriptsh whoami', 'Who you are signed in as.'],
      ['scriptsh workspaces', 'Your workspaces.'],
      ['scriptsh ls', 'Your playbooks.'],
      [
        'scriptsh publish FILE [--to ID]',
        'Publish a playbook from a JSON file, as a new playbook or a new version of one.',
      ],
      [
        'scriptsh pull ID [-o FILE]',
        'Fetch a version’s script and its signature, verify both, and write the script.',
      ],
      [
        'scriptsh run ID -H HOSTS | -f FILE',
        'Run a playbook on many servers over SSH in parallel, verifying the signature first.',
      ],
      ['scriptsh rollback PLAYBOOK --to N', 'Restore version N as the newest version.'],
      [
        'scriptsh key [pin --replace]',
        'Show the pinned signing key, or replace it after a rotation.',
      ],
    ],
    runTitle: 'scriptsh run',
    runHead: ['Flag', 'Meaning'],
    runFlags: [
      ['-j N', 'How many servers at once (default 10)'],
      [
        '-e NAME=value · --env-file',
        'Values for ${NAME} placeholders; they travel on stdin, never on the command line',
      ],
      ['--check', 'A drift check: change nothing, report what would change'],
      ['--sudo', 'Run the script with sudo on each server'],
      ['--report', 'Send each run’s outcome to the platform'],
      ['--log-dir DIR · -v', 'Keep each server’s output; print more'],
    ],
    runNote:
      'It uses your system ssh in batch mode, so an unknown host fails instead of prompting. Exit code 0: all ok; 3: drift found; 1: a failure or an unreachable server.',
    agentTitle: 'scriptsh agent',
    agentHead: ['Command', 'What it does'],
    agent: [
      [
        'agent install',
        'Enrol (once), pin the signing key and install a systemd unit that runs the agent as root. Needs systemd.',
      ],
      [
        'agent enroll',
        'Trade a machine token for this machine’s own credential; --name, --label k=v.',
      ],
      ['agent run', 'Run the agent in the foreground — for your own supervisor.'],
      ['agent status', 'What the agent knows: server, pinned key, playbooks, last results.'],
      ['agent facts', 'Print the facts it would report.'],
      ['agent pin --replace', 'Accept a new signing key after a rotation.'],
      ['agent uninstall', 'Stop and remove the unit and /etc/scriptsh; the state stays.'],
    ],
    agentNote:
      'Useful flags: --server, --key-id or --public-key, --token-stdin, --interval (default 5 min), --check-every, --once. HTTPS is required unless you pass --insecure for local development.',
    envTitle: 'Environment of a compiled script',
    envHead: ['Variable', 'Effect'],
    env: [
      ['SCRIPTSH_CHECK=1', 'Check mode: change nothing; exit 3 when something would change'],
      [
        'SCRIPTSH_REPORT=<api origin>',
        'Report the run’s outcome (status, step, exit code, seconds, OS)',
      ],
      [
        'SCRIPTSH_TOKEN',
        'A pull token for private playbooks; it reaches curl only through a temporary header file',
      ],
    ],
  },
}

const ru: typeof en = {
  hub: {
    eyebrow: 'Документация',
    guides: 'Руководства',
    more: 'Пригодится',
    moreItems: ['download', 'security', 'signing', 'changelog'] as const,
  },
  start: {
    eyebrow: 'Документация · Первые шаги',
    steps: [
      {
        title: 'Создайте аккаунт',
        body: 'Зарегистрируйтесь на app.script.sh — с почтой и паролем, кодом на почту или через GitHub и Google. Вы получите личное пространство и чек-лист «Первые шаги», который отмечается сам, а приложение сразу перейдёт к подключению сервера. Чтобы делить машины и политики с командой, позже создайте организацию.',
      },
      {
        title: 'Подключите сервер',
        body: 'Приложение откроет <b>«Подключите первый сервер»</b> — организация не нужна. Экран создаёт токен подключения, который действует час и подключает до пяти серверов, и показывает с ним строку установки. Выполните её на сервере от root; страница дождётся машины, заметит её за несколько секунд и подскажет, о чём спросить первым делом. Если платформа не предлагает установщик одной строкой, та же страница покажет ручной путь: положить бинарник на сервер, затем <code>scriptsh agent install … --token-stdin</code>.',
      },
      {
        title: 'Создайте первый плейбук',
        body: 'В «Плейбуках» нажмите «Новый плейбук»: начните с шаблона, опишите его ИИ или добавьте шаги сами. Публикация прогоняет проверки; не прошедший шаг показывается с причиной. Каждая публикация — новая замороженная версия.',
      },
      {
        title: 'Примените, затем проверьте дрейф',
        body: 'Из версии примените её к машинам — агент сверит подпись и отчитается о каждом шаге. Позже выберите «Проверить дрейф»: тот же скрипт запустится в режиме проверки и скажет, что изменилось бы, ничего не меняя.',
      },
      {
        title: 'Спросите ассистента',
        body: 'Приложение открывается на ассистенте. Спросите, какие машины в дрейфе, что делает версия, или попросите добавить шаг в плейбук. Если он предложит изменение, оно попадёт в «Запросы» на одобрение администратору.',
      },
    ],
    installLabel: 'шаг 2 · с вашим токеном на экране подключения',
    pullTitle: 'Без агента? Есть ссылка',
    pullBody:
      'У каждой версии есть ссылка, которую можно передать в bash на любой машине с Ubuntu, Debian или Alpine, — те же подписанные байты, без подключения. Добавьте SCRIPTSH_CHECK=1 — получится проверка дрейфа.',
    askTitle: 'Что спросить у ассистента',
    asks: [
      'Какие из моих машин в дрейфе?',
      'Объясни, что делает версия 4 плейбука nginx-site',
      'Добавь ежедневный бэкап /srv/db в плейбук db-base',
      'Какие уязвимости на web-01 можно исправить?',
    ],
  },
  mcp: {
    eyebrow: 'Документация · MCP',
    steps: [
      {
        title: 'Создайте оператора',
        body: 'В пространстве откройте вкладку «Операторы» и создайте его: имя, потолок (<code>read</code> — смотреть, <code>propose</code> — открывать запросы на изменение), по желанию селектор машин, список плейбуков и лимиты. Это могут администраторы и владельцы.',
      },
      {
        title: 'Скопируйте ключ',
        body: 'Создайте оператору ключ. Он начинается с <code>ssok_</code> и показывается один раз — храните его в хранилище секретов клиента, никогда в репозитории.',
      },
      {
        title: 'Подключите клиент',
        body: 'Укажите любому MCP-клиенту с поддержкой streamable HTTP адрес сервера и ключ как bearer-токен. Команды для Claude Code и Claude Desktop — ниже.',
      },
      {
        title: 'Спросите, затем одобрите',
        body: 'Клиент видит свои возможности как инструменты. Всё, что он предложит, приходит в «Запросы»; ничего не публикуется и не применяется, пока не одобрит человек.',
      },
    ],
    urlLabel: 'Адрес сервера',
    claudeCode: 'Claude Code',
    claudeDesktop: 'Claude Desktop · claude_desktop_config.json',
    toolsTitle: 'Какие инструменты он получает',
    tryTitle: 'Попробуйте',
    tries: [
      ['Покажи мои машины и какие из них в дрейфе', 'list_machines, list_jobs'],
      ['Что делает последняя версия nginx-site?', 'get_playbook, explain_version'],
      ['Проверь все машины role=web на дрейф', 'request_drift_check'],
      [
        'Предложи поставить fail2ban на веб-серверы',
        'generate_steps, validate_steps, open_change_request',
      ],
    ],
    triesHead: ['Запрос', 'Какие инструменты он вызовет'],
    errorsTitle: 'Когда ему отказывают',
    errors: [
      ['401', 'Ключ неверный, отозван или отозван сам оператор. Подробностей не сообщается.'],
      ['rate_limited', 'Вызовы оператора в минуту исчерпаны; подождите и повторите.'],
      [
        'paused · frozen',
        'Администратор приостановил оператора или заморозил всех операторов пространства.',
      ],
      [
        'ai_unassigned',
        'generate_steps и explain_version нужна модель, назначенная в пространстве.',
      ],
      [
        'policy_violation',
        'Предложенные шаги используют модуль, пакет или команду из вашего запретного списка.',
      ],
    ],
    errorsHead: ['Ответ', 'Что значит'],
    stopTitle: 'Остановить можно в любой момент',
    stopBody:
      'Приостановите оператора, отзовите ключ или всего оператора либо заморозьте всех операторов пространства на вкладке «Операторы». Следующий вызов будет отклонён; ожидающие запросы отозванного оператора отзываются.',
  },
  cli: {
    eyebrow: 'Документация · CLI',
    commandsTitle: 'Команды',
    head: ['Команда', 'Что делает'],
    commands: [
      [
        'scriptsh login',
        'Вход по почте и паролю или с --code по коду из письма; при необходимости спросит код второго фактора. Создаёт токен выдачи для этого компьютера.',
      ],
      ['scriptsh logout', 'Отзывает токен выдачи и завершает сессию.'],
      ['scriptsh whoami', 'Под кем вы вошли.'],
      ['scriptsh workspaces', 'Ваши пространства.'],
      ['scriptsh ls', 'Ваши плейбуки.'],
      [
        'scriptsh publish FILE [--to ID]',
        'Опубликовать плейбук из JSON-файла — как новый или как новую версию существующего.',
      ],
      [
        'scriptsh pull ID [-o FILE]',
        'Забрать скрипт версии и его подпись, проверить и записать скрипт.',
      ],
      [
        'scriptsh run ID -H HOSTS | -f FILE',
        'Запустить плейбук на многих серверах по SSH параллельно, сначала проверив подпись.',
      ],
      ['scriptsh rollback PLAYBOOK --to N', 'Восстановить версию N как новейшую.'],
      [
        'scriptsh key [pin --replace]',
        'Показать закреплённый ключ подписи или заменить его после смены.',
      ],
    ],
    runTitle: 'scriptsh run',
    runHead: ['Флаг', 'Что значит'],
    runFlags: [
      ['-j N', 'Сколько серверов одновременно (по умолчанию 10)'],
      [
        '-e NAME=value · --env-file',
        'Значения для плейсхолдеров ${NAME}; передаются через stdin, никогда в командной строке',
      ],
      ['--check', 'Проверка дрейфа: ничего не менять, сообщить, что изменилось бы'],
      ['--sudo', 'Запускать скрипт через sudo на каждом сервере'],
      ['--report', 'Отправлять итог каждого запуска на платформу'],
      ['--log-dir DIR · -v', 'Сохранять вывод каждого сервера; печатать подробнее'],
    ],
    runNote:
      'Используется ваш системный ssh в пакетном режиме, поэтому неизвестный хост приводит к ошибке, а не к вопросу. Код выхода 0 — всё хорошо; 3 — найден дрейф; 1 — ошибка или недоступный сервер.',
    agentTitle: 'scriptsh agent',
    agentHead: ['Команда', 'Что делает'],
    agent: [
      [
        'agent install',
        'Подключить машину (один раз), закрепить ключ подписи и поставить systemd-юнит, который запускает агента от root. Нужен systemd.',
      ],
      [
        'agent enroll',
        'Обменять машинный токен на собственный ключ доступа машины; --name, --label k=v.',
      ],
      ['agent run', 'Запустить агента на переднем плане — под ваш собственный супервизор.'],
      [
        'agent status',
        'Что знает агент: сервер, закреплённый ключ, плейбуки, последние результаты.',
      ],
      ['agent facts', 'Показать факты, которые он сообщил бы.'],
      ['agent pin --replace', 'Принять новый ключ подписи после смены.'],
      ['agent uninstall', 'Остановить и удалить юнит и /etc/scriptsh; состояние остаётся.'],
    ],
    agentNote:
      'Полезные флаги: --server, --key-id или --public-key, --token-stdin, --interval (по умолчанию 5 минут), --check-every, --once. Нужен HTTPS, если не передать --insecure для локальной разработки.',
    envTitle: 'Окружение скомпилированного скрипта',
    envHead: ['Переменная', 'Что делает'],
    env: [
      [
        'SCRIPTSH_CHECK=1',
        'Режим проверки: ничего не менять; код выхода 3, если что-то изменилось бы',
      ],
      ['SCRIPTSH_REPORT=<адрес API>', 'Сообщить итог запуска (статус, шаг, код выхода, время, ОС)'],
      [
        'SCRIPTSH_TOKEN',
        'Токен выдачи для приватных плейбуков; в curl он попадает только через временный файл заголовков',
      ],
    ],
  },
}

export const copy: Record<Locale, typeof en> = { en, ru }
