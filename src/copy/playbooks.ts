import type { Locale } from '../i18n/locales'

type Module = { name: string; fields: string; body: string }

const modules = (bodies: string[]): Module[] =>
  [
    ['package', 'name · state · names{apt,apk}'],
    ['directory', 'path · state · mode · owner'],
    ['file', 'path · content · mode · owner'],
    ['template', 'path · content with ${NAME}'],
    ['line_in_file', 'path · line · state'],
    ['service', 'name · state · enabled'],
    ['user', 'name · system · shell · groups'],
    ['group', 'name · system · state'],
    ['download', 'url · path · sha256'],
    ['sysctl', 'key · value'],
    ['cron', 'name · schedule · command'],
    ['assert', 'arch · commands · min_free_mb'],
    ['command', 'argv'],
    ['raw_shell', 'script'],
  ].map(([name, fields], index) => ({
    name: name ?? '',
    fields: fields ?? '',
    body: bodies[index] ?? '',
  }))

const en = {
  eyebrow: 'Playbooks and the gate',
  visualLabel: 'playbook.json — three typed steps',
  modules: {
    title: 'Fourteen modules, each with known effects',
    lead: 'A step is one of these and nothing else. Unknown fields are refused, so a model cannot slip in an option the compiler does not understand.',
    items: modules([
      'Install or remove a package; per-family names when apt and apk disagree.',
      'A directory with its mode and owner.',
      'A file with literal content — ${NAME} is written as is, never expanded.',
      'A file whose ${NAME} placeholders are filled on the machine at run time.',
      'One line present or absent in a file.',
      'Started or stopped, enabled or not — systemd or OpenRC.',
      'A user; groups are only ever added to.',
      'A group.',
      'An HTTPS download pinned by its SHA-256.',
      'A kernel setting, persisted under /etc/sysctl.d.',
      'A named cron entry; @reboot is refused.',
      'Stop before changing anything unless the machine fits.',
      'One program from an allowlist, run without a shell.',
      'A shell script. The escape hatch — see the limits below.',
    ]),
  },
  compile: {
    title: 'From a typed step to Bash',
    lead: 'The compiler owns the dangerous translation. Every step becomes an isolated, idempotent fragment that checks before it acts, so a second run changes nothing.',
    stepLabel: 'the step',
    bashLabel: 'what it compiles to · simplified',
    points: [
      {
        title: 'Guard before act',
        body: 'Each fragment first asks whether the machine already matches and leaves if it does.',
      },
      {
        title: 'Isolated',
        body: 'Each step runs in its own subshell; its context (cwd, env, umask) cannot leak into the next.',
      },
      {
        title: 'One script, three distributions',
        body: 'The script reads /etc/os-release and picks apt or apk itself; on any other system it stops before step 1.',
      },
    ],
  },
  gate: {
    title: 'The gate: checked before anyone sees it',
    lead: 'Publishing, a change request and the assistant all go through the same blocking checks. A step that fails is refused and nothing is stored.',
    steps: [
      {
        title: 'Schema',
        body: 'The payload is validated again against its module; unknown keys are an error.',
      },
      {
        title: 'Package names',
        body: 'Per target family, against the package manager’s own naming rules.',
      },
      {
        title: 'The command allowlist',
        body: '<code>command</code> may run only hostname, ldconfig, service, ss, sysctl, systemctl or update-ca-certificates.',
      },
      {
        title: 'Context and text rules',
        body: 'Environment values may only be <code>${NAME}</code> placeholders; reserved names like <code>PATH</code>, <code>LD_*</code> and <code>SCRIPTSH_*</code> are refused.',
      },
      { title: 'Compile', body: 'The steps are compiled for every target the playbook declares.' },
      { title: 'bashlex', body: 'The compiled script must parse.' },
      {
        title: 'shellcheck',
        body: '<code>shellcheck --severity=info</code> over the whole script.',
      },
      {
        title: 'Your policies',
        body: 'The workspace denylist refuses modules, installed packages or commands you forbid — at publish, and again at pull.',
      },
    ],
    reviewTitle: 'And an advisory review',
    reviewBody:
      'Every version also gets an AI risk review — info, low, medium, high or critical, with a score and findings. It never blocks a publish; a workspace can turn on an analysis gate that holds high or critical versions until an admin releases them.',
  },
  versions: {
    title: 'Versions you can trust a year later',
    points: [
      {
        icon: 'database' as const,
        title: 'Content-addressed',
        body: 'Steps are stored by their SHA-256 and deduplicated; a version is an immutable list of them.',
      },
      {
        icon: 'file' as const,
        title: 'Frozen links',
        body: 'Every publish is a new version with its own link. Editing a playbook never changes what an old link serves.',
      },
      {
        icon: 'undo' as const,
        title: 'Rollback, forward',
        body: 'Restoring an old version makes it the newest one, through the same gate, policies and approval.',
      },
      {
        icon: 'layers' as const,
        title: 'Every target',
        body: 'One version compiles to Bash, a Dockerfile, cloud-init or an Ansible play; a step a target cannot express refuses the whole target.',
      },
    ],
  },
  limits: [
    'raw_shell and command are the hole in the guarantee: the gate parses them, but cannot know what they do. Drift checks never run them. A workspace can forbid them in its denylist.',
    'The command allowlist narrows what a step can call; it is not a security boundary.',
    'Steps cannot run as another user yet (run_as is refused).',
    'Targets are Ubuntu, Debian and Alpine.',
    'A restored version is compiled by today’s compiler, so its bytes may differ from the original’s.',
    'The AI review is advice. It can miss things, and it never replaces a person’s approval.',
  ],
}

