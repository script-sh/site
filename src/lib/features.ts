import type { IconName } from '../components/Icon.astro'
import type { FeaturePage, PageId } from '../i18n/pages'

export const featureIcons: Record<FeaturePage, IconName> = {
  assistant: 'sparkles',
  playbooks: 'layers',
  fleet: 'server',
  'change-requests': 'inbox',
  signing: 'signature',
  operators: 'plug',
}

const otherIcons: Record<Exclude<PageId, FeaturePage>, IconName> = {
  security: 'lock',
  download: 'download',
  changelog: 'history',
  docs: 'book',
  'docs/getting-started': 'zap',
  'docs/mcp': 'plug',
  'docs/cli': 'terminal',
}

export function pageIcon(id: PageId): IconName {
  return id in featureIcons
    ? featureIcons[id as FeaturePage]
    : otherIcons[id as Exclude<PageId, FeaturePage>]
}
