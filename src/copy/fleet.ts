import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Fleet and the agent',
  visual: {
    label: 'The Fleet page: four machines with their labels, systems and last job',
    title: 'Fleet',
    online: 'online',
    columns: ['Machine', 'Labels', 'System', 'Last job'],
    clean: 'clean',
    drift: 'drift',
    applied: 'applied',
  },
  enrol: {
    title: 'One command enrols a server',
    lead: 'The app gives you a token and one line; the server trades the token once for a credential of its own. For a whole fleet, admins can also make long-lived machine tokens on the Fleet page.',
    steps: [
      {
        title: 'Connect your first server',
        body: 'Right after sign-up — in a personal workspace too — the app opens this screen. It mints an onboarding token that works for one hour and connects up to five servers, and shows the install line with it.',
      },
      {
        title: 'The install line, as root',
        body: 'It downloads scriptsh, checks the SHA-256 against a pinned value and runs <code>scriptsh agent install</code>. <a href="DOWNLOAD">What it does, step by step</a>.',
      },
      {
        title: 'A credential per machine',
        body: 'Enrolment gives the server its own <code>ssmc_…</code> credential, kept 0600 in its state. One server is one row, revocable on its own.',
      },
      {
        title: 'It appears with its facts',
        body: 'A systemd unit starts the agent. The Connect screen notices the machine within seconds, shows what it is and suggests a first thing to ask the assistant.',
      },
    ],
  },
  facts: {
    title: 'What the agent reports — and nothing else',
    lead: 'Facts are collected in Go from the system’s own files and package managers. Only the latest set is kept.',
    cardTitle: 'web-01 · facts',
    items: [
      ['Host', 'web-01'],
      ['System', 'Debian GNU/Linux 12 · kernel 6.1'],
      ['Architecture', 'amd64 · 2 CPUs'],
      ['Memory', '3.8 GiB'],
      ['Filesystems', '/ 40 GiB · 28 GiB free'],
      ['Packages', '412 installed (apt)'],
      ['Services', '38 · 24 active'],
      ['Uptime', '14 days'],
    ],
    collected: [
      'Host name, OS id, version and name, kernel, architecture, CPUs and memory',
      'Up to 20 real filesystems with size and free space',
      'Installed packages from apt or apk (up to 10,000)',
      'Up to 1,000 services, with active and enabled state',
      'Uptime and when the facts were collected',
    ],
    never:
      'Never collected: environment variables, users, files, processes, command lines, or any address other than the one the request came from.',
    heartbeat:
      'The agent checks in at most every 20 seconds; a machine seen in the last 15 minutes is online.',
  },
  labels: {
    title: 'Labels and selectors',
    body: 'Every machine carries up to 20 labels like role=web or env=prod. A selector such as role=web,env=prod matches machines that have all of them — that is how a job, an operator or a change request names its targets.',
  },
  jobs: {
    title: 'Jobs: apply or check, nothing else',
    lead: 'The agent takes work over an outbound long poll. It never listens on a port, so nothing on the internet can reach it.',
    points: [
      {
        icon: 'zap' as const,
        title: 'Two kinds',
        body: 'Apply a version (needs manage rights) or check it for drift (needs edit). A selector is expanded once, when the job is dispatched.',
      },
      {
        icon: 'signature' as const,
        title: 'Signed and bound',
        body: 'Each job is signed for one machine with a deadline, and the script it runs is verified like any other.',
      },
      {
        icon: 'server' as const,
        title: 'One at a time',
        body: 'A machine runs one job at a time. Jobs move from queued to running to finished, cancelled or expired.',
      },
      {
        icon: 'eye' as const,
        title: 'A result per step',
        body: 'ok, changed, ran, drift, unchecked or failed, with seconds — and the last 256 KiB of the log for people with manage rights.',
      },
    ],
    resultLabel: 'job 7c1e9a · apply · web-03',
  },
  history: {
    title: 'Run history and vulnerabilities',
    points: [
      {
        title: 'Run history',
        body: 'A script run with SCRIPTSH_REPORT reports its outcome: status, step, exit code, seconds and OS — no host name, environment or output.',
      },
      {
        title: 'Vulnerabilities',
        body: 'Reports carry the packages a playbook installs; a job every 15 minutes looks them up in OSV, sending only distribution, package and version.',
      },
      {
        title: 'Kept for',
        body: 'Jobs and their logs 90 days, the last 100 run reports per version, and only the latest facts per machine.',
      },
    ],
  },
  limits: [
    'The agent service needs systemd. On Alpine with OpenRC, playbooks still run (with scriptsh run over SSH or the pull link), but the agent does not install as a service yet.',
    'Linux only, amd64 and arm64.',
    'A machine pulls as the token that enrolled it: revoking that token switches off every machine it enrolled.',
    'Facts have no history: you see the latest set, not how it changed.',
    'The install line puts the token in the process list and shell history while it runs. The security page says what that exposes and how it is bounded.',
  ],
}

