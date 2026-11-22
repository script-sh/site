export const domain = 'script.sh'

export const origins = {
  site: `https://${domain}`,
  app: `https://app.${domain}`,
  api: `https://api.${domain}`,
} as const

export const appLinks = {
  signIn: `${origins.app}/login`,
  signUp: `${origins.app}/signup`,
  fleet: `${origins.app}/fleet`,
} as const

export const repositories = {
  cli: 'https://github.com/script-sh/cli',
  organisation: 'https://github.com/script-sh',
} as const
