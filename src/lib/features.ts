import type { IconName } from '../components/Icon.astro'
import type { FeaturePage } from '../i18n/pages'

export const featureIcons: Record<FeaturePage, IconName> = {
  assistant: 'sparkles',
  playbooks: 'layers',
  fleet: 'server',
  'change-requests': 'inbox',
  signing: 'signature',
  operators: 'plug',
}
