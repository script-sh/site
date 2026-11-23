import { getCollection } from 'astro:content'
import { history } from '../data/history'
import { origins } from '../data/site'
import { type Locale, localizePath } from '../i18n'

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function changelogFeed(
  locale: Locale,
  title: string,
  description: string,
): Promise<Response> {
  const page = new URL(localizePath(locale, '/changelog'), origins.site).href
  const live = (await getCollection('changelog')).map((entry) => ({
    id: entry.id,
    date: entry.data.date,
    title: `${entry.data.repo}: ${entry.data.title}`,
    body: entry.data.body,
    link: entry.data.url ?? page,
  }))
  const past = history.map((entry, index) => ({
    id: `history-${index}`,
    date: entry.date,
    title: entry.title[locale],
    body: entry.body[locale],
    link: page,
  }))
  const items = [...live, ...past]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <pubDate>${new Date(`${item.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(item.body)}</description>
    </item>`,
    )
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(page)}</link>
    <description>${escapeXml(description)}</description>
    <language>${locale}</language>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
