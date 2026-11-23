import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Download',
  placeholder:
    'Placeholder: no release is published yet. The version and checksums below come from one data file and are filled in when the first release ships.',
  version: 'Version',
  published: 'Published',
  platforms: 'Platforms',
  platformsValue: 'Linux · amd64, arm64',
  openApp: 'Connect a server in the app',
  releaseNotes: 'Release notes',
  install: {
    title: 'Install the agent with one line',
    lead: 'The app’s Connect your first server screen shows this line with a one-hour onboarding token — in a personal workspace too. Run it as root on the server.',
    label: 'on the server, as root',
    stepsTitle: 'What the installer does, in order',
    steps: [
      {
        title: 'Checks before it touches anything',
        body: 'The only argument is <code>--token ssmt_…</code>. It refuses to run unless it is root, on Linux, on 64-bit amd64 or arm64, with systemd and <code>sha256sum</code> present.',
      },
      {
        title: 'Downloads one binary',
        body: 'Fetches <code>scriptsh-linux-&lt;arch&gt;</code> of the pinned version from GitHub Releases, over HTTPS only (TLS 1.2+, no redirect to plain HTTP), into a temporary file.',
      },
      {
        title: 'Refuses it unless the hash matches',
        body: 'Compares its SHA-256 with the value pinned in the script itself, which our API serves — a second channel, independent of the release host. A mismatch installs nothing.',
      },
      {
        title: 'Installs it',
        body: 'Copies it to <code>/usr/local/bin/scriptsh</code> with mode <code>0755</code> through an atomic rename.',
      },
      {
        title: 'Enrols the server',
        body: 'Runs <code>scriptsh agent install --server … --key-id … --token-stdin</code>: the token goes in on a pipe, never as an argument. The machine gets its own credential, the signing key is pinned by its id (no trust on first use), and a systemd unit starts the agent.',
      },
    ],
    safety:
      'The whole script is one function called on its last line, so a download cut anywhere runs nothing. Every value placed into it is checked against a strict pattern first.',
  },
  manual: {
    title: 'Manual download',
    lead: 'Prefer to read the binary before it runs? Download it, verify it, then connect it by hand. The Connect screen shows the same two steps, with your token and key id, when a server does not offer the one-line installer.',
    file: 'File',
    arch: 'Architecture',
    checksum: 'SHA-256',
    enrolTitle: 'Then enrol the server',
    enrolLead:
      'agent install asks for the machine token, pins the signing key by its id and writes a systemd unit. It needs systemd; elsewhere, run scriptsh agent run under your own supervisor.',
  },
  verify: {
    title: 'Verify what you downloaded',
    lead: 'Two independent checks: the checksum says the bytes are the ones published; the build attestation says GitHub Actions built them from the script-sh/cli source.',
    checksumTitle: '1 · The checksum',
    checksumBody:
      'SHA256SUMS lists both binaries. sha256sum --check reads it and checks the files you have.',
    attestationTitle: '2 · The build attestation',
    attestationBody:
      'Every release binary carries a GitHub artifact attestation. The gh CLI checks that it was built by the release workflow of script-sh/cli.',
    note: 'The attestation is for people. The one-line installer relies on the SHA-256 pinned by our API instead; that pin is taken from a release only after the attestation verifies.',
  },
  upgrade: {
    title: 'Upgrade and remove',
    items: [
      {
        title: 'Upgrade',
        body: 'Replace /usr/local/bin/scriptsh with a newer verified binary, then systemctl restart scriptsh-agent. The state, the pinned key and the machine credential stay.',
      },
      {
        title: 'Remove',
        body: 'scriptsh agent uninstall stops and removes the systemd unit and /etc/scriptsh. The state in /var/lib/scriptsh is kept; delete it yourself if you want it gone, and revoke the machine in Fleet.',
      },
      {
        title: 'Source',
        body: 'The CLI and the agent are open source, so you can read exactly what runs on your servers and build it yourself.',
      },
    ],
  },
}

