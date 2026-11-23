import type { APIRoute } from 'astro'
import { dictFor } from '../../i18n'
import { changelogFeed } from '../../lib/rss'

export const GET: APIRoute = () => {
  const t = dictFor('ru')
  return changelogFeed('ru', `${t.pages.changelog.title} — script.sh`, t.pages.changelog.short)
}
