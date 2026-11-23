import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Change requests and four-eyes',
  visual: {
    label: 'The Requests inbox with four change requests in different states',
    title: 'Requests',
    tabs: ['Pending', 'All'],
    items: [
      { title: 'Daily backup of /srv/db', by: 'assistant', target: 'role=db', state: 'pending' },
      {
        title: 'Serve the shop over HTTPS',
        by: 'claude-code',
        target: 'role=web',
        state: 'approved',
      },
      { title: 'Open port 8080 to the world', by: 'cursor', target: 'env=prod', state: 'rejected' },
      {
        title: 'Roll back nginx config to v3',
        by: 'assistant',
        target: 'web-03',
        state: 'withdrawn',
      },
    ],
    states: {
      pending: 'pending',
      approved: 'approved · rolling out',
      rejected: 'rejected',
      withdrawn: 'withdrawn',
    },
    approve: 'Approve',
    reject: 'Reject',
  },
  anatomy: {
    title: 'What a change request carries',
    lead: 'An operator — the assistant, Claude Code, your own client — never publishes or applies. It opens a request, and the request carries everything a person needs to decide.',
    points: [
      {
        icon: 'layers' as const,
        title: 'The steps',
        body: 'Checked by the whole gate and your denylist when the request is opened. A request that would fail is refused, so nobody reviews steps the platform would not run.',
      },
      {
        icon: 'eye' as const,
        title: 'The explanation',
        body: 'The proposed version can be explained in plain words, and it gets the same advisory risk review as any other.',
      },
      {
        icon: 'server' as const,
        title: 'The rollout',
        body: 'Which machines — by id or by a selector — always within the operator’s own scope and its machine limit.',
      },
    ],
  },
  flow: {
    title: 'From proposal to signed jobs',
    nodes: [
      { label: 'Proposed', detail: 'by an operator' },
      { label: 'Gate', detail: 'refused if it fails' },
      { label: 'Pending', detail: 'in the inbox' },
      { label: 'Approved', detail: 'by an admin' },
      { label: 'Published', detail: 'a new version, signed' },
      { label: 'Rolled out', detail: 'signed jobs, per-step results' },
    ],
    exits:
      'Other endings: rejected by an admin · withdrawn by the operator · superseded by a newer version',
  },
  approval: {
    title: 'Approval, and what happens after',
    steps: [
      {
        title: 'An admin decides',
        body: 'Only admins and owners approve or reject. Approving locks the playbook and checks the request is not stale — a version published in between answers <code>409 change_request_stale</code>.',
      },
      {
        title: 'It is published by the person',
        body: 'The new version is published with the approver as its publisher, through the same policies as any other publish.',
      },
      {
        title: 'The worker re-checks everything',
        body: 'Before dispatching, the rollout cancels itself if the version was revoked, rejected or superseded, if operators were frozen, or if the operator was paused, revoked or lost the playbook. It waits while four-eyes approval is pending.',
      },
      {
        title: 'Jobs go out, signed',
        body: 'Each machine gets a signed apply job; results come back per step, to the request and to the operator.',
      },
    ],
  },
  fourEyes: {
    title: 'Four-eyes: two people, every time',
    lead: 'An organisation policy for changes that must never rest on one person.',
    rules: [
      'Turning it on needs at least two admins or owners in the organisation.',
      'Every new version waits for a second admin; nobody approves their own.',
      'While it waits, its link answers 404 # awaiting approval; once rejected, 410, for good.',
      'The latest link stays on the newest approved version.',
      'A version is signed the moment it is approved — and a signed version can no longer be rejected.',
      'Turning four-eyes off approves and signs what was waiting, and says so in the activity log.',
    ],
  },
  audit: {
    title: 'Withdraw, roll back, look it up',
    points: [
      {
        icon: 'undo' as const,
        title: 'Withdraw',
        body: 'An operator can withdraw its pending request. Revoking the operator or deleting the playbook withdraws its pending requests too.',
      },
      {
        icon: 'history' as const,
        title: 'Roll back',
        body: 'A rollback is just another change request: the earlier version, restored as the newest, through the same gate and approval.',
      },
      {
        icon: 'file' as const,
        title: 'Audit',
        body: 'Who proposed, who approved, which jobs ran and what each step did — on the request, in the activity log and in the operator’s event log.',
      },
    ],
  },
  limits: [
    'Approval is per request. There are no standing approvals, and no operator — including the assistant — can approve anything.',
    'Four-eyes needs an organisation with at least two admins; a personal workspace has one person.',
    'A signed version cannot be rejected afterwards. To stop serving it, revoke it.',
    'Approving from a phone or chat (Telegram, Slack) is not built yet.',
  ],
}

