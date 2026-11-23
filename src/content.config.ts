import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { loadChangelog } from './lib/github'

const changelog = defineCollection({
  loader: async () => loadChangelog(process.env.GITHUB_TOKEN),
  schema: z.object({
    kind: z.enum(['release', 'change']),
    repo: z.string(),
    date: z.string(),
    title: z.string(),
    body: z.string(),
    url: z.string().nullable(),
  }),
})

export const collections = { changelog }
