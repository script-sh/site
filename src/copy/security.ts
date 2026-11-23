import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Security',
  visual: {
    label: 'Summary: what the agent on a server can and cannot do',
    can: 'The agent can',
    canItems: [
      'apply a signed, approved version',
      'check for drift, changing nothing',
      'report facts and step results',
    ],
    cannot: 'The agent cannot',
    cannotItems: [
      'run a command sent as text',
      'run bytes whose signature or hash fails',
      'accept a new signing key silently',
      'be reached: it listens on no port',
    ],
  },
  threats: {
    title: 'The threat model on one page',
    lead: 'What we defend against, what stops it, and what remains. The last column is the part most pages leave out.',
    head: ['Threat', 'What stops it', 'What remains'],
    rows: [
      [
        'A model goes wrong — a bad answer or a prompt injection in the assistant or an MCP client',
        'It can only propose typed steps. The gate and your denylist refuse what fails; an admin approves what is left; its ceiling, scope and limits bound the rest.',
        'A person can approve a bad change. The steps, the explanation and the risk review are shown first so they approve consequences, not code.',
      ],
      [
        'An operator key leaks',
        'The key carries its operator’s ceiling, scope and limits. Pause, revoke or freeze, and the next call is refused. Every call is logged.',
        'Until it is revoked, the key can read what its scope allows and open change requests — which still need approval.',
      ],
      [
        'The install token leaks (from ps, sudo’s log or shell history)',
        'An onboarding token that enrolled nothing dies an hour after it was made and enrols at most five machines. The installer never echoes, exports or writes it.',
        'A token that did enrol a machine stays a read credential for every playbook of the workspace until revoked — and revoking it also stops its machines.',
      ],
      [
        'A script is altered between the platform and the server',
        'The agent verifies an Ed25519 signature and the SHA-256 of the bytes with a key it pinned, before anything runs.',
        'Signing v2 makes an attacker who can write to our database much weaker, but does not stop one completely.',
      ],
      [
        'The scriptsh binary is altered',
        'The installer refuses a download whose SHA-256 differs from the value our API pins; releases carry build attestations you can verify.',
        'The pinned hash is as trustworthy as our API and the release process behind it.',
      ],
      [
        'The platform’s signing key is stolen',
        'It is mounted only into the API and the worker. A key rotation is loud: agents refuse a new key until a person re-pins it.',
        'Whoever holds the key can sign scripts the agents will accept.',
      ],
      [
        'An account is taken over',
        'Two-factor sign-in, recovery codes, a session list with per-device revocation, re-authentication before sign-in methods change, and four-eyes for organisations.',
        'One admin of a workspace without four-eyes can approve alone.',
      ],
    ],
  },
  agent: {
    title: 'The agent, precisely',
    lead: 'scriptsh agent is a small open-source Go program. It runs as root, because playbooks install packages and manage services — which is exactly why what it will run is so narrow.',
    points: [
      {
        icon: 'zap' as const,
        title: 'It pulls, nothing pushes',
        body: 'Work arrives over an outbound long poll. The agent opens no port and accepts no connection.',
      },
      {
        icon: 'signature' as const,
        title: 'Only signed jobs',
        body: 'A job must be signed for this machine, before its deadline. The script it runs must be signed, match its SHA-256, belong to the right playbook and not be older than the last one.',
      },
      {
        icon: 'key' as const,
        title: 'One pinned key',
        body: 'The key is pinned at install by its id. A different key stops the agent from running anything until a person replaces the pin.',
      },
      {
        icon: 'lock' as const,
        title: 'Its own credential',
        body: 'Each machine has its own credential, kept 0600 in its state and never passed into a step’s environment.',
      },
    ],
    more: 'How signing works',
  },
  chain: {
    title: 'The signing chain',
    nodes: [
      { label: 'Typed steps', detail: 'content-addressed' },
      { label: 'Gate', detail: 'blocking checks' },
      { label: 'Approval', detail: 'a person, or two' },
      { label: 'Signature', detail: 'Ed25519, once' },
      { label: 'Agent', detail: 'verifies, then runs' },
      { label: 'Report', detail: 'per step' },
    ],
  },
  stored: {
    title: 'What we store, and for how long',
    lead: 'The numbers below are the ones the code enforces.',
    head: ['Data', 'Kept'],
    rows: [
      ['Machine facts', 'The latest set only, no history'],
      [
        'Pull events (who fetched which version)',
        '90 days; for an anonymous pull of a public playbook, only the /24 or /48 network',
      ],
      ['Jobs and their logs', '90 days; logs capped at the last 256 KiB'],
      ['Run reports', 'The last 100 per version'],
      ['Assistant chats', '90 days; admins cannot read members’ chats'],
      ['Dictated audio', 'Not stored'],
      ['Operator events (calls, outcomes — no inputs or outputs)', '365 days'],
      ['Workspace activity log (admin changes)', '1 year'],
      ['AI explanations of versions', 'Cached 30 days, never in the database'],
      ['A deleted organisation', 'Purged after 30 days'],
    ],
  },
  secrets: {
    title: 'Secrets',
    points: [
      {
        title: 'Never in a playbook',
        body: 'Steps carry ${NAME} placeholders. The values are supplied on the machine at run time; an unset one stops the run.',
      },
      {
        title: 'Sealed at rest',
        body: 'AI provider keys and two-factor secrets are sealed with AES-GCM and never returned. Machine tokens, machine credentials and operator keys are shown once and stored only as SHA-256 hashes.',
      },
      {
        title: 'Never to a model',
        body: 'The assistant sees steps and facts, never the values of your variables.',
      },
    ],
  },
  signin: {
    title: 'Signing in',
    items: [
      'Passwords hashed with bcrypt, emailed six-digit codes, or GitHub and Google',
      'Two-factor with an authenticator app (TOTP); each code works once; ten recovery codes',
      'Short-lived access tokens; refresh tokens rotate, and a replayed one is detected',
      'A list of your sessions, each revocable; re-authentication before sign-in methods change',
      'Personal access tokens open pull links only and are never API credentials; finer scopes are not built yet',
    ],
  },
  limits: [
    'raw_shell and command are the hole in the guarantee: the gate can parse them but not know what they do. Forbid them in your workspace denylist if you can.',
    'The command allowlist narrows what a step may call; it is not a security boundary.',
    'A signature proves the bytes passed this platform’s gate and approval, not who wrote the steps.',
    'The agent runs as root.',
    'The install line exposes its token while it runs (above). Exchanging a one-time code or reading the token from the terminal would remove that; neither is built.',
  ],
  report: {
    title: 'Report a vulnerability',
    body: 'Write to security@script.sh with what you found, how to reproduce it and what it lets an attacker do. Please give us a chance to fix it before you publish. We read every report and answer from a person.',
    mail: 'security@script.sh',
    txt: 'security.txt',
  },
}