const ru: typeof en = {
  eyebrow: 'Парк и агент',
  visual: {
    label: 'Страница «Парк»: четыре машины с метками, системами и последним заданием',
    title: 'Парк',
    online: 'в сети',
    columns: ['Машина', 'Метки', 'Система', 'Последнее задание'],
    clean: 'чисто',
    drift: 'дрейф',
    applied: 'применено',
  },
  enrol: {
    title: 'Сервер подключается одной командой',
    lead: 'Приложение даёт токен и одну строку; сервер один раз обменивает токен на собственный ключ доступа. Для целого парка администраторы могут создать и долгоживущие машинные токены на странице «Парк».',
    steps: [
      {
        title: '«Подключите первый сервер»',
        body: 'Сразу после регистрации — и в личном пространстве тоже — приложение открывает этот экран. Он создаёт токен подключения, который действует час и подключает до пяти серверов, и показывает с ним строку установки.',
      },
      {
        title: 'Строка установки от root',
        body: 'Скачивает scriptsh, сверяет SHA-256 с закреплённым значением и запускает <code>scriptsh agent install</code>. <a href="DOWNLOAD">Что она делает, по шагам</a>.',
      },
      {
        title: 'Свой ключ у каждой машины',
        body: 'При подключении сервер получает собственный ключ доступа <code>ssmc_…</code> с правами 0600 в своём состоянии. Один сервер — одна строка, отзываемая отдельно.',
      },
      {
        title: 'Он появляется вместе с фактами',
        body: 'systemd-юнит запускает агента. Экран подключения замечает машину за несколько секунд, показывает, что это за сервер, и подсказывает, о чём спросить ассистента первым делом.',
      },
    ],
  },
  facts: {
    title: 'Что сообщает агент — и ничего больше',
    lead: 'Факты собираются кодом на Go из системных файлов и пакетных менеджеров. Хранится только последний набор.',
    cardTitle: 'web-01 · факты',
    items: [
      ['Хост', 'web-01'],
      ['Система', 'Debian GNU/Linux 12 · ядро 6.1'],
      ['Архитектура', 'amd64 · 2 CPU'],
      ['Память', '3,8 ГиБ'],
      ['Файловые системы', '/ 40 ГиБ · свободно 28 ГиБ'],
      ['Пакеты', '412 установлено (apt)'],
      ['Сервисы', '38 · 24 активны'],
      ['Аптайм', '14 дней'],
    ],
    collected: [
      'Имя хоста, идентификатор, версия и название ОС, ядро, архитектура, CPU и память',
      'До 20 настоящих файловых систем с размером и свободным местом',
      'Установленные пакеты из apt или apk (до 10 000)',
      'До 1 000 сервисов — активен ли и в автозагрузке ли',
      'Аптайм и время сбора фактов',
    ],
    never:
      'Никогда не собирается: переменные окружения, пользователи, файлы, процессы, командные строки и любые адреса, кроме того, с которого пришёл запрос.',
    heartbeat:
      'Агент отмечается не чаще раза в 20 секунд; машина, которую видели за последние 15 минут, — в сети.',
  },
  labels: {
    title: 'Метки и селекторы',
    body: 'У каждой машины до 20 меток вида role=web или env=prod. Селектор вроде role=web,env=prod выбирает машины, у которых есть все эти метки, — так задание, оператор или запрос на изменение называют свои цели.',
  },
  jobs: {
    title: 'Задания: применить или проверить — и всё',
    lead: 'Агент забирает работу через исходящий long poll. Он никогда не слушает порт, поэтому из интернета до него не достучаться.',
    points: [
      {
        icon: 'zap' as const,
        title: 'Два вида',
        body: 'Применить версию (нужны права управления) или проверить её на дрейф (нужны права редактирования). Селектор раскрывается один раз — при отправке задания.',
      },
      {
        icon: 'signature' as const,
        title: 'Подписаны и привязаны',
        body: 'Каждое задание подписано для одной машины со сроком, а скрипт, который оно запускает, проверяется как любой другой.',
      },
      {
        icon: 'server' as const,
        title: 'По одному',
        body: 'Машина выполняет одно задание за раз. Статусы: в очереди, выполняется, завершено, отменено или истекло.',
      },
      {
        icon: 'eye' as const,
        title: 'Результат по каждому шагу',
        body: 'ok, changed, ran, drift, unchecked или failed, со временем — и последние 256 КиБ лога для тех, у кого есть права управления.',
      },
    ],
    resultLabel: 'задание 7c1e9a · apply · web-03',
  },
  history: {
    title: 'История запусков и уязвимости',
    points: [
      {
        title: 'История запусков',
        body: 'Скрипт, запущенный с SCRIPTSH_REPORT, сообщает итог: статус, шаг, код выхода, время и ОС — без имени хоста, окружения и вывода.',
      },
      {
        title: 'Уязвимости',
        body: 'В отчётах есть пакеты, которые ставит плейбук; раз в 15 минут они проверяются по OSV — туда уходят только дистрибутив, пакет и версия.',
      },
      {
        title: 'Сколько хранится',
        body: 'Задания и их логи — 90 дней, последние 100 отчётов на версию и только последние факты о машине.',
      },
    ],
  },
  limits: [
    'Сервису агента нужен systemd. На Alpine с OpenRC плейбуки по-прежнему работают (через scriptsh run по SSH или ссылку на версию), но как сервис агент пока не ставится.',
    'Только Linux, amd64 и arm64.',
    'Машина получает скрипты от имени токена, которым её подключили: отзыв этого токена отключает все подключённые им машины.',
    'У фактов нет истории: виден последний набор, а не то, как он менялся.',
    'Пока работает строка установки, токен виден в списке процессов и в истории shell. Что это раскрывает и чем ограничено — на странице безопасности.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
