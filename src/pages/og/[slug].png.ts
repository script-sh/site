import type { APIRoute, GetStaticPaths } from 'astro'
import { domain } from '../../data/site'
import {
  type Dict,
  dictFor,
  featurePages,
  type Locale,
  locales,
  type PageId,
  pageIds,
} from '../../i18n'
import { renderOg } from '../../lib/og'

type Card = { locale: Locale; id: PageId | 'home' }

function eyebrowFor(id: PageId, t: Dict): string {
  if (id.startsWith('docs')) return t.nav.docs
  if ((featurePages as readonly string[]).includes(id)) return t.nav.product
  return t.footer.resources
}

export const getStaticPaths = (() =>
  locales.flatMap((locale) =>
    (['home', ...pageIds] as const).map((id) => ({
      params: { slug: `${id.replace('/', '-')}-${locale}` },
      props: { locale, id } satisfies Card,
    })),
  )) satisfies GetStaticPaths

export const GET: APIRoute<Card> = async ({ props }) => {
  const t = dictFor(props.locale)
  const card =
    props.id === 'home'
      ? {
          eyebrow: t.home.hero.eyebrow,
          title: `${t.home.hero.titleStart} ${t.home.hero.titleAccent}`,
          description: t.meta.homeDescription,
        }
      : {
          eyebrow: eyebrowFor(props.id, t),
          title: t.pages[props.id].title,
          description: t.pages[props.id].short,
        }
  const png = await renderOg({ ...card, domain })
  return new Response(png, { headers: { 'Content-Type': 'image/png' } })
}
