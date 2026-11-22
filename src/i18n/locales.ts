export const locales = ['en', 'ru'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

export const localeNames: Record<Locale, { native: string; short: string; hreflang: string }> = {
  en: { native: 'English', short: 'EN', hreflang: 'en' },
  ru: { native: 'Русский', short: 'RU', hreflang: 'ru' },
}

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value)
}

export function localizePath(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path.replace(/\/+$/, '')
  if (locale === defaultLocale) return clean === '' ? '/' : clean
  return `/${locale}${clean}`
}

export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/')
  if (isLocale(first) && first !== defaultLocale)
    return `/${rest.join('/')}`.replace(/\/+$/, '') || '/'
  return pathname.replace(/\/+$/, '') || '/'
}
