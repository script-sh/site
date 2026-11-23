import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Signing and drift checks',
  visualLabel: 'GET /pull/<version>/signature',
  when: {
    title: 'Signed once, when it becomes servable',
    lead: 'Nobody can ask the server to sign something. A version is signed at the single moment it may first be served, and the signature is stored, never made again.',
    points: [
      {
        icon: 'signature' as const,
        title: 'At the moment it is allowed',
        body: 'A publish with no approval pending, an approval, four-eyes turned off, or a move into a workspace without it — each signs exactly the versions it made servable.',
      },
      {
        icon: 'lock' as const,
        title: 'Never on request',
        body: 'There is no endpoint that signs. GET /pull/<version>/signature only serves the stored signature, or 404 when there is none.',
      },
      {
        icon: 'alert' as const,
        title: 'Signed means final',
        body: 'A rejected version is never signed, and a signed version can no longer be rejected.',
      },
    ],
  },
  covers: {
    title: 'What the signature covers',
    lead: 'minisign, Ed25519 over a BLAKE2b-512 hash of the script, with a trusted comment that is signed too. Anyone can check it with stock minisign.',
    head: ['Field', 'Meaning'],
    rows: [
      [
        '<code>script.sh 2</code>',
        'The format, so a comment of another kind can never be mistaken for this one',
      ],
      ['<code>playbook=</code>', 'The playbook the version belongs to'],
      [
        '<code>version=</code> <code>number=</code>',
        'Which version, and its number — the agent refuses an older number than it has',
      ],
      [
        '<code>sha256=</code>',
        'The SHA-256 of the exact bytes served; the verifier hashes what it received and compares',
      ],
      ['<code>compiler=</code>', 'The compiler version that produced the bytes'],
      ['<code>key=</code>', 'The id of the key that signed, so a rotation is visible'],
    ],
    jobTitle: 'Jobs are signed too',
    jobBody:
      'A job — apply this version, or check it — is signed at dispatch, bound to one machine and to a deadline. The agent refuses a job whose signature names another machine or whose deadline has passed.',
  },
  verify: {
    title: 'Verified on the machine, before anything runs',
    steps: [
      {
        title: 'Signature first',
        body: 'The CLI and the agent fetch the signature, then the script, and verify both in-process. A script that fails is never written or run.',
      },
      {
        title: 'A pinned key',
        body: 'The installer pins the key by its id. A different key later is refused, loudly, until a person runs <code>scriptsh key pin --replace</code>.',
      },
      {
        title: 'The hash and the history',
        body: 'The SHA-256 in the comment must equal the bytes. The agent also refuses another playbook’s script and an older version number.',
      },
      {
        title: 'Turning it off is visible',
        body: '<code>--no-verify</code> exists for development and says so on every run.',
      },
    ],
    byHand: 'Check one yourself',
  },
  drift: {
    title: 'Drift checks: what would change, changing nothing',
    lead: 'The same signed script runs in check mode. Every branch that would change the machine reports instead of acting, so you learn whether a server still matches its playbook without touching it.',
    points: [
      {
        title: 'The same bytes',
        body: 'Check mode is SCRIPTSH_CHECK=1 on the served script, not a second program. It is read-only and cannot be switched off half-way.',
      },
      {
        title: 'Three answers',
        body: 'Clean, drift (with the steps that would change), or failed. A machine in drift can be fixed by applying the version.',
      },
      {
        title: 'From anywhere',
        body: 'From a version in the app, by an operator over MCP, with scriptsh run --check over SSH, or by the agent on a schedule (--check-every).',
      },
    ],
    outputLabel: 'example output',
  },
  limits: [
    'A signature proves the bytes passed this platform’s gate and approval. It does not prove who wrote the steps.',
    'Whoever holds the platform’s signing key can sign. The key is mounted only into the API and the worker.',
    'raw_shell and command steps are never run in a drift check; they are reported as not checked.',
    'Without --key-id or --public-key, the first key the CLI sees is trusted on first use, as ssh does.',
    'The server does not schedule drift checks by itself; you, an operator or the agent’s --check-every start them.',
  ],
}

