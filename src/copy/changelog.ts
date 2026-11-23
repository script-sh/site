import type { Locale } from '../i18n/locales'

const en = {
  eyebrow: 'Changelog',
  rss: 'RSS feed',
  releases: 'CLI releases on GitHub',
  placeholder:
    'Live entries appear here once the site is built with a GitHub token: CLI releases and pull requests labelled “changelog”. Until then, the history below is written by hand.',
  latest: 'Latest',
  release: 'release',
  historyTitle: 'The history so far',
  historyLead:
    'What has been built, month by month, from the merged work in the three repositories.',
}

const ru: typeof en = {
  eyebrow: 'Что нового',
  rss: 'RSS-лента',
  releases: 'Релизы CLI на GitHub',
  placeholder:
    'Свежие записи появятся здесь, когда сайт соберут с токеном GitHub: релизы CLI и пул-реквесты с меткой «changelog». А пока ниже — история, написанная вручную.',
  latest: 'Свежее',
  release: 'релиз',
  historyTitle: 'История до сих пор',
  historyLead: 'Что сделано, месяц за месяцем, — по влитым изменениям в трёх репозиториях.',
}

export const copy: Record<Locale, typeof en> = { en, ru }
