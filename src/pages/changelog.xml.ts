import type { APIRoute } from 'astro'
import { dictFor } from '../i18n'
import { changelogFeed } from '../lib/rss'

export const GET: APIRoute = () => {
  const t = dictFor('en')
  return changelogFeed('en', `${t.pages.changelog.title} — script.sh`, t.pages.changelog.short)
}