const ru: typeof en = {
  eyebrow: 'Запросы и четыре глаза',
  visual: {
    label: 'Входящие запросы: четыре запроса на изменение в разных состояниях',
    title: 'Запросы',
    tabs: ['Ожидают', 'Все'],
    items: [
      { title: 'Ежедневный бэкап /srv/db', by: 'assistant', target: 'role=db', state: 'pending' },
      { title: 'Магазин по HTTPS', by: 'claude-code', target: 'role=web', state: 'approved' },
      {
        title: 'Открыть порт 8080 всему миру',
        by: 'cursor',
        target: 'env=prod',
        state: 'rejected',
      },
      {
        title: 'Откатить конфиг nginx на v3',
        by: 'assistant',
        target: 'web-03',
        state: 'withdrawn',
      },
    ],
    states: {
      pending: 'ожидает',
      approved: 'одобрен · раскатывается',
      rejected: 'отклонён',
      withdrawn: 'отозван',
    },
    approve: 'Одобрить',
    reject: 'Отклонить',
  },
  anatomy: {
    title: 'Что несёт запрос на изменение',
    lead: 'Оператор — ассистент, Claude Code, ваш собственный клиент — никогда не публикует и не применяет. Он открывает запрос, а в запросе есть всё, что нужно человеку для решения.',
    points: [
      {
        icon: 'layers' as const,
        title: 'Шаги',
        body: 'При открытии запроса их проверяют все проверки и ваш запретный список. Запрос, который не прошёл бы, отклоняется — никто не разбирает шаги, которые платформа не выполнила бы.',
      },
      {
        icon: 'eye' as const,
        title: 'Объяснение',
        body: 'Предложенную версию можно объяснить простыми словами, и её разбирают на риски, как любую другую.',
      },
      {
        icon: 'server' as const,
        title: 'Раскатка',
        body: 'На какие машины — по идентификаторам или по селектору, всегда в пределах области оператора и его лимита машин.',
      },
    ],
  },
  flow: {
    title: 'От предложения до подписанных заданий',
    nodes: [
      { label: 'Предложен', detail: 'оператором' },
      { label: 'Проверки', detail: 'не прошёл — отклонён' },
      { label: 'Ожидает', detail: 'во входящих' },
      { label: 'Одобрен', detail: 'администратором' },
      { label: 'Опубликован', detail: 'новая версия, подписана' },
      { label: 'Раскатан', detail: 'подписанные задания, итог по шагам' },
    ],
    exits:
      'Другие исходы: отклонён администратором · отозван оператором · вытеснен более новой версией',
  },
  approval: {
    title: 'Одобрение — и что происходит дальше',
    steps: [
      {
        title: 'Решает администратор',
        body: 'Одобрить или отклонить могут только администраторы и владельцы. Одобрение блокирует плейбук и проверяет, что запрос не устарел, — если в промежутке вышла версия, ответ будет <code>409 change_request_stale</code>.',
      },
      {
        title: 'Публикует человек',
        body: 'Новая версия публикуется от имени одобрившего — через те же политики, что и любая другая публикация.',
      },
      {
        title: 'Воркер всё перепроверяет',
        body: 'Перед отправкой раскатка отменяется сама, если версию отозвали, отклонили или вытеснили, если операторов заморозили, если оператора приостановили, отозвали или лишили плейбука. Пока ждёт одобрение по принципу четырёх глаз — ждёт и она.',
      },
      {
        title: 'Уходят подписанные задания',
        body: 'Каждая машина получает подписанное задание применения; результаты возвращаются по шагам — в запрос и оператору.',
      },
    ],
  },
  fourEyes: {
    title: 'Четыре глаза: каждый раз двое',
    lead: 'Политика организации для изменений, которые никогда не должны зависеть от одного человека.',
    rules: [
      'Чтобы включить, в организации нужно хотя бы два администратора или владельца.',
      'Каждая новая версия ждёт второго администратора; своё одобрить нельзя.',
      'Пока версия ждёт, её ссылка отвечает 404 # awaiting approval; после отклонения — 410, навсегда.',
      'Ссылка «последняя версия» остаётся на новейшей одобренной.',
      'Версия подписывается в момент одобрения — и подписанную уже нельзя отклонить.',
      'Выключение четырёх глаз одобряет и подписывает всё, что ждало, и это видно в журнале.',
    ],
  },
  audit: {
    title: 'Отозвать, откатить, найти',
    points: [
      {
        icon: 'undo' as const,
        title: 'Отозвать',
        body: 'Оператор может отозвать свой ожидающий запрос. Отзыв оператора или удаление плейбука тоже отзывают его ожидающие запросы.',
      },
      {
        icon: 'history' as const,
        title: 'Откатить',
        body: 'Откат — такой же запрос на изменение: прошлая версия, восстановленная как новейшая, через те же проверки и одобрение.',
      },
      {
        icon: 'file' as const,
        title: 'Журнал',
        body: 'Кто предложил, кто одобрил, какие задания выполнились и что сделал каждый шаг — в запросе, в журнале пространства и в журнале событий оператора.',
      },
    ],
  },
  limits: [
    'Одобрение — на каждый запрос. Постоянных одобрений нет, и ни один оператор — включая ассистента — ничего одобрить не может.',
    'Для четырёх глаз нужна организация хотя бы с двумя администраторами; в личном пространстве человек один.',
    'Подписанную версию потом нельзя отклонить. Чтобы её перестали выдавать, отзовите её.',
    'Одобрение с телефона или из чата (Telegram, Slack) пока не сделано.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