const ru: typeof en = {
  eyebrow: 'Безопасность',
  visual: {
    label: 'Кратко: что агент на сервере может и чего не может',
    can: 'Агент может',
    canItems: [
      'применить подписанную одобренную версию',
      'проверить дрейф, ничего не меняя',
      'сообщить факты и итоги шагов',
    ],
    cannot: 'Агент не может',
    cannotItems: [
      'выполнить команду, присланную текстом',
      'запустить байты, у которых не сошлась подпись или хеш',
      'молча принять новый ключ подписи',
      'принять входящее подключение: он не слушает порты',
    ],
  },
  threats: {
    title: 'Модель угроз на одной странице',
    lead: 'От чего мы защищаемся, что это останавливает и что остаётся. Последнюю колонку большинство страниц не пишут.',
    head: ['Угроза', 'Что её останавливает', 'Что остаётся'],
    rows: [
      [
        'Модель ошибается — плохой ответ или prompt injection в ассистенте или MCP-клиенте',
        'Она может только предложить типизированные шаги. Проверки и ваш запретный список отсекают то, что не прошло; остальное одобряет администратор; потолок, область и лимиты ограничивают прочее.',
        'Человек может одобрить плохое изменение. Поэтому сначала показываются шаги, объяснение и разбор рисков — одобряются последствия, а не код.',
      ],
      [
        'Утёк ключ оператора',
        'У ключа потолок, область и лимиты его оператора. Пауза, отзыв или заморозка — и следующий вызов отклонён. Каждый вызов записан.',
        'Пока ключ не отозван, он может читать в пределах области и открывать запросы на изменение — которые всё равно нужно одобрить.',
      ],
      [
        'Утёк токен установки (из ps, лога sudo или истории shell)',
        'Токен подключения, который никого не подключил, умирает через час после создания и подключает не больше пяти машин. Установщик его не выводит, не экспортирует и не записывает.',
        'Токен, который уже подключил машину, остаётся ключом на чтение всех плейбуков пространства, пока его не отзовут, — а отзыв останавливает и его машины.',
      ],
      [
        'Скрипт подменили по пути от платформы к серверу',
        'Агент проверяет подпись Ed25519 и SHA-256 байтов закреплённым ключом до того, как что-то выполнится.',
        'Подпись v2 сильно ослабляет атакующего, который может писать в нашу базу, но полностью его не останавливает.',
      ],
      [
        'Подменили бинарник scriptsh',
        'Установщик отвергает загрузку, SHA-256 которой не совпадает со значением, закреплённым нашим API; у релизов есть аттестации сборки, которые можно проверить.',
        'Закреплённый хеш надёжен ровно настолько, насколько надёжны наш API и процесс релиза за ним.',
      ],
      [
        'Украли ключ подписи платформы',
        'Он смонтирован только в API и воркер. Смена ключа громкая: агенты отвергают новый ключ, пока человек его не закрепит.',
        'Тот, у кого ключ, может подписывать скрипты, которые агенты примут.',
      ],
      [
        'Захватили аккаунт',
        'Двухфакторный вход, коды восстановления, список сессий с отзывом по устройству, повторный вход перед сменой способов входа и принцип четырёх глаз для организаций.',
        'Один администратор пространства без четырёх глаз может одобрить в одиночку.',
      ],
    ],
  },
  agent: {
    title: 'Агент — точно',
    lead: 'scriptsh agent — небольшая программа на Go с открытым кодом. Она работает от root, потому что плейбуки ставят пакеты и управляют сервисами, — именно поэтому то, что она согласится выполнить, так узко.',
    points: [
      {
        icon: 'zap' as const,
        title: 'Он забирает, никто не толкает',
        body: 'Работа приходит через исходящий long poll. Агент не открывает портов и не принимает подключений.',
      },
      {
        icon: 'signature' as const,
        title: 'Только подписанные задания',
        body: 'Задание должно быть подписано для этой машины и не просрочено. Его скрипт должен быть подписан, совпадать по SHA-256, принадлежать нужному плейбуку и быть не старше последнего.',
      },
      {
        icon: 'key' as const,
        title: 'Один закреплённый ключ',
        body: 'Ключ закрепляется при установке по идентификатору. Другой ключ останавливает агента, пока человек не заменит закрепление.',
      },
      {
        icon: 'lock' as const,
        title: 'Свой ключ доступа',
        body: 'У каждой машины свой ключ доступа с правами 0600 в её состоянии; в окружение шагов он никогда не попадает.',
      },
    ],
    more: 'Как устроена подпись',
  },
  chain: {
    title: 'Цепочка подписи',
    nodes: [
      { label: 'Шаги', detail: 'адресация по содержимому' },
      { label: 'Проверки', detail: 'блокирующие' },
      { label: 'Одобрение', detail: 'один человек или двое' },
      { label: 'Подпись', detail: 'Ed25519, один раз' },
      { label: 'Агент', detail: 'сверяет, потом запускает' },
      { label: 'Отчёт', detail: 'по шагам' },
    ],
  },
  stored: {
    title: 'Что мы храним и сколько',
    lead: 'Цифры ниже — те, что обеспечивает код.',
    head: ['Данные', 'Срок'],
    rows: [
      ['Факты о машинах', 'Только последний набор, без истории'],
      [
        'События выдачи (кто какую версию забрал)',
        '90 дней; для анонимной выдачи публичного плейбука — только сеть /24 или /48',
      ],
      ['Задания и их логи', '90 дней; от лога — последние 256 КиБ'],
      ['Отчёты о запусках', 'Последние 100 на версию'],
      ['Чаты с ассистентом', '90 дней; администраторы не читают чаты участников'],
      ['Голосовые записи', 'Не хранятся'],
      ['События операторов (вызовы и итоги — без входов и выходов)', '365 дней'],
      ['Журнал пространства (действия администраторов)', '1 год'],
      ['Объяснения версий от ИИ', 'Кэш на 30 дней, не в базе'],
      ['Удалённая организация', 'Стирается через 30 дней'],
    ],
  },
  secrets: {
    title: 'Секреты',
    points: [
      {
        title: 'Никогда в плейбуке',
        body: 'В шагах — плейсхолдеры ${NAME}. Значения подставляются на машине во время запуска; незаданное останавливает запуск.',
      },
      {
        title: 'Запечатаны в хранилище',
        body: 'Ключи ИИ-провайдеров и секреты двухфакторного входа запечатаны AES-GCM и никогда не возвращаются. Машинные токены, ключи доступа машин и ключи операторов показываются один раз и хранятся только как хеши SHA-256.',
      },
      {
        title: 'Никогда — модели',
        body: 'Ассистент видит шаги и факты, но не значения ваших переменных.',
      },
    ],
  },
  signin: {
    title: 'Вход',
    items: [
      'Пароли — bcrypt, одноразовые коды на почту или GitHub и Google',
      'Двухфакторный вход через приложение-аутентификатор (TOTP); каждый код — один раз; десять кодов восстановления',
      'Короткоживущие токены доступа; refresh-токены ротируются, повторное использование обнаруживается',
      'Список сессий с отзывом каждой; повторный вход перед сменой способов входа',
      'Личные токены открывают только ссылки на версии и никогда не дают доступа к API; более тонких прав пока нет',
    ],
  },
  limits: [
    'raw_shell и command — дыра в гарантии: проверки их разбирают, но не знают, что они сделают. Если можете, запретите их в запретном списке пространства.',
    'Список разрешённых команд сужает, что может вызвать шаг, но это не граница безопасности.',
    'Подпись доказывает, что байты прошли проверки и одобрение платформы, а не кто написал шаги.',
    'Агент работает от root.',
    'Строка установки раскрывает свой токен, пока работает (см. выше). Обмен одноразового кода или чтение токена из терминала это устранили бы — ни то, ни другое пока не сделано.',
  ],
  report: {
    title: 'Сообщить об уязвимости',
    body: 'Напишите на security@script.sh: что нашли, как воспроизвести и что это даёт атакующему. Пожалуйста, дайте нам исправить, прежде чем публиковать. Мы читаем каждое сообщение, и отвечает человек.',
    mail: 'security@script.sh',
    txt: 'security.txt',
  },
}

export const copy: Record<Locale, typeof en> = { en, ru }
