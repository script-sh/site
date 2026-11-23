import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

type Node = {
  type: string
  props: Record<string, unknown> & { children?: Child | Child[] | undefined }
}
type Child = Node | string

const require = createRequire(import.meta.url)

function font(pkg: string, file: string): Buffer {
  return readFileSync(require.resolve(`${pkg}/files/${file}`))
}

const fonts = [
  {
    name: 'Geist',
    data: font('@fontsource/geist', 'geist-latin-400-normal.woff'),
    weight: 400 as const,
  },
  {
    name: 'Geist',
    data: font('@fontsource/geist', 'geist-latin-600-normal.woff'),
    weight: 600 as const,
  },
  {
    name: 'Geist Cyrillic',
    data: font('@fontsource/geist', 'geist-cyrillic-400-normal.woff'),
    weight: 400 as const,
  },
  {
    name: 'Geist Cyrillic',
    data: font('@fontsource/geist', 'geist-cyrillic-600-normal.woff'),
    weight: 600 as const,
  },
  {
    name: 'Geist Mono',
    data: font('@fontsource/geist-mono', 'geist-mono-latin-400-normal.woff'),
    weight: 400 as const,
  },
  {
    name: 'Geist Mono Cyrillic',
    data: font('@fontsource/geist-mono', 'geist-mono-cyrillic-400-normal.woff'),
    weight: 400 as const,
  },
]

function h(type: string, style: Record<string, unknown>, children?: Child | Child[]): Node {
  return { type, props: { style, children } }
}

const mark: Node = {
  type: 'svg',
  props: {
    width: 56,
    height: 56,
    viewBox: '0 0 32 32',
    children: [
      { type: 'rect', props: { width: 32, height: 32, rx: 9, fill: '#f2f2f6' } },
      {
        type: 'path',
        props: {
          d: 'M9.5 11.5 14 16l-4.5 4.5',
          fill: 'none',
          stroke: '#0b0b0f',
          'stroke-width': 2.4,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
      {
        type: 'path',
        props: {
          d: 'M16.5 21h6',
          stroke: '#0b0b0f',
          'stroke-width': 2.4,
          'stroke-linecap': 'round',
        },
      },
    ],
  },
}

export type OgCard = { eyebrow: string; title: string; description: string; domain: string }

export async function renderOg(card: OgCard): Promise<ArrayBuffer> {
  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#08080b',
      backgroundImage:
        'radial-gradient(circle at 15% 0%, rgba(124,108,255,0.34), transparent 55%), radial-gradient(circle at 100% 100%, rgba(45,212,191,0.18), transparent 50%)',
      color: '#f2f2f6',
      fontFamily: 'Geist, Geist Cyrillic',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', gap: 20 }, [
        mark,
        h(
          'div',
          { fontFamily: 'Geist Mono, Geist Mono Cyrillic', fontSize: 34, letterSpacing: -1 },
          'script.sh',
        ),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
        h(
          'div',
          {
            fontFamily: 'Geist Mono, Geist Mono Cyrillic',
            fontSize: 24,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#a59bff',
          },
          card.eyebrow,
        ),
        h(
          'div',
          { fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: -3, maxWidth: 1000 },
          card.title,
        ),
        h(
          'div',
          { fontSize: 30, lineHeight: 1.4, color: '#a3a3ae', maxWidth: 980 },
          card.description,
        ),
      ]),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', {
          display: 'flex',
          width: 360,
          height: 4,
          borderRadius: 2,
          backgroundImage: 'linear-gradient(90deg, #7c6cff, #5b8cff, #2dd4bf)',
        }),
        h(
          'div',
          { fontFamily: 'Geist Mono, Geist Mono Cyrillic', fontSize: 24, color: '#82828e' },
          card.domain,
        ),
      ]),
    ],
  )
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts,
  })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer
}