const ru: typeof en = {
  eyebrow: 'Плейбуки и проверки',
  visualLabel: 'playbook.json — три типизированных шага',
  modules: {
    title: 'Четырнадцать модулей с известными последствиями',
    lead: 'Шаг — это один из них, и ничего больше. Неизвестные поля отклоняются, так что модель не протащит параметр, которого не понимает компилятор.',
    items: modules([
      'Поставить или удалить пакет; отдельные имена, если apt и apk называют его по-разному.',
      'Каталог с правами и владельцем.',
      'Файл с буквальным содержимым — ${NAME} записывается как есть, без подстановки.',
      'Файл, в котором ${NAME} подставляются на машине во время запуска.',
      'Одна строка в файле — есть она или нет.',
      'Запущен или остановлен, в автозагрузке или нет — systemd или OpenRC.',
      'Пользователь; группы ему только добавляются.',
      'Группа.',
      'Загрузка по HTTPS, закреплённая по SHA-256.',
      'Параметр ядра, сохраняемый в /etc/sysctl.d.',
      'Именованная запись cron; @reboot запрещён.',
      'Остановиться, ничего не меняя, если машина не подходит.',
      'Одна программа из разрешённого списка, без shell.',
      'Скрипт на shell. Запасной выход — см. ограничения ниже.',
    ]),
  },
  compile: {
    title: 'Из типизированного шага — в Bash',
    lead: 'Опасный перевод делает компилятор. Каждый шаг становится изолированным идемпотентным фрагментом, который сначала проверяет, а потом действует, — повторный запуск ничего не меняет.',
    stepLabel: 'шаг',
    bashLabel: 'во что он компилируется · упрощённо',
    points: [
      {
        title: 'Сначала проверка',
        body: 'Каждый фрагмент сначала смотрит, не в нужном ли состоянии уже машина, и если да — выходит.',
      },
      {
        title: 'Изоляция',
        body: 'Каждый шаг работает в своём подпроцессе; его контекст (cwd, env, umask) не протекает в следующий.',
      },
      {
        title: 'Один скрипт на три дистрибутива',
        body: 'Скрипт читает /etc/os-release и сам выбирает apt или apk; на любой другой системе он останавливается до первого шага.',
      },
    ],
  },
  gate: {
    title: 'Проверки — до того, как шаг кто-то увидит',
    lead: 'Публикация, запрос на изменение и ассистент проходят одни и те же блокирующие проверки. Не прошедший шаг отклоняется, и ничего не сохраняется.',
    steps: [
      {
        title: 'Схема',
        body: 'Содержимое шага ещё раз проверяется по его модулю; неизвестные ключи — ошибка.',
      },
      {
        title: 'Имена пакетов',
        body: 'Для каждого семейства целей — по правилам имён его пакетного менеджера.',
      },
      {
        title: 'Разрешённые команды',
        body: '<code>command</code> может запускать только hostname, ldconfig, service, ss, sysctl, systemctl и update-ca-certificates.',
      },
      {
        title: 'Контекст и текст',
        body: 'Значения переменных окружения — только плейсхолдеры <code>${NAME}</code>; зарезервированные имена вроде <code>PATH</code>, <code>LD_*</code> и <code>SCRIPTSH_*</code> запрещены.',
      },
      { title: 'Компиляция', body: 'Шаги компилируются для каждой цели, объявленной в плейбуке.' },
      { title: 'bashlex', body: 'Скомпилированный скрипт должен разбираться.' },
      {
        title: 'shellcheck',
        body: '<code>shellcheck --severity=info</code> по всему скрипту.',
      },
      {
        title: 'Ваши политики',
        body: 'Запретный список пространства отклоняет модули, пакеты и команды, которые вы запретили, — при публикации и ещё раз при выдаче.',
      },
    ],
    reviewTitle: 'И рекомендательный разбор',
    reviewBody:
      'Каждую версию дополнительно разбирает ИИ: info, low, medium, high или critical, с оценкой и находками. Публикацию он не блокирует; пространство может включить шлюз разбора, который задерживает версии уровня high и critical, пока их не отпустит администратор.',
  },
  versions: {
    title: 'Версиям можно верить и через год',
    points: [
      {
        icon: 'database' as const,
        title: 'Адресация по содержимому',
        body: 'Шаги хранятся по SHA-256 без дублей; версия — неизменяемый список из них.',
      },
      {
        icon: 'file' as const,
        title: 'Замороженные ссылки',
        body: 'Каждая публикация — новая версия со своей ссылкой. Правка плейбука не меняет то, что выдаёт старая ссылка.',
      },
      {
        icon: 'undo' as const,
        title: 'Откат вперёд',
        body: 'Восстановленная старая версия становится новейшей — через те же проверки, политики и одобрение.',
      },
      {
        icon: 'layers' as const,
        title: 'Любой формат',
        body: 'Одна версия компилируется в Bash, Dockerfile, cloud-init или Ansible; шаг, который формат не умеет выразить, отменяет весь формат.',
      },
    ],
  },
  limits: [
    'raw_shell и command — дыра в гарантии: проверки их разбирают, но не могут знать, что они сделают. Проверка дрейфа их никогда не запускает. Пространство может запретить их в запретном списке.',
    'Список разрешённых команд сужает, что может вызвать шаг, но это не граница безопасности.',
    'Запускать шаги от имени другого пользователя пока нельзя (run_as отклоняется).',
    'Цели — Ubuntu, Debian и Alpine.',
    'Восстановленную версию собирает сегодняшний компилятор, поэтому её байты могут отличаться от исходных.',
    'Разбор ИИ — совет. Он может что-то пропустить и никогда не заменяет одобрение человека.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
