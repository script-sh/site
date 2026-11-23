export const featurePages = [
  'assistant',
  'playbooks',
  'fleet',
  'change-requests',
  'signing',
  'operators',
] as const

export const resourcePages = ['security', 'download', 'changelog', 'docs'] as const

export const docPages = ['docs/getting-started', 'docs/mcp', 'docs/cli'] as const

export type FeaturePage = (typeof featurePages)[number]
export type ResourcePage = (typeof resourcePages)[number]
export type DocPage = (typeof docPages)[number]
export type PageId = FeaturePage | ResourcePage | DocPage

export const pageIds: readonly PageId[] = [...featurePages, ...resourcePages, ...docPages]

export function pagePath(id: PageId): string {
  return `/${id}`
}