const ru: typeof en = {
  eyebrow: 'Скачать',
  placeholder:
    'Заглушка: релиза ещё нет. Версия и контрольные суммы ниже берутся из одного файла данных и подставятся, когда выйдет первый релиз.',
  version: 'Версия',
  published: 'Дата',
  platforms: 'Платформы',
  platformsValue: 'Linux · amd64, arm64',
  openApp: 'Подключить сервер в приложении',
  releaseNotes: 'Заметки к релизу',
  install: {
    title: 'Агент ставится одной строкой',
    lead: 'Экран «Подключите первый сервер» в приложении показывает эту строку с токеном подключения на один час — и в личном пространстве тоже. Выполните её на сервере от root.',
    label: 'на сервере, от root',
    stepsTitle: 'Что делает установщик, по порядку',
    steps: [
      {
        title: 'Проверяет, прежде чем что-то трогать',
        body: 'Единственный аргумент — <code>--token ssmt_…</code>. Откажется работать, если запущен не от root, не на Linux, не на 64-битном amd64 или arm64, без systemd или без <code>sha256sum</code>.',
      },
      {
        title: 'Скачивает один бинарник',
        body: 'Забирает <code>scriptsh-linux-&lt;arch&gt;</code> закреплённой версии из GitHub Releases — только по HTTPS (TLS 1.2+, без перенаправлений на обычный HTTP) — во временный файл.',
      },
      {
        title: 'Отказывается от него, если хеш не сошёлся',
        body: 'Сравнивает SHA-256 со значением, вшитым в сам скрипт, — его отдаёт наш API, то есть второй канал, независимый от хостинга релизов. При несовпадении не ставится ничего.',
      },
      {
        title: 'Устанавливает',
        body: 'Кладёт его в <code>/usr/local/bin/scriptsh</code> с правами <code>0755</code> через атомарное переименование.',
      },
      {
        title: 'Подключает сервер',
        body: 'Запускает <code>scriptsh agent install --server … --key-id … --token-stdin</code>: токен передаётся через канал, а не аргументом. Машина получает собственный ключ доступа, ключ подписи закрепляется по идентификатору (без доверия при первом подключении), а systemd-юнит запускает агента.',
      },
    ],
    safety:
      'Весь скрипт — одна функция, которая вызывается последней строкой, поэтому оборванная на любом месте загрузка ничего не выполнит. Каждое подставляемое в него значение сначала проверяется строгим шаблоном.',
  },
  manual: {
    title: 'Ручная загрузка',
    lead: 'Хотите посмотреть на бинарник, прежде чем запускать? Скачайте, проверьте и подключите вручную. Экран подключения показывает те же два шага с вашим токеном и идентификатором ключа, если сервер не предлагает установщик одной строкой.',
    file: 'Файл',
    arch: 'Архитектура',
    checksum: 'SHA-256',
    enrolTitle: 'Затем подключите сервер',
    enrolLead:
      'agent install спросит машинный токен, закрепит ключ подписи по идентификатору и создаст systemd-юнит. Ему нужен systemd; без него запускайте scriptsh agent run под своим супервизором.',
  },
  verify: {
    title: 'Проверьте, что скачали',
    lead: 'Две независимые проверки: контрольная сумма подтверждает, что байты те самые, что опубликованы, а аттестация сборки — что их собрал GitHub Actions из исходников script-sh/cli.',
    checksumTitle: '1 · Контрольная сумма',
    checksumBody:
      'В SHA256SUMS перечислены оба бинарника. sha256sum --check прочитает файл и проверит те, что у вас есть.',
    attestationTitle: '2 · Аттестация сборки',
    attestationBody:
      'У каждого бинарника релиза есть аттестация артефакта GitHub. gh проверит, что его собрал релизный workflow репозитория script-sh/cli.',
    note: 'Аттестация — для людей. Установщик одной строкой опирается на SHA-256, закреплённый нашим API; этот хеш берётся из релиза только после того, как аттестация прошла проверку.',
  },
  upgrade: {
    title: 'Обновление и удаление',
    items: [
      {
        title: 'Обновить',
        body: 'Замените /usr/local/bin/scriptsh более новым проверенным бинарником и выполните systemctl restart scriptsh-agent. Состояние, закреплённый ключ и ключ доступа машины сохранятся.',
      },
      {
        title: 'Удалить',
        body: 'scriptsh agent uninstall остановит и удалит systemd-юнит и /etc/scriptsh. Состояние в /var/lib/scriptsh остаётся — удалите его сами, если нужно, и отзовите машину в «Парке».',
      },
      {
        title: 'Исходники',
        body: 'CLI и агент открыты: можно прочитать, что именно работает на ваших серверах, и собрать его самому.',
      },
    ],
  },
}

export const copy: Record<Locale, typeof en> = { en, ru }
