export type ChangelogEntry = {
  id: string
  kind: 'release' | 'change'
  repo: string
  date: string
  title: string
  body: string
  url: string | null
}

export const organisation = 'script-sh'
export const repositoriesForChangelog = ['cli', 'monolith', 'frontend'] as const
export const publicRepositories: ReadonlySet<string> = new Set(['cli'])
const label = 'changelog'

type Release = {
  id: number
  tag_name: string
  name: string | null
  body: string | null
  html_url: string
  published_at: string | null
  draft: boolean
  prerelease: boolean
}

type SearchItem = {
  number: number
  title: string
  body: string | null
  html_url: string
  pull_request?: { merged_at: string | null }
}

async function github<T>(path: string, token: string): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'script-sh-site-build',
    },
  })
  if (!response.ok) {
    throw new Error(`GitHub ${path} answered ${response.status}`)
  }
  return (await response.json()) as T
}

export function publicSentence(title: string, body: string | null): string {
  const match = body?.match(/^##\s+Changelog\s*\n+([^\n]+)/im)
  return (match?.[1] ?? title).trim()
}

function releaseEntry(release: Release): ChangelogEntry | null {
  if (release.draft || release.prerelease || !release.published_at) return null
  return {
    id: `cli-release-${release.id}`,
    kind: 'release',
    repo: 'cli',
    date: release.published_at.slice(0, 10),
    title: release.name?.trim() || release.tag_name,
    body: (release.body ?? '').trim(),
    url: release.html_url,
  }
}

function changeEntry(repo: string, item: SearchItem): ChangelogEntry | null {
  const merged = item.pull_request?.merged_at
  if (!merged) return null
  return {
    id: `${repo}-pr-${item.number}`,
    kind: 'change',
    repo,
    date: merged.slice(0, 10),
    title: publicSentence(item.title, item.body),
    body: '',
    url: publicRepositories.has(repo) ? item.html_url : null,
  }
}

export async function loadChangelog(token: string | undefined): Promise<ChangelogEntry[]> {
  if (!token) return []
  const releases = await github<Release[]>(`/repos/${organisation}/cli/releases?per_page=50`, token)
  const changes = await Promise.all(
    repositoriesForChangelog.map(async (repo) => {
      const query = encodeURIComponent(
        `repo:${organisation}/${repo} is:pr is:merged label:${label}`,
      )
      const result = await github<{ items: SearchItem[] }>(
        `/search/issues?q=${query}&sort=updated&order=desc&per_page=100`,
        token,
      )
      return result.items.map((item) => changeEntry(repo, item))
    }),
  )
  return [...releases.map(releaseEntry), ...changes.flat()]
    .filter((entry): entry is ChangelogEntry => entry !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}
