export const featurePages = [
  'assistant',
  'playbooks',
  'fleet',
  'change-requests',
  'signing',
  'operators',
] as const

export const resourcePages = ['security', 'download', 'changelog', 'docs'] as const

export type FeaturePage = (typeof featurePages)[number]
export type ResourcePage = (typeof resourcePages)[number]
export type PageId = FeaturePage | ResourcePage

export const pageIds: readonly PageId[] = [...featurePages, ...resourcePages]

export function pagePath(id: PageId): string {
  return `/${id}`
}