const ru: typeof en = {
  eyebrow: 'Подпись и проверка дрейфа',
  visualLabel: 'GET /pull/<version>/signature',
  when: {
    title: 'Подпись — один раз, когда версию можно выдавать',
    lead: 'Попросить сервер что-то подписать нельзя. Версия подписывается в тот единственный момент, когда её впервые можно выдать, и подпись сохраняется — повторно её не делают.',
    points: [
      {
        icon: 'signature' as const,
        title: 'Когда это разрешено',
        body: 'Публикация без ожидающего одобрения, одобрение, выключение четырёх глаз или перенос в пространство без них — каждое из этих событий подписывает ровно те версии, которые оно сделало выдаваемыми.',
      },
      {
        icon: 'lock' as const,
        title: 'Никогда по запросу',
        body: 'Endpoint, который подписывает, не существует. GET /pull/<version>/signature только отдаёт сохранённую подпись или 404, если её нет.',
      },
      {
        icon: 'alert' as const,
        title: 'Подписано — значит окончательно',
        body: 'Отклонённая версия никогда не подписывается, а подписанную уже нельзя отклонить.',
      },
    ],
  },
  covers: {
    title: 'Что закрывает подпись',
    lead: 'minisign, Ed25519 поверх хеша BLAKE2b-512 скрипта, плюс доверенный комментарий, который тоже подписан. Проверить может кто угодно обычным minisign.',
    head: ['Поле', 'Что значит'],
    rows: [
      ['<code>script.sh 2</code>', 'Формат — комментарий другого вида никогда не спутать с этим'],
      ['<code>playbook=</code>', 'Плейбук, которому принадлежит версия'],
      [
        '<code>version=</code> <code>number=</code>',
        'Какая версия и её номер — агент отвергнет номер старше того, что у него есть',
      ],
      [
        '<code>sha256=</code>',
        'SHA-256 точных выданных байтов; проверяющий хеширует полученное и сравнивает',
      ],
      ['<code>compiler=</code>', 'Версия компилятора, которая собрала эти байты'],
      ['<code>key=</code>', 'Идентификатор ключа подписи — смена ключа видна'],
    ],
    jobTitle: 'Задания тоже подписаны',
    jobBody:
      'Задание — применить версию или проверить её — подписывается при отправке и привязано к одной машине и к сроку. Агент отвергнет задание, подпись которого называет другую машину или срок которого вышел.',
  },
  verify: {
    title: 'Проверка на машине — до того, как что-то выполнится',
    steps: [
      {
        title: 'Сначала подпись',
        body: 'CLI и агент забирают подпись, потом скрипт и проверяют их у себя в процессе. Скрипт, не прошедший проверку, не записывается и не запускается.',
      },
      {
        title: 'Закреплённый ключ',
        body: 'Установщик закрепляет ключ по идентификатору. Другой ключ потом будет громко отвергнут, пока человек не выполнит <code>scriptsh key pin --replace</code>.',
      },
      {
        title: 'Хеш и история',
        body: 'SHA-256 из комментария должен совпасть с байтами. Ещё агент отвергнет скрипт другого плейбука и более старый номер версии.',
      },
      {
        title: 'Выключение видно',
        body: '<code>--no-verify</code> есть для разработки и сообщает о себе при каждом запуске.',
      },
    ],
    byHand: 'Проверьте сами',
  },
  drift: {
    title: 'Проверка дрейфа: что изменилось бы, без изменений',
    lead: 'Тот же подписанный скрипт запускается в режиме проверки. Каждая ветка, которая изменила бы машину, сообщает об этом вместо действия — и вы узнаёте, соответствует ли сервер плейбуку, не трогая его.',
    points: [
      {
        title: 'Те же байты',
        body: 'Режим проверки — это SCRIPTSH_CHECK=1 для выданного скрипта, а не отдельная программа. Он только читает, и выключить его посреди запуска нельзя.',
      },
      {
        title: 'Три ответа',
        body: 'Чисто, дрейф (со списком шагов, которые изменились бы) или ошибка. Машину в дрейфе можно исправить, применив версию.',
      },
      {
        title: 'Откуда угодно',
        body: 'Из версии в приложении, оператором через MCP, через scriptsh run --check по SSH или агентом по расписанию (--check-every).',
      },
    ],
    outputLabel: 'пример вывода',
  },
  limits: [
    'Подпись доказывает, что байты прошли проверки и одобрение этой платформы. Кто написал шаги, она не доказывает.',
    'Подписать может тот, у кого ключ подписи платформы. Ключ смонтирован только в API и воркер.',
    'Шаги raw_shell и command при проверке дрейфа никогда не запускаются; они помечаются как непроверенные.',
    'Без --key-id или --public-key CLI доверяет первому увиденному ключу — как ssh.',
    'Сам сервер проверки дрейфа по расписанию не запускает; их запускаете вы, оператор или агент с --check-every.',
  ],
}

export const copy: Record<Locale, typeof en> = { en, ru }
